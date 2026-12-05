import{a as Yl}from"./chunk-JKBVLRYS.js";import{a as oa,b as go,c as d0}from"./chunk-V7TCT54S.js";import{a as l0,b as sa,c as ra,d as c0,e as h0,h as f0,k as u0}from"./chunk-AT2ONJUL.js";import{b as Jl,c as r0,d as o0,e as a0}from"./chunk-ZNXAHHFX.js";import{a as Nn,b as Jn,c as Ne,d as p0,e as Te,f as yn,g as Zt,h as aa,i as Kl,j as jl,k as Yi,l as m0,m as _0,n as Fe,o as xs,p as we,q as Ql,r as tc,s as x0,t as _i,u as g0}from"./chunk-SHYQVGCP.js";var rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},or={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,y0=1,Hd=2;var yl=1,zd=2,es=3,Cs=0,Mn=1,ve=2,ws=0,Br=1,Ps=2,v0=3,M0=4,Vd=5,Ys=100,Gd=101,Wd=102,Xd=103,qd=104,$d=200,Zd=201,Yd=202,Jd=203,Nc=204,Oc=205,Kd=206,jd=207,Qd=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Fc=0,Bc=1,kc=2,Vr=3,Hc=4,zc=5,Vc=6,Gc=7,Du=0,op=1,ap=2,As=0,lp=1,cp=2,hp=3,fp=4,up=5,dp=6,af=7;var Uu=300,Gr=301,Wr=302,Wc=303,Xc=304,vl=306,Oo=1e3,Ks=1001,qc=1002,ui=1003,pp=1004;var la=1005;var Bi=1006,ec=1007;var js=1008;var ss=1009,Nu=1010,Ou=1011,Fo=1012,lf=1013,Qs=1014,ki=1015,Zo=1016,cf=1017,hf=1018,Xr=1020,Fu=35902,Bu=1021,ku=1022,wi=1023,Hu=1024,zu=1025,kr=1026,qr=1027,ff=1028,uf=1029,Vu=1030,df=1031;var pf=1033,ka=33776,Ha=33777,za=33778,Va=33779,$c=35840,Zc=35841,Yc=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,lh=37816,ch=37817,hh=37818,fh=37819,uh=37820,dh=37821,Ga=36492,ph=36494,mh=36495,Gu=36283,_h=36284,xh=36285,gh=36286;var Wa=2300,yh=2301,nc=2302,b0=2400,S0=2401,E0=2402;var mp=3200,_p=3201;var Wu=0,xp=1,Es="",an="srgb",eo="srgb-linear",Ml="linear",Ge="srgb";var xr=7680;var T0=519,gp=512,yp=513,vp=514,Xu=515,Mp=516,bp=517,Sp=518,Ep=519,vh=35044;var w0="300 es",ns=2e3,Xa=2001,rs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],A0=1234567,Io=Math.PI/180,Bo=180/Math.PI;function Hi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[e&255]+$n[e>>8&255]+$n[e>>16&255]+$n[e>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[n&63|128]+$n[n>>8&255]+"-"+$n[n>>16&255]+$n[n>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Fn(e,t,n){return Math.max(t,Math.min(n,e))}function mf(e,t){return(e%t+t)%t}function Tp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function wp(e,t,n){return e!==t?(n-e)/(t-e):0}function Lo(e,t,n){return(1-n)*e+n*t}function Ap(e,t,n,i){return Lo(e,t,1-Math.exp(-n*i))}function Rp(e,t=1){return t-Math.abs(mf(e,t*2)-t)}function Cp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Pp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ip(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Lp(e,t){return e+Math.random()*(t-e)}function Dp(e){return e*(.5-Math.random())}function Up(e){e!==void 0&&(A0=e);let t=A0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Np(e){return e*Io}function Op(e){return e*Bo}function Fp(e){return(e&e-1)===0&&e!==0}function Bp(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function kp(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Hp(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*f,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*f,a*c);break;case"ZXZ":e.set(l*f,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*_,l*p,a*c);break;case"YXY":e.set(l*p,a*h,l*_,a*c);break;case"ZYZ":e.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function He(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ci={DEG2RAD:Io,RAD2DEG:Bo,generateUUID:Hi,clamp:Fn,euclideanModulo:mf,mapLinear:Tp,inverseLerp:wp,lerp:Lo,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Dp,seededRandom:Up,degToRad:Np,radToDeg:Op,isPowerOfTwo:Fp,ceilPowerOfTwo:Bp,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Hp,normalize:He,denormalize:Ti},st=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class e{constructor(t,n,i,s,r,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],_=i[8],x=s[0],m=s[3],d=s[6],v=s[1],y=s[4],g=s[7],R=s[2],E=s[5],A=s[8];return r[0]=o*x+a*v+l*R,r[3]=o*m+a*y+l*E,r[6]=o*d+a*g+l*A,r[1]=c*x+h*v+f*R,r[4]=c*m+h*y+f*E,r[7]=c*d+h*g+f*A,r[2]=u*x+p*v+_*R,r[5]=u*m+p*y+_*E,r[8]=u*d+p*g+_*A,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,_=n*f+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*n-s*l)*x,t[5]=(s*r-a*n)*x,t[6]=p*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(ic.makeScale(t,n)),this}rotate(t){return this.premultiply(ic.makeRotation(-t)),this}translate(t,n){return this.premultiply(ic.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ic=new pe;function qu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function zp(){let e=qa("canvas");return e.style.display="block",e}var R0={};function Co(e){e in R0||(R0[e]=!0,console.warn(e))}function Vp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Gp(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Re={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Ge&&(e.r=is(e.r),e.g=is(e.g),e.b=is(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ge&&(e.r=Hr(e.r),e.g=Hr(e.g),e.b=Hr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Es?Ml:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function is(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Hr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var C0=[.64,.33,.3,.6,.15,.06],P0=[.2126,.7152,.0722],I0=[.3127,.329],L0=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[eo]:{primaries:C0,whitePoint:I0,transfer:Ml,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:P0,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:C0,whitePoint:I0,transfer:Ge,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:P0,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var gr,Mh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=qa("canvas")),gr.width=t.width,gr.height=t.height;let i=gr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=qa("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(is(n[i]/255)*255):n[i]=is(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,$a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function sc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Mh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,ni=class e extends rs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ks,s=Ks,r=Bi,o=js,a=wi,l=ss,c=e.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Hi(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Uu;ni.DEFAULT_ANISOTROPY=1;var We=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,g=(p+1)/2,R=(d+1)/2,E=(h+u)/4,A=(f+x)/4,I=(_+m)/4;return y>g&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):g>R?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=E/s,r=I/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=I/r),this.set(i,s,r,n),this}let v=Math.sqrt((m-_)*(m-_)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bh=class extends rs{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new We(0,0,t,n),this.scissorTest=!1,this.viewport=new We(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ni(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new $a(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends bh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Za=class extends ni{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends ni{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f;return}if(a===1){t[n+0]=u,t[n+1]=p,t[n+2]=_,t[n+3]=x;return}if(f!==x||l!==u||c!==p||h!==_){let m=1-a,d=l*u+c*p+h*_+f*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let R=Math.sqrt(y),E=Math.atan2(R,d*v);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let g=a*v;if(l=l*m+u*g,c=c*m+p*g,h=h*m+_*g,f=f*m+x*g,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],_=r[o+3];return t[n]=a*_+h*f+l*p-c*u,t[n+1]=l*_+h*u+c*f-a*p,t[n+2]=c*_+h*p+a*u-l*f,t[n+3]=h*_-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,u=Math.sin(n*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(U0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(U0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),f=2*(r*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new L,U0=new Ai,as=class{constructor(t=new L(1/0,1/0,1/0),n=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(bi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(bi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=bi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),ha.subVectors(this.max,yo),yr.subVectors(t.a,yo),vr.subVectors(t.b,yo),Mr.subVectors(t.c,yo),gs.subVectors(vr,yr),ys.subVectors(Mr,vr),Vs.subVectors(yr,Mr);let n=[0,-gs.z,gs.y,0,-ys.z,ys.y,0,-Vs.z,Vs.y,gs.z,0,-gs.x,ys.z,0,-ys.x,Vs.z,0,-Vs.x,-gs.y,gs.x,0,-ys.y,ys.x,0,-Vs.y,Vs.x,0];return!oc(n,yr,vr,Mr,ha)||(n=[1,0,0,0,1,0,0,0,1],!oc(n,yr,vr,Mr,ha))?!1:(fa.crossVectors(gs,ys),n=[fa.x,fa.y,fa.z],oc(n,yr,vr,Mr,ha))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],bi=new L,ca=new as,yr=new L,vr=new L,Mr=new L,gs=new L,ys=new L,Vs=new L,yo=new L,ha=new L,fa=new L,Gs=new L;function oc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Gs.fromArray(e,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=n.dot(Gs),h=i.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $p=new as,vo=new L,ac=new L,Is=class{constructor(t=new L,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):$p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let n=vo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(ac)),this.expandByPoint(vo.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ki=new L,lc=new L,ua=new L,vs=new L,cc=new L,da=new L,hc=new L,tr=class{constructor(t=new L,n=new L(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ki.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){lc.copy(t).add(n).multiplyScalar(.5),ua.copy(n).sub(t).normalize(),vs.copy(this.origin).sub(lc);let r=t.distanceTo(n)*.5,o=-this.direction.dot(ua),a=vs.dot(this.direction),l=-vs.dot(ua),c=vs.lengthSq(),h=Math.abs(1-o*o),f,u,p,_;if(h>0)if(f=o*l-a,u=o*a-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lc).addScaledVector(ua,u),p}intersectSphere(t,n){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,n,i,s,r){cc.subVectors(n,t),da.subVectors(i,t),hc.crossVectors(cc,da);let o=this.direction.dot(hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,t);let l=a*this.direction.dot(da.crossVectors(vs,da));if(l<0)return null;let c=a*this.direction.dot(cc.cross(vs));if(c<0||l+c>o)return null;let h=-a*vs.dot(hc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class e{constructor(t,n,i,s,r,o,a,l,c,h,f,u,p,_,x,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,f,u,p,_,x,m)}set(t,n,i,s,r,o,a,l,c,h,f,u,p,_,x,m){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=_,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),o=1/br.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+_*c,n[5]=u-x*c,n[9]=-a*l,n[2]=x-u*c,n[6]=_+p*c,n[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,x=c*f;n[0]=u+x*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=p*a-_,n[6]=x+u*a,n[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,x=c*f;n[0]=u-x*a,n[4]=-o*f,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*h,n[9]=x-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=_*c-p,n[8]=u*c+x,n[1]=l*f,n[5]=x*c+u,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=x-u*f,n[8]=_*f+p,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*f+_,n[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,p=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=u*f+x,n[5]=o*h,n[9]=p*f-_,n[2]=_*f-p,n[6]=a*h,n[10]=x*f+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Yp)}lookAt(t,n,i){let s=this.elements;return ci.subVectors(t,n),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ms.crossVectors(i,ci),Ms.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ms.crossVectors(i,ci)),Ms.normalize(),pa.crossVectors(ci,Ms),s[0]=Ms.x,s[4]=pa.x,s[8]=ci.x,s[1]=Ms.y,s[5]=pa.y,s[9]=ci.y,s[2]=Ms.z,s[6]=pa.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],_=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],g=i[11],R=i[15],E=s[0],A=s[4],I=s[8],S=s[12],M=s[1],D=s[5],F=s[9],k=s[13],V=s[2],$=s[6],G=s[10],et=s[14],W=s[3],ht=s[7],_t=s[11],Dt=s[15];return r[0]=o*E+a*M+l*V+c*W,r[4]=o*A+a*D+l*$+c*ht,r[8]=o*I+a*F+l*G+c*_t,r[12]=o*S+a*k+l*et+c*Dt,r[1]=h*E+f*M+u*V+p*W,r[5]=h*A+f*D+u*$+p*ht,r[9]=h*I+f*F+u*G+p*_t,r[13]=h*S+f*k+u*et+p*Dt,r[2]=_*E+x*M+m*V+d*W,r[6]=_*A+x*D+m*$+d*ht,r[10]=_*I+x*F+m*G+d*_t,r[14]=_*S+x*k+m*et+d*Dt,r[3]=v*E+y*M+g*V+R*W,r[7]=v*A+y*D+g*$+R*ht,r[11]=v*I+y*F+g*G+R*_t,r[15]=v*S+y*k+g*et+R*Dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],x=t[7],m=t[11],d=t[15];return _*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+x*(+n*l*p-n*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+n*c*f-n*a*p-r*o*f+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-n*l*f+n*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],x=t[13],m=t[14],d=t[15],v=f*m*c-x*u*c+x*l*p-a*m*p-f*l*d+a*u*d,y=_*u*c-h*m*c-_*l*p+o*m*p+h*l*d-o*u*d,g=h*x*c-_*f*c+_*a*p-o*x*p-h*a*d+o*f*d,R=_*f*l-h*x*l-_*a*u+o*x*u+h*a*m-o*f*m,E=n*v+i*y+s*g+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(x*u*r-f*m*r-x*s*p+i*m*p+f*s*d-i*u*d)*A,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*A,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*A,t[4]=y*A,t[5]=(h*m*r-_*u*r+_*s*p-n*m*p-h*s*d+n*u*d)*A,t[6]=(_*l*r-o*m*r-_*s*c+n*m*c+o*s*d-n*l*d)*A,t[7]=(o*u*r-h*l*r+h*s*c-n*u*c-o*s*p+n*l*p)*A,t[8]=g*A,t[9]=(_*f*r-h*x*r-_*i*p+n*x*p+h*i*d-n*f*d)*A,t[10]=(o*x*r-_*a*r+_*i*c-n*x*c-o*i*d+n*a*d)*A,t[11]=(h*a*r-o*f*r-h*i*c+n*f*c+o*i*p-n*a*p)*A,t[12]=R*A,t[13]=(h*x*s-_*f*s+_*i*u-n*x*u-h*i*m+n*f*m)*A,t[14]=(_*a*s-o*x*s-_*i*l+n*x*l+o*i*m-n*a*m)*A,t[15]=(o*f*s-h*a*s+h*i*l-n*f*l-o*i*u+n*a*u)*A,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,_=r*f,x=o*h,m=o*f,d=a*f,v=l*c,y=l*h,g=l*f,R=i.x,E=i.y,A=i.z;return s[0]=(1-(x+d))*R,s[1]=(p+g)*R,s[2]=(_-y)*R,s[3]=0,s[4]=(p-g)*E,s[5]=(1-(u+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(_+y)*A,s[9]=(m-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/r,h=1/o,f=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,n.setFromRotationMatrix(Si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=ns){let l=this.elements,c=2*r/(n-t),h=2*r/(i-s),f=(n+t)/(n-t),u=(i+s)/(i-s),p,_;if(a===ns)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=ns){let l=this.elements,c=1/(n-t),h=1/(i-s),f=1/(o-r),u=(n+t)*c,p=(i+s)*h,_,x;if(a===ns)_=(o+r)*f,x=-2*f;else if(a===Xa)_=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},br=new L,Si=new Me,Zp=new L(0,0,0),Yp=new L(1,1,1),Ms=new L,pa=new L,ci=new L,N0=new Me,O0=new Ai,zi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return N0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return O0.setFromEuler(this),this.setFromQuaternion(O0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,F0=new L,Sr=new Ai,ji=new Me,ma=new L,Mo=new L,Kp=new L,jp=new Ai,B0=new L(1,0,0),k0=new L(0,1,0),H0=new L(0,0,1),z0={type:"added"},Qp={type:"removed"},Er={type:"childadded",child:null},fc={type:"childremoved",child:null},Je=class e extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new zi,i=new Ai,s=new L(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new pe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,n){return Sr.setFromAxisAngle(t,n),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(B0,t)}rotateY(t){return this.rotateOnAxis(k0,t)}rotateZ(t){return this.rotateOnAxis(H0,t)}translateOnAxis(t,n){return F0.copy(t).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(B0,t)}translateY(t){return this.translateOnAxis(k0,t)}translateZ(t){return this.translateOnAxis(H0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?ma.copy(t):ma.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Mo,ma,this.up):ji.lookAt(ma,Mo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(ji),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(z0),Er.child=t,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Qp),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(z0),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new L,Qi=new L,uc=new L,ts=new L,Tr=new L,wr=new L,V0=new L,dc=new L,pc=new L,mc=new L,_c=new We,xc=new We,gc=new We,Ts=class e{constructor(t=new L,n=new L,i=new L){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ei.subVectors(t,n),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Ei.subVectors(s,n),Qi.subVectors(i,n),uc.subVectors(t,n);let o=Ei.dot(Ei),a=Ei.dot(Qi),l=Ei.dot(uc),c=Qi.dot(Qi),h=Qi.dot(uc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,_=(o*h-a*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return _c.setScalar(0),xc.setScalar(0),gc.setScalar(0),_c.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,i),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_c,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,n,i,s){return Ei.subVectors(i,n),Qi.subVectors(t,n),Ei.cross(Qi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ei.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,i),wr.subVectors(r,i),dc.subVectors(t,i);let l=Tr.dot(dc),c=wr.dot(dc);if(l<=0&&c<=0)return n.copy(i);pc.subVectors(t,s);let h=Tr.dot(pc),f=wr.dot(pc);if(h>=0&&f<=h)return n.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Tr,o);mc.subVectors(t,r);let p=Tr.dot(mc),_=wr.dot(mc);if(_>=0&&p<=_)return n.copy(r);let x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(wr,a);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return V0.subVectors(r,s),a=(f-h)/(f-h+(p-_)),n.copy(s).addScaledVector(V0,a);let d=1/(m+x+u);return o=x*d,a=u*d,n.copy(i).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},_a={h:0,s:0,l:0};function yc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Vt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=Re.workingColorSpace){return this.r=t,this.g=n,this.b=i,Re.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=Re.workingColorSpace){if(t=mf(t,1),n=Fn(n,0,1),i=Fn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=an){let i=$u[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Re.fromWorkingColorSpace(Zn.copy(this),t),Math.round(Fn(Zn.r*255,0,255))*65536+Math.round(Fn(Zn.g*255,0,255))*256+Math.round(Fn(Zn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Re.workingColorSpace){Re.fromWorkingColorSpace(Zn.copy(this),n);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=Re.workingColorSpace){return Re.fromWorkingColorSpace(Zn.copy(this),n),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=an){Re.fromWorkingColorSpace(Zn.copy(this),t);let n=Zn.r,i=Zn.g,s=Zn.b;return t!==an?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+n,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(bs),t.getHSL(_a);let i=Lo(bs.h,_a.h,n),s=Lo(bs.s,_a.s,n),r=Lo(bs.l,_a.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Vt;Vt.NAMES=$u;var tm=0,ls=class extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Hi(),this.name="",this.blending=Br,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Oc,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(i.blending=this.blending),this.side!==Cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nc&&(i.blendSrc=this.blendSrc),this.blendDst!==Oc&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==T0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new L,xa=new st,cn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)xa.fromBufferAttribute(this,n),xa.applyMatrix3(t),this.setXY(n,xa.x,xa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix3(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ti(n,this.array)),n}setX(t,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ti(n,this.array)),n}setY(t,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ti(n,this.array)),n}setZ(t,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ti(n,this.array)),n}setW(t,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=He(n,this.array),i=He(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=He(n,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=He(n,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var Ya=class extends cn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ja=class extends cn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ee=class extends cn{constructor(t,n,i){super(new Float32Array(t),n,i)}},em=0,xi=new Me,vc=new Je,Ar=new L,hi=new as,bo=new as,On=new L,Ke=class e extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Ja:Ya)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,n,i){return xi.makeTranslation(t,n,i),this.applyMatrix4(xi),this}scale(t,n,i){return xi.makeScale(t,n,i),this.applyMatrix4(xi),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(hi.min,bo.min),hi.expandByPoint(On),On.addVectors(hi.max,bo.max),hi.expandByPoint(On)):(hi.expandByPoint(bo.min),hi.expandByPoint(bo.max))}hi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(On));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),On.add(Ar)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new L,l[I]=new L;let c=new L,h=new L,f=new L,u=new st,p=new st,_=new st,x=new L,m=new L;function d(I,S,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),_.sub(u);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],D=M.start,F=M.count;for(let k=D,V=D+F;k<V;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new L,g=new L,R=new L,E=new L;function A(I){R.fromBufferAttribute(s,I),E.copy(R);let S=a[I];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),g.crossVectors(E,S);let D=g.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,S=v.length;I<S;++I){let M=v[I],D=M.start,F=M.count;for(let k=D,V=D+F;k<V;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)On.fromBufferAttribute(t,n),On.normalize(),t.setXYZ(n,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)u[_++]=c[p++]}return new cn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},G0=new Me,Ws=new tr,ga=new Is,W0=new L,ya=new L,va=new L,Ma=new L,Mc=new L,ba=new L,X0=new L,Sa=new L,lt=class extends Je{constructor(t=new Ke,n=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Mc.fromBufferAttribute(f,t),o?ba.addScaledVector(Mc,h):ba.addScaledVector(Mc.sub(n),h))}n.add(ba)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ga.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ga,W0)===null||Ws.origin.distanceToSquared(W0)>(t.far-t.near)**2))&&(G0.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(G0),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ws)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){let m=u[_],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let g=v,R=y;g<R;g+=3){let E=a.getX(g),A=a.getX(g+1),I=a.getX(g+2);s=Ea(this,d,t,i,c,h,f,E,A,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);s=Ea(this,o,t,i,c,h,f,v,y,g),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=u.length;_<x;_++){let m=u[_],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let g=v,R=y;g<R;g+=3){let E=g,A=g+1,I=g+2;s=Ea(this,d,t,i,c,h,f,E,A,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,d=x;m<d;m+=3){let v=m,y=m+1,g=m+2;s=Ea(this,o,t,i,c,h,f,v,y,g),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function nm(e,t,n,i,s,r,o,a){let l;if(t.side===Mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Cs,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sa);return c<n.near||c>n.far?null:{distance:c,point:Sa.clone(),object:e}}function Ea(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,ya),e.getVertexPosition(l,va),e.getVertexPosition(c,Ma);let h=nm(e,t,n,i,ya,va,Ma,X0);if(h){let f=new L;Ts.getBarycoord(X0,ya,va,Ma,f),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,l,c,f,new st)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,f,new st)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Ts.getNormal(ya,va,Ma,u.normal),h.face=u,h.barycoord=f}return h}var Xe=class e extends Ke{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,i,n,t,o,r,0),_("z","y","x",1,-1,i,n,-t,o,r,1),_("x","z","y",1,1,t,i,n,s,o,2),_("x","z","y",1,-1,t,i,-n,s,o,3),_("x","y","z",1,-1,t,n,i,s,r,4),_("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(f,2));function _(x,m,d,v,y,g,R,E,A,I,S){let M=g/A,D=R/I,F=g/2,k=R/2,V=E/2,$=A+1,G=I+1,et=0,W=0,ht=new L;for(let _t=0;_t<G;_t++){let Dt=_t*D-k;for(let re=0;re<$;re++){let gt=re*M-F;ht[x]=gt*v,ht[m]=Dt*y,ht[d]=V,c.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[d]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(re/A),f.push(1-_t/I),et+=1}}for(let _t=0;_t<I;_t++)for(let Dt=0;Dt<A;Dt++){let re=u+Dt+$*_t,gt=u+Dt+$*(_t+1),Q=u+(Dt+1)+$*(_t+1),mt=u+(Dt+1)+$*_t;l.push(re,gt,mt),l.push(gt,Q,mt),W+=6}a.addGroup(p,W,S),p+=W,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $r(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function jn(e){let t={};for(let n=0;n<e.length;n++){let i=$r(e[n]);for(let s in i)t[s]=i[s]}return t}function im(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Zu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var sm={clone:$r,merge:jn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ka=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ns}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new L,q0=new st,$0=new st,Yn=class extends Ka{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,n){return this.getViewBounds(t,q0,$0),n.subVectors($0,q0)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Rr=-90,Cr=1,Eh=class extends Je{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Rr,Cr,t,n);s.layers=this.layers,this.add(s);let r=new Yn(Rr,Cr,t,n);r.layers=this.layers,this.add(r);let o=new Yn(Rr,Cr,t,n);o.layers=this.layers,this.add(o);let a=new Yn(Rr,Cr,t,n);a.layers=this.layers,this.add(a);let l=new Yn(Rr,Cr,t,n);l.layers=this.layers,this.add(l);let c=new Yn(Rr,Cr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ja=class extends ni{constructor(t,n,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:Gr,super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends os{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Bi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:ws});r.uniforms.tEquirect.value=n;let o=new lt(s,r),a=n.minFilter;return n.minFilter===js&&(n.minFilter=Bi),new Eh(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},bc=new L,am=new L,lm=new pe,fi=class{constructor(t=new L(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=bc.subVectors(i,n).cross(am.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||lm.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Is,Ta=new L,Ho=class{constructor(t=new fi,n=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ns){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],_=s[9],x=s[10],m=s[11],d=s[12],v=s[13],y=s[14],g=s[15];if(i[0].setComponents(l-r,u-c,m-p,g-d).normalize(),i[1].setComponents(l+r,u+c,m+p,g+d).normalize(),i[2].setComponents(l+o,u+h,m+_,g+v).normalize(),i[3].setComponents(l-o,u-h,m-_,g-v).normalize(),i[4].setComponents(l-a,u-f,m-x,g-y).normalize(),n===ns)i[5].setComponents(l+a,u+f,m+x,g+y).normalize();else if(n===Xa)i[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yu(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function cm(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let x=f[p];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vn=class e extends Ke{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=n/l,p=[],_=[],x=[],m=[];for(let d=0;d<h;d++){let v=d*u-o;for(let y=0;y<c;y++){let g=y*f-r;_.push(g,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,g=v+c*(d+1),R=v+1+c*(d+1),E=v+1+c*d;p.push(y,g,E),p.push(g,R,E)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h2=`uniform sampler2D t2D;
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`#include <common>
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
}`,_2=`#if DEPTH_PACKING == 3200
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
}`,x2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M2=`uniform float scale;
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
}`,b2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,T2=`#define LAMBERT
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
}`,w2=`#define LAMBERT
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
}`,A2=`#define MATCAP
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
}`,R2=`#define MATCAP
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
}`,C2=`#define NORMAL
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
}`,P2=`#define NORMAL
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
}`,I2=`#define PHONG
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
}`,L2=`#define PHONG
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
}`,D2=`#define STANDARD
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
}`,U2=`#define STANDARD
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
}`,N2=`#define TOON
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
}`,O2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,B2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,H2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,V2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:hm,alphahash_pars_fragment:fm,alphamap_fragment:um,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:gm,batching_vertex:ym,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Dm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Om,displacementmap_vertex:Fm,emissivemap_fragment:Bm,emissivemap_pars_fragment:km,colorspace_fragment:Hm,colorspace_pars_fragment:zm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n1,envmap_vertex:qm,fog_vertex:$m,fog_pars_vertex:Zm,fog_fragment:Ym,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t1,lights_pars_begin:e1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:h1,lights_fragment_end:f1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:_1,map_pars_fragment:x1,map_particle_fragment:g1,map_particle_pars_fragment:y1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:M1,morphinstance_vertex:b1,morphcolor_vertex:S1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:w1,normal_fragment_begin:A1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:P1,normal_vertex:I1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:O1,opaque_fragment:F1,packing:B1,premultiplied_alpha_fragment:k1,project_vertex:H1,dithering_fragment:z1,dithering_pars_fragment:V1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:$1,shadowmask_pars_fragment:Z1,skinbase_vertex:Y1,skinning_pars_vertex:J1,skinning_vertex:K1,skinnormal_vertex:j1,specularmap_fragment:Q1,specularmap_pars_fragment:t2,tonemapping_fragment:e2,tonemapping_pars_fragment:n2,transmission_fragment:i2,transmission_pars_fragment:s2,uv_pars_fragment:r2,uv_pars_vertex:o2,uv_vertex:a2,worldpos_vertex:l2,background_vert:c2,background_frag:h2,backgroundCube_vert:f2,backgroundCube_frag:u2,cube_vert:d2,cube_frag:p2,depth_vert:m2,depth_frag:_2,distanceRGBA_vert:x2,distanceRGBA_frag:g2,equirect_vert:y2,equirect_frag:v2,linedashed_vert:M2,linedashed_frag:b2,meshbasic_vert:S2,meshbasic_frag:E2,meshlambert_vert:T2,meshlambert_frag:w2,meshmatcap_vert:A2,meshmatcap_frag:R2,meshnormal_vert:C2,meshnormal_frag:P2,meshphong_vert:I2,meshphong_frag:L2,meshphysical_vert:D2,meshphysical_frag:U2,meshtoon_vert:N2,meshtoon_frag:O2,points_vert:F2,points_frag:B2,shadow_vert:k2,shadow_frag:H2,sprite_vert:z2,sprite_frag:V2},St={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Fi={basic:{uniforms:jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:jn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:jn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:jn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:jn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:jn([St.points,St.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:jn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:jn([St.common,St.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:jn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:jn([St.sprite,St.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:jn([St.common,St.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:jn([St.lights,St.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Fi.physical={uniforms:jn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var wa={r:0,b:0,g:0},qs=new zi,G2=new Me;function W2(e,t,n,i,s,r,o){let a=new Vt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?n:t).get(y)),y}function x(v){let y=!1,g=_(v);g===null?d(a,l):g&&g.isColor&&(d(g,1),y=!0);let R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(v,y){let g=_(y);g&&(g.isCubeTexture||g.mapping===vl)?(h===void 0&&(h=new lt(new Xe(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:$r(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(qs)),h.material.toneMapped=Re.getTransfer(g.colorSpace)!==Ge,(f!==g||u!==g.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,f=g,u=g.version,p=e.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new lt(new Vn(2,2),new Vi({name:"BackgroundMaterial",uniforms:$r(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Re.getTransfer(g.colorSpace)!==Ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,p=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(wa,Zu(e)),i.buffers.color.setClear(wa.r,wa.g,wa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:x,addToRenderList:m}}function X2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,D,F,k,V){let $=!1,G=f(k,F,D);r!==G&&(r=G,c(r.object)),$=p(M,k,F,V),$&&_(M,k,F,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,g(M,D,F,k),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function h(M){return e.deleteVertexArray(M)}function f(M,D,F){let k=F.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let $=V[D.id];$===void 0&&($={},V[D.id]=$);let G=$[k];return G===void 0&&(G=u(l()),$[k]=G),G}function u(M){let D=[],F=[],k=[];for(let V=0;V<n;V++)D[V]=0,F[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,D,F,k){let V=r.attributes,$=D.attributes,G=0,et=F.getAttributes();for(let W in et)if(et[W].location>=0){let _t=V[W],Dt=$[W];if(Dt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Dt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Dt=M.instanceColor)),_t===void 0||_t.attribute!==Dt||Dt&&_t.data!==Dt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function _(M,D,F,k){let V={},$=D.attributes,G=0,et=F.getAttributes();for(let W in et)if(et[W].location>=0){let _t=$[W];_t===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let Dt={};Dt.attribute=_t,_t&&_t.data&&(Dt.data=_t.data),V[W]=Dt,G++}r.attributes=V,r.attributesNum=G,r.index=k}function x(){let M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function m(M){d(M,0)}function d(M,D){let F=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;F[M]=1,k[M]===0&&(e.enableVertexAttribArray(M),k[M]=1),V[M]!==D&&(e.vertexAttribDivisor(M,D),V[M]=D)}function v(){let M=r.newAttributes,D=r.enabledAttributes;for(let F=0,k=D.length;F<k;F++)D[F]!==M[F]&&(e.disableVertexAttribArray(F),D[F]=0)}function y(M,D,F,k,V,$,G){G===!0?e.vertexAttribIPointer(M,D,F,V,$):e.vertexAttribPointer(M,D,F,k,V,$)}function g(M,D,F,k){x();let V=k.attributes,$=F.getAttributes(),G=D.defaultAttributeValues;for(let et in $){let W=$[et];if(W.location>=0){let ht=V[et];if(ht===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let _t=ht.normalized,Dt=ht.itemSize,re=t.get(ht);if(re===void 0)continue;let gt=re.buffer,Q=re.type,mt=re.bytesPerElement,Ot=Q===e.INT||Q===e.UNSIGNED_INT||ht.gpuType===lf;if(ht.isInterleavedBufferAttribute){let xt=ht.data,Yt=xt.stride,ee=ht.offset;if(xt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)d(W.location+Jt,xt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)m(W.location+Jt);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let Jt=0;Jt<W.locationSize;Jt++)y(W.location+Jt,Dt/W.locationSize,Q,_t,Yt*mt,(ee+Dt/W.locationSize*Jt)*mt,Ot)}else{if(ht.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)d(W.location+xt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);e.bindBuffer(e.ARRAY_BUFFER,gt);for(let xt=0;xt<W.locationSize;xt++)y(W.location+xt,Dt/W.locationSize,Q,_t,Dt*mt,Dt/W.locationSize*xt*mt,Ot)}}else if(G!==void 0){let _t=G[et];if(_t!==void 0)switch(_t.length){case 2:e.vertexAttrib2fv(W.location,_t);break;case 3:e.vertexAttrib3fv(W.location,_t);break;case 4:e.vertexAttrib4fv(W.location,_t);break;default:e.vertexAttrib1fv(W.location,_t)}}}}v()}function R(){I();for(let M in i){let D=i[M];for(let F in D){let k=D[F];for(let V in k)h(k[V].object),delete k[V];delete D[F]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let F in D){let k=D[F];for(let V in k)h(k[V].object),delete k[V];delete D[F]}delete i[M.id]}function A(M){for(let D in i){let F=i[D];if(F[M.id]===void 0)continue;let k=F[M.id];for(let V in k)h(k[V].object),delete k[V];delete F[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function q2(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];n.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*u[x];n.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $2(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wi&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ss&&i.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ki&&!I)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:R,maxSamples:E}}function Z2(e){let t=this,n=null,i=0,s=!1,r=!1,o=new fi,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=e.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,g=d.clippingState||null;l.value=g,g=h(_,u,y,p);for(let R=0;R!==y;++R)g[R]=n[R];d.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,_){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,_!==!0||m===null){let d=p+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,g=p;y!==x;++y,g+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y2(e){let t=new WeakMap;function n(o,a){return a===Wc?o.mapping=Gr:a===Xc&&(o.mapping=Wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Th(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Qa=class extends Ka{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Or=4,Z0=[.125,.215,.35,.446,.526,.582],Js=20,Sc=new Qa,Y0=new Vt,Ec=null,Tc=0,wc=0,Ac=!1,Zs=(1+Math.sqrt(5))/2,Pr=1/Zs,J0=[new L(-Zs,Pr,0),new L(Zs,Pr,0),new L(-Pr,0,Zs),new L(Pr,0,Zs),new L(0,Zs,-Pr),new L(0,Zs,Pr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Tc,wc),this._renderer.xr.enabled=Ac,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Gr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Zo,format:wi,colorSpace:eo,depthBuffer:!1},s=K0(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K0(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J2(r)),this._blurMaterial=K2(r,t,n)}return s}_compileMaterial(t){let n=new lt(this._lodPlanes[0],t);this._renderer.compile(n,Sc)}_sceneToCubeUV(t,n,i,s){let a=new Yn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Y0),h.toneMapping=As,h.autoClear=!1;let p=new bn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),_=new lt(new Xe,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Y0),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;Aa(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Gr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Aa(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Sc)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=J0[(s-r-1)%J0.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new lt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Js-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let d=[],v=0;for(let A=0;A<Js;++A){let I=A/x,S=Math.exp(-I*I/2);d.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=_,u.mipInt.value=y-i;let g=this._sizeLods[s],R=3*g*(s>y-Or?s-y+Or:0),E=4*(this._cubeSize-g);Aa(n,R,E,3*g,2*g),l.setRenderTarget(n),l.render(f,Sc)}};function J2(e){let t=[],n=[],i=[],s=e,r=e-Or+1+Z0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;o>e-Or?l=Z0[o-e+Or-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,m=2,d=1,v=new Float32Array(x*_*p),y=new Float32Array(m*_*p),g=new Float32Array(d*_*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,I=E>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(S,x*_*E),y.set(u,m*_*E);let M=[E,E,E,E,E,E];g.set(M,d*_*E)}let R=new Ke;R.setAttribute("position",new cn(v,x)),R.setAttribute("uv",new cn(y,m)),R.setAttribute("faceIndex",new cn(g,d)),t.push(R),s>Or&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function K0(e,t,n){let i=new os(e,t,n);return i.texture.mapping=vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function K2(e,t,n){let i=new Float32Array(Js),s=new L(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function j0(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function Q0(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function j2(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wc||l===Xc,h=l===Gr||l===Wr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return n===null&&(n=new Zr(e)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Zr(e)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Q2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t_(e,t,n,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);for(let _ in u.morphAttributes){let x=u.morphAttributes[_];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,n.memory.geometries++),u}function l(f){let u=f.attributes;for(let _ in u)t.update(u[_],e.ARRAY_BUFFER);let p=f.morphAttributes;for(let _ in p){let x=p[_];for(let m=0,d=x.length;m<d;m++)t.update(x[m],e.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,_=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,g=v.length;y<g;y+=3){let R=v[y+0],E=v[y+1],A=v[y+2];u.push(R,E,E,A,A,R)}}else if(_!==void 0){let v=_.array;x=_.version;for(let y=0,g=v.length/3-1;y<g;y+=3){let R=y+0,E=y+1,A=y+2;u.push(R,E,E,A,A,R)}}else return;let m=new(qu(u)?Ja:Ya)(u,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function e_(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){e.drawElements(i,p,r,u*o),n.update(p,i,1)}function c(u,p,_){_!==0&&(e.drawElementsInstanced(i,p,r,u*o,_),n.update(p,i,_))}function h(u,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];n.update(m,i,1)}function f(u,p,_,x){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,x,0,_);let d=0;for(let v=0;v<_;v++)d+=p[v]*x[v];n.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function n_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function i_(e,t,n){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),x===!0&&(y=3);let g=a.attributes.position.count*y,R=1;g>t.maxTextureSize&&(R=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let E=new Float32Array(g*R*4*f),A=new Za(E,g,R,f);A.type=ki,A.needsUpdate=!0;let I=y*4;for(let M=0;M<f;M++){let D=m[M],F=d[M],k=v[M],V=g*R*4*M;for(let $=0;$<D.count;$++){let G=$*I;p===!0&&(s.fromBufferAttribute(D,$),E[V+G+0]=s.x,E[V+G+1]=s.y,E[V+G+2]=s.z,E[V+G+3]=0),_===!0&&(s.fromBufferAttribute(F,$),E[V+G+4]=s.x,E[V+G+5]=s.y,E[V+G+6]=s.z,E[V+G+7]=0),x===!0&&(s.fromBufferAttribute(k,$),E[V+G+8]=s.x,E[V+G+9]=s.y,E[V+G+10]=s.z,E[V+G+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new st(g,R)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function s_(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}var tl=class extends ni{constructor(t,n,i,s,r,o,a,l,c,h=kr){if(h!==kr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===kr&&(i=Qs),i===void 0&&h===qr&&(i=Xr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ju=new ni,tu=new tl(1,1),Ku=new Za,ju=new Sh,Qu=new ja,eu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function no(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function An(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function bl(e,t){let n=nu[t];n===void 0&&(n=new Int32Array(t),nu[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function r_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;e.uniform2fv(this.addr,t),Rn(n,t)}}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(An(n,t))return;e.uniform3fv(this.addr,t),Rn(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;e.uniform4fv(this.addr,t),Rn(n,t)}}function c_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(An(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,i))return;ru.set(i),e.uniformMatrix2fv(this.addr,!1,ru),Rn(n,i)}}function h_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(An(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,i))return;su.set(i),e.uniformMatrix3fv(this.addr,!1,su),Rn(n,i)}}function f_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(An(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,i))return;iu.set(i),e.uniformMatrix4fv(this.addr,!1,iu),Rn(n,i)}}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;e.uniform2iv(this.addr,t),Rn(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(An(n,t))return;e.uniform3iv(this.addr,t),Rn(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;e.uniform4iv(this.addr,t),Rn(n,t)}}function __(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;e.uniform2uiv(this.addr,t),Rn(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(An(n,t))return;e.uniform3uiv(this.addr,t),Rn(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;e.uniform4uiv(this.addr,t),Rn(n,t)}}function v_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(tu.compareFunction=Xu,r=tu):r=Ju,n.setTexture2D(t||r,s)}function M_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ju,s)}function b_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Qu,s)}function S_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Ku,s)}function E_(e){switch(e){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return f_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return __;case 36294:return x_;case 36295:return g_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return S_}}function T_(e,t){e.uniform1fv(this.addr,t)}function w_(e,t){let n=no(t,this.size,2);e.uniform2fv(this.addr,n)}function A_(e,t){let n=no(t,this.size,3);e.uniform3fv(this.addr,n)}function R_(e,t){let n=no(t,this.size,4);e.uniform4fv(this.addr,n)}function C_(e,t){let n=no(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function P_(e,t){let n=no(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function I_(e,t){let n=no(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function L_(e,t){e.uniform1iv(this.addr,t)}function D_(e,t){e.uniform2iv(this.addr,t)}function U_(e,t){e.uniform3iv(this.addr,t)}function N_(e,t){e.uniform4iv(this.addr,t)}function O_(e,t){e.uniform1uiv(this.addr,t)}function F_(e,t){e.uniform2uiv(this.addr,t)}function B_(e,t){e.uniform3uiv(this.addr,t)}function k_(e,t){e.uniform4uiv(this.addr,t)}function H_(e,t,n){let i=this.cache,s=t.length,r=bl(n,s);An(i,r)||(e.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||Ju,r[o])}function z_(e,t,n){let i=this.cache,s=t.length,r=bl(n,s);An(i,r)||(e.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||ju,r[o])}function V_(e,t,n){let i=this.cache,s=t.length,r=bl(n,s);An(i,r)||(e.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Qu,r[o])}function G_(e,t,n){let i=this.cache,s=t.length,r=bl(n,s);An(i,r)||(e.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Ku,r[o])}function W_(e){switch(e){case 5126:return T_;case 35664:return w_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return U_;case 35669:case 35673:return N_;case 5125:return O_;case 36294:return F_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var wh=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=E_(n.type)}},Ah=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=W_(n.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function ou(e,t){e.seq.push(t),e.map[t.id]=t}function X_(e,t,n){let i=e.name,s=i.length;for(Rc.lastIndex=0;;){let r=Rc.exec(i),o=Rc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ou(n,c===void 0?new wh(a,e,t):new Ah(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new Rh(a),ou(n,f)),n=f}}}var zr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);X_(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function au(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var q_=37297,$_=0;function Z_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var lu=new pe;function Y_(e){Re._getMatrix(lu,Re.workingColorSpace,e);let t=`mat3( ${lu.elements.map(n=>n.toFixed(4))} )`;switch(Re.getTransfer(e)){case Ml:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Z_(e.getShaderSource(t),o)}else return s}function J_(e,t){let n=Y_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function K_(e,t){let n;switch(t){case lp:n="Linear";break;case cp:n="Reinhard";break;case hp:n="Cineon";break;case fp:n="ACESFilmic";break;case dp:n="AgX";break;case af:n="Neutral";break;case up:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ra=new L;function j_(){Re.getLuminanceCoefficients(Ra);let e=Ra.x.toFixed(4),t=Ra.y.toFixed(4),n=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function tx(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function ex(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Po(e){return e!==""}function hu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(nx,sx)}var ix=new Map;function sx(e,t){let n=_e[t];if(n===void 0){let i=ix.get(t);if(i!==void 0)n=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ch(n)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(e){return e.replace(rx,ox)}function ox(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ax(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function lx(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Gr:case Wr:t="ENVMAP_TYPE_CUBE";break;case vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cx(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Wr&&(t="ENVMAP_MODE_REFRACTION"),t}function hx(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function fx(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function ux(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=ax(n),c=lx(n),h=cx(n),f=hx(n),u=fx(n),p=Q_(n),_=tx(r),x=s.createProgram(),m,d,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Po).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Po).join(`
`),d.length>0&&(d+=`
`)):(m=[du(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),d=[du(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==As?"#define TONE_MAPPING":"",n.toneMapping!==As?_e.tonemapping_pars_fragment:"",n.toneMapping!==As?K_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,J_("linearToOutputTexel",n.outputColorSpace),j_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Po).join(`
`)),o=Ch(o),o=hu(o,n),o=fu(o,n),a=Ch(a),a=hu(a,n),a=fu(a,n),o=uu(o),a=uu(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===w0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===w0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,g=v+d+a,R=au(s,s.VERTEX_SHADER,y),E=au(s,s.FRAGMENT_SHADER,g);s.attachShader(x,R),s.attachShader(x,E),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(e.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(E).trim(),$=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,R,E);else{let et=cu(s,R,"vertex"),W=cu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+et+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||V==="")&&(G=!1);G&&(D.diagnostics={runnable:$,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:d}})}s.deleteShader(R),s.deleteShader(E),I=new zr(s,x),S=ex(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,q_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var dx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ih(t),n.set(t,i)),i}},Ih=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(e,t,n,i,s,r,o){let a=new ko,l=new Ph,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,F,k){let V=F.fog,$=k.geometry,G=S.isMeshStandardMaterial?F.environment:null,et=(S.isMeshStandardMaterial?n:t).get(S.envMap||G),W=et&&et.mapping===vl?et.image.height:null,ht=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=_t!==void 0?_t.length:0,re=0;$.morphAttributes.position!==void 0&&(re=1),$.morphAttributes.normal!==void 0&&(re=2),$.morphAttributes.color!==void 0&&(re=3);let gt,Q,mt,Ot;if(ht){let De=Fi[ht];gt=De.vertexShader,Q=De.fragmentShader}else gt=S.vertexShader,Q=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),Ot=l.getFragmentShaderID(S);let xt=e.getRenderTarget(),Yt=e.state.buffers.depth.getReversed(),ee=k.isInstancedMesh===!0,Jt=k.isBatchedMesh===!0,ye=!!S.map,ot=!!S.matcap,pt=!!et,N=!!S.aoMap,Xt=!!S.lightMap,ft=!!S.bumpMap,It=!!S.normalMap,yt=!!S.displacementMap,Kt=!!S.emissiveMap,Et=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,X=S.clearcoat>0,tt=S.dispersion>0,at=S.iridescence>0,nt=S.sheen>0,wt=S.transmission>0,vt=b&&!!S.anisotropyMap,Ut=X&&!!S.clearcoatMap,de=X&&!!S.clearcoatNormalMap,dt=X&&!!S.clearcoatRoughnessMap,At=at&&!!S.iridescenceMap,$t=at&&!!S.iridescenceThicknessMap,Qt=nt&&!!S.sheenColorMap,Ft=nt&&!!S.sheenRoughnessMap,ne=!!S.specularMap,te=!!S.specularColorMap,Pe=!!S.specularIntensityMap,B=wt&&!!S.transmissionMap,Mt=wt&&!!S.thicknessMap,K=!!S.gradientMap,rt=!!S.alphaMap,Tt=S.alphaTest>0,Rt=!!S.alphaHash,ce=!!S.extensions,rn=As;S.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(rn=e.toneMapping);let Ln={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:gt,fragmentShader:Q,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:Ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&k._colorsTexture!==null,instancing:ee,instancingColor:ee&&k.instanceColor!==null,instancingMorph:ee&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:xt===null?e.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:eo,alphaToCoverage:!!S.alphaToCoverage,map:ye,matcap:ot,envMap:pt,envMapMode:pt&&et.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Xt,bumpMap:ft,normalMap:It,displacementMap:u&&yt,emissiveMap:Kt,normalMapObjectSpace:It&&S.normalMapType===xp,normalMapTangentSpace:It&&S.normalMapType===Wu,metalnessMap:Et,roughnessMap:P,anisotropy:b,anisotropyMap:vt,clearcoat:X,clearcoatMap:Ut,clearcoatNormalMap:de,clearcoatRoughnessMap:dt,dispersion:tt,iridescence:at,iridescenceMap:At,iridescenceThicknessMap:$t,sheen:nt,sheenColorMap:Qt,sheenRoughnessMap:Ft,specularMap:ne,specularColorMap:te,specularIntensityMap:Pe,transmission:wt,transmissionMap:B,thicknessMap:Mt,gradientMap:K,opaque:S.transparent===!1&&S.blending===Br&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:Tt,alphaHash:Rt,combine:S.combine,mapUv:ye&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Xt&&x(S.lightMap.channel),bumpMapUv:ft&&x(S.bumpMap.channel),normalMapUv:It&&x(S.normalMap.channel),displacementMapUv:yt&&x(S.displacementMap.channel),emissiveMapUv:Kt&&x(S.emissiveMap.channel),metalnessMapUv:Et&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:vt&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:te&&x(S.specularColorMap.channel),specularIntensityMapUv:Pe&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:Mt&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(It||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(ye||rt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Yt,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:rn,decodeVideoTexture:ye&&S.map.isVideoTexture===!0&&Re.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:Kt&&S.emissiveMap.isVideoTexture===!0&&Re.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ve,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ce&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&S.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ln.vertexUv1s=c.has(1),Ln.vertexUv2s=c.has(2),Ln.vertexUv3s=c.has(3),c.clear(),Ln}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(e.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let M=_[S.type],D;if(M){let F=Fi[M];D=sm.clone(F.uniforms)}else D=S.uniforms;return D}function R(S,M){let D;for(let F=0,k=h.length;F<k;F++){let V=h[F];if(V.cacheKey===M){D=V,++D.usedTimes;break}}return D===void 0&&(D=new ux(e,M,S,r),h.push(D)),D}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:g,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function mx(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function _x(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function pu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function mu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(f,u,p,_,x,m){let d=e[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:m},e[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,u,p,_,x,m){let d=o(f,u,p,_,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(f,u,p,_,x,m){let d=o(f,u,p,_,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(f,u){n.length>1&&n.sort(f||_x),i.length>1&&i.sort(u||pu),s.length>1&&s.sort(u||pu)}function h(){for(let f=t,u=e.length;f<u;f++){let p=e[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function xx(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new mu,e.set(i,[o])):s>=r.length?(o=new mu,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function gx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new L,color:new Vt};break;case"SpotLight":n={position:new L,direction:new L,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":n={color:new Vt,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function yx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var vx=0;function Mx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function bx(e){let t=new gx,n=yx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Me,o=new Me;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,_=0,x=0,m=0,d=0,v=0,y=0,g=0,R=0,E=0,A=0;c.sort(Mx);for(let S=0,M=c.length;S<M;S++){let D=c[S],F=D.color,k=D.intensity,V=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*k,f+=F.g*k,u+=F.b*k;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],k);A++}else if(D.isDirectionalLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,W=n.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=D.shadow.matrix,v++}i.directional[p]=G,p++}else if(D.isSpotLight){let G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(F).multiplyScalar(k),G.distance=V,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[x]=G;let et=D.shadow;if(D.map&&(i.spotLightMap[R]=D.map,R++,et.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[x]=et.matrix,D.castShadow){let W=n.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=$,g++}x++}else if(D.isRectAreaLight){let G=t.get(D);G.color.copy(F).multiplyScalar(k),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=G,m++}else if(D.isPointLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let et=D.shadow,W=n.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=D.shadow.matrix,y++}i.point[_]=G,_++}else if(D.isHemisphereLight){let G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(k),G.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[d]=G,d++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==g||I.numSpotMaps!==R||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=g+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=p,I.pointLength=_,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=g,I.numSpotMaps=R,I.numLightProbes=A,i.version=vx++)}function l(c,h){let f=0,u=0,p=0,_=0,x=0,m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let g=i.directional[f];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(y.isSpotLight){let g=i.spot[p];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let g=i.rectArea[_];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let g=i.point[u];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let g=i.hemi[x];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function _u(e){let t=new bx(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sx(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _u(e),t.set(s,[a])):r>=o.length?(a=new _u(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var Lh=class extends ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dh=class extends ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function wx(e,t,n){let i=new Ho,s=new st,r=new st,o=new We,a=new Lh({depthPacking:_p}),l=new Dh,c={},h=n.maxTextureSize,f={[Cs]:Mn,[Mn]:Cs,[ve]:ve},u=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ex,fragmentShader:Tx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ke;_.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let d=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=e.getRenderTarget(),M=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),F=e.state;F.setBlending(ws),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=d!==es&&this.type===es,V=d===es&&this.type!==es;for(let $=0,G=E.length;$<G;$++){let et=E[$],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ht=W.getFrameExtents();if(s.multiply(ht),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,W.mapSize.y=r.y)),W.map===null||k===!0||V===!0){let Dt=this.type!==es?{minFilter:ui,magFilter:ui}:{};W.map!==null&&W.map.dispose(),W.map=new os(s.x,s.y,Dt),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let _t=W.getViewportCount();for(let Dt=0;Dt<_t;Dt++){let re=W.getViewport(Dt);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),F.viewport(o),W.updateMatrices(et,Dt),i=W.getFrustum(),g(A,I,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===es&&v(W,I),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,e.setRenderTarget(S,M,D)};function v(E,A){let I=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new os(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(A,null,I,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(A,null,I,p,x,null)}function y(E,A,I,S){let M=null,D=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=I.isPointLight===!0?l:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=M.uuid,k=A.uuid,V=c[F];V===void 0&&(V={},c[F]=V);let $=V[k];$===void 0&&($=M.clone(),V[k]=$,A.addEventListener("dispose",R)),M=$}if(M.visible=A.visible,M.wireframe=A.wireframe,S===es?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=e.properties.get(M);F.light=I}return M}function g(E,A,I,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===es)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let k=t.update(E),V=E.material;if(Array.isArray(V)){let $=k.groups;for(let G=0,et=$.length;G<et;G++){let W=$[G],ht=V[W.materialIndex];if(ht&&ht.visible){let _t=y(E,ht,S,M);E.onBeforeShadow(e,E,A,I,k,_t,W),e.renderBufferDirect(I,null,k,_t,E,W),E.onAfterShadow(e,E,A,I,k,_t,W)}}}else if(V.visible){let $=y(E,V,S,M);E.onBeforeShadow(e,E,A,I,k,$,null),e.renderBufferDirect(I,null,k,$,E,null),E.onAfterShadow(e,E,A,I,k,$,null)}}let F=E.children;for(let k=0,V=F.length;k<V;k++)g(F[k],A,I,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(let I in c){let S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Ax={[Fc]:Bc,[kc]:Vc,[Hc]:Gc,[Vr]:zc,[Bc]:Fc,[Vc]:kc,[Gc]:Hc,[zc]:Vr};function Rx(e,t){function n(){let B=!1,Mt=new We,K=null,rt=new We(0,0,0,0);return{setMask:function(Tt){K!==Tt&&!B&&(e.colorMask(Tt,Tt,Tt,Tt),K=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,Rt,ce,rn,Ln){Ln===!0&&(Tt*=rn,Rt*=rn,ce*=rn),Mt.set(Tt,Rt,ce,rn),rt.equals(Mt)===!1&&(e.clearColor(Tt,Rt,ce,rn),rt.copy(Mt))},reset:function(){B=!1,K=null,rt.set(-1,0,0,0)}}}function i(){let B=!1,Mt=!1,K=null,rt=null,Tt=null;return{setReversed:function(Rt){if(Mt!==Rt){let ce=t.get("EXT_clip_control");Mt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);let rn=Tt;Tt=null,this.setClear(rn)}Mt=Rt},getReversed:function(){return Mt},setTest:function(Rt){Rt?xt(e.DEPTH_TEST):Yt(e.DEPTH_TEST)},setMask:function(Rt){K!==Rt&&!B&&(e.depthMask(Rt),K=Rt)},setFunc:function(Rt){if(Mt&&(Rt=Ax[Rt]),rt!==Rt){switch(Rt){case Fc:e.depthFunc(e.NEVER);break;case Bc:e.depthFunc(e.ALWAYS);break;case kc:e.depthFunc(e.LESS);break;case Vr:e.depthFunc(e.LEQUAL);break;case Hc:e.depthFunc(e.EQUAL);break;case zc:e.depthFunc(e.GEQUAL);break;case Vc:e.depthFunc(e.GREATER);break;case Gc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}rt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){Tt!==Rt&&(Mt&&(Rt=1-Rt),e.clearDepth(Rt),Tt=Rt)},reset:function(){B=!1,K=null,rt=null,Tt=null,Mt=!1}}}function s(){let B=!1,Mt=null,K=null,rt=null,Tt=null,Rt=null,ce=null,rn=null,Ln=null;return{setTest:function(De){B||(De?xt(e.STENCIL_TEST):Yt(e.STENCIL_TEST))},setMask:function(De){Mt!==De&&!B&&(e.stencilMask(De),Mt=De)},setFunc:function(De,ri,yi){(K!==De||rt!==ri||Tt!==yi)&&(e.stencilFunc(De,ri,yi),K=De,rt=ri,Tt=yi)},setOp:function(De,ri,yi){(Rt!==De||ce!==ri||rn!==yi)&&(e.stencilOp(De,ri,yi),Rt=De,ce=ri,rn=yi)},setLocked:function(De){B=De},setClear:function(De){Ln!==De&&(e.clearStencil(De),Ln=De)},reset:function(){B=!1,Mt=null,K=null,rt=null,Tt=null,Rt=null,ce=null,rn=null,Ln=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],_=null,x=!1,m=null,d=null,v=null,y=null,g=null,R=null,E=null,A=new Vt(0,0,0),I=0,S=!1,M=null,D=null,F=null,k=null,V=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=et>=2);let ht=null,_t={},Dt=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),gt=new We().fromArray(Dt),Q=new We().fromArray(re);function mt(B,Mt,K,rt){let Tt=new Uint8Array(4),Rt=e.createTexture();e.bindTexture(B,Rt),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<K;ce++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(Mt,0,e.RGBA,1,1,rt,0,e.RGBA,e.UNSIGNED_BYTE,Tt):e.texImage2D(Mt+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Tt);return Rt}let Ot={};Ot[e.TEXTURE_2D]=mt(e.TEXTURE_2D,e.TEXTURE_2D,1),Ot[e.TEXTURE_CUBE_MAP]=mt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[e.TEXTURE_2D_ARRAY]=mt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ot[e.TEXTURE_3D]=mt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(e.DEPTH_TEST),o.setFunc(Vr),ft(!1),It(y0),xt(e.CULL_FACE),N(ws);function xt(B){h[B]!==!0&&(e.enable(B),h[B]=!0)}function Yt(B){h[B]!==!1&&(e.disable(B),h[B]=!1)}function ee(B,Mt){return f[B]!==Mt?(e.bindFramebuffer(B,Mt),f[B]=Mt,B===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Mt),B===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Jt(B,Mt){let K=p,rt=!1;if(B){K=u.get(Mt),K===void 0&&(K=[],u.set(Mt,K));let Tt=B.textures;if(K.length!==Tt.length||K[0]!==e.COLOR_ATTACHMENT0){for(let Rt=0,ce=Tt.length;Rt<ce;Rt++)K[Rt]=e.COLOR_ATTACHMENT0+Rt;K.length=Tt.length,rt=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,rt=!0);rt&&e.drawBuffers(K)}function ye(B){return _!==B?(e.useProgram(B),_=B,!0):!1}let ot={[Ys]:e.FUNC_ADD,[Gd]:e.FUNC_SUBTRACT,[Wd]:e.FUNC_REVERSE_SUBTRACT};ot[Xd]=e.MIN,ot[qd]=e.MAX;let pt={[$d]:e.ZERO,[Zd]:e.ONE,[Yd]:e.SRC_COLOR,[Nc]:e.SRC_ALPHA,[ep]:e.SRC_ALPHA_SATURATE,[Qd]:e.DST_COLOR,[Kd]:e.DST_ALPHA,[Jd]:e.ONE_MINUS_SRC_COLOR,[Oc]:e.ONE_MINUS_SRC_ALPHA,[tp]:e.ONE_MINUS_DST_COLOR,[jd]:e.ONE_MINUS_DST_ALPHA,[np]:e.CONSTANT_COLOR,[ip]:e.ONE_MINUS_CONSTANT_COLOR,[sp]:e.CONSTANT_ALPHA,[rp]:e.ONE_MINUS_CONSTANT_ALPHA};function N(B,Mt,K,rt,Tt,Rt,ce,rn,Ln,De){if(B===ws){x===!0&&(Yt(e.BLEND),x=!1);return}if(x===!1&&(xt(e.BLEND),x=!0),B!==Vd){if(B!==m||De!==S){if((d!==Ys||g!==Ys)&&(e.blendEquation(e.FUNC_ADD),d=Ys,g=Ys),De)switch(B){case Br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ps:e.blendFunc(e.ONE,e.ONE);break;case v0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case M0:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ps:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case v0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case M0:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,R=null,E=null,A.set(0,0,0),I=0,m=B,S=De}return}Tt=Tt||Mt,Rt=Rt||K,ce=ce||rt,(Mt!==d||Tt!==g)&&(e.blendEquationSeparate(ot[Mt],ot[Tt]),d=Mt,g=Tt),(K!==v||rt!==y||Rt!==R||ce!==E)&&(e.blendFuncSeparate(pt[K],pt[rt],pt[Rt],pt[ce]),v=K,y=rt,R=Rt,E=ce),(rn.equals(A)===!1||Ln!==I)&&(e.blendColor(rn.r,rn.g,rn.b,Ln),A.copy(rn),I=Ln),m=B,S=!1}function Xt(B,Mt){B.side===ve?Yt(e.CULL_FACE):xt(e.CULL_FACE);let K=B.side===Mn;Mt&&(K=!K),ft(K),B.blending===Br&&B.transparent===!1?N(ws):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let rt=B.stencilWrite;a.setTest(rt),rt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(e.SAMPLE_ALPHA_TO_COVERAGE):Yt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){M!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),M=B)}function It(B){B!==kd?(xt(e.CULL_FACE),B!==D&&(B===y0?e.cullFace(e.BACK):B===Hd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Yt(e.CULL_FACE),D=B}function yt(B){B!==F&&(G&&e.lineWidth(B),F=B)}function Kt(B,Mt,K){B?(xt(e.POLYGON_OFFSET_FILL),(k!==Mt||V!==K)&&(e.polygonOffset(Mt,K),k=Mt,V=K)):Yt(e.POLYGON_OFFSET_FILL)}function Et(B){B?xt(e.SCISSOR_TEST):Yt(e.SCISSOR_TEST)}function P(B){B===void 0&&(B=e.TEXTURE0+$-1),ht!==B&&(e.activeTexture(B),ht=B)}function b(B,Mt,K){K===void 0&&(ht===null?K=e.TEXTURE0+$-1:K=ht);let rt=_t[K];rt===void 0&&(rt={type:void 0,texture:void 0},_t[K]=rt),(rt.type!==B||rt.texture!==Mt)&&(ht!==K&&(e.activeTexture(K),ht=K),e.bindTexture(B,Mt||Ot[B]),rt.type=B,rt.texture=Mt)}function X(){let B=_t[ht];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{e.compressedTexImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{e.texSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{e.texSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{e.texStorage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{e.texStorage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{e.texImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(){try{e.texImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qt(B){gt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),gt.copy(B))}function Ft(B){Q.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function ne(B,Mt){let K=c.get(Mt);K===void 0&&(K=new WeakMap,c.set(Mt,K));let rt=K.get(B);rt===void 0&&(rt=e.getUniformBlockIndex(Mt,B.name),K.set(B,rt))}function te(B,Mt){let rt=c.get(Mt).get(B);l.get(Mt)!==rt&&(e.uniformBlockBinding(Mt,rt,B.__bindingPointIndex),l.set(Mt,rt))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},ht=null,_t={},f={},u=new WeakMap,p=[],_=null,x=!1,m=null,d=null,v=null,y=null,g=null,R=null,E=null,A=new Vt(0,0,0),I=0,S=!1,M=null,D=null,F=null,k=null,V=null,gt.set(0,0,e.canvas.width,e.canvas.height),Q.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Yt,bindFramebuffer:ee,drawBuffers:Jt,useProgram:ye,setBlending:N,setMaterial:Xt,setFlipSided:ft,setCullFace:It,setLineWidth:yt,setPolygonOffset:Kt,setScissorTest:Et,activeTexture:P,bindTexture:b,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:at,texImage2D:At,texImage3D:$t,updateUBOMapping:ne,uniformBlockBinding:te,texStorage2D:de,texStorage3D:dt,texSubImage2D:nt,texSubImage3D:wt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ut,scissor:Qt,viewport:Ft,reset:Pe}}function xu(e,t,n,i){let s=Cx(i);switch(n){case Bu:return e*t;case Hu:return e*t;case zu:return e*t*2;case ff:return e*t/s.components*s.byteLength;case uf:return e*t/s.components*s.byteLength;case Vu:return e*t*2/s.components*s.byteLength;case df:return e*t*2/s.components*s.byteLength;case ku:return e*t*3/s.components*s.byteLength;case wi:return e*t*4/s.components*s.byteLength;case pf:return e*t*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case za:case Va:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Jc:return Math.max(e,16)*Math.max(t,8)/4;case $c:case Yc:return Math.max(e,8)*Math.max(t,8)/2;case Kc:case jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case uh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ga:case ph:case mh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Gu:case _h:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xh:case gh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Cx(e){switch(e){case ss:case Nu:return{byteLength:1,components:1};case Fo:case Ou:case Zo:return{byteLength:2,components:1};case cf:case hf:return{byteLength:2,components:4};case Qs:case lf:case ki:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function Px(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,b){return p?new OffscreenCanvas(P,b):qa("canvas")}function x(P,b,X){let tt=1,at=Et(P);if((at.width>X||at.height>X)&&(tt=X/Math.max(at.width,at.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(tt*at.width),wt=Math.floor(tt*at.height);f===void 0&&(f=_(nt,wt));let vt=b?_(nt,wt):f;return vt.width=nt,vt.height=wt,vt.getContext("2d").drawImage(P,0,0,nt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+wt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){e.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(P,b,X,tt,at=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=b;if(b===e.RED&&(X===e.FLOAT&&(nt=e.R32F),X===e.HALF_FLOAT&&(nt=e.R16F),X===e.UNSIGNED_BYTE&&(nt=e.R8)),b===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(nt=e.R8UI),X===e.UNSIGNED_SHORT&&(nt=e.R16UI),X===e.UNSIGNED_INT&&(nt=e.R32UI),X===e.BYTE&&(nt=e.R8I),X===e.SHORT&&(nt=e.R16I),X===e.INT&&(nt=e.R32I)),b===e.RG&&(X===e.FLOAT&&(nt=e.RG32F),X===e.HALF_FLOAT&&(nt=e.RG16F),X===e.UNSIGNED_BYTE&&(nt=e.RG8)),b===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(nt=e.RG8UI),X===e.UNSIGNED_SHORT&&(nt=e.RG16UI),X===e.UNSIGNED_INT&&(nt=e.RG32UI),X===e.BYTE&&(nt=e.RG8I),X===e.SHORT&&(nt=e.RG16I),X===e.INT&&(nt=e.RG32I)),b===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(nt=e.RGB8UI),X===e.UNSIGNED_SHORT&&(nt=e.RGB16UI),X===e.UNSIGNED_INT&&(nt=e.RGB32UI),X===e.BYTE&&(nt=e.RGB8I),X===e.SHORT&&(nt=e.RGB16I),X===e.INT&&(nt=e.RGB32I)),b===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(nt=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(nt=e.RGBA16UI),X===e.UNSIGNED_INT&&(nt=e.RGBA32UI),X===e.BYTE&&(nt=e.RGBA8I),X===e.SHORT&&(nt=e.RGBA16I),X===e.INT&&(nt=e.RGBA32I)),b===e.RGB&&X===e.UNSIGNED_INT_5_9_9_9_REV&&(nt=e.RGB9_E5),b===e.RGBA){let wt=at?Ml:Re.getTransfer(tt);X===e.FLOAT&&(nt=e.RGBA32F),X===e.HALF_FLOAT&&(nt=e.RGBA16F),X===e.UNSIGNED_BYTE&&(nt=wt===Ge?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(nt=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(nt=e.RGB5_A1)}return(nt===e.R16F||nt===e.R32F||nt===e.RG16F||nt===e.RG32F||nt===e.RGBA16F||nt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(P,b){let X;return P?b===null||b===Qs||b===Xr?X=e.DEPTH24_STENCIL8:b===ki?X=e.DEPTH32F_STENCIL8:b===Fo&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qs||b===Xr?X=e.DEPTH_COMPONENT24:b===ki?X=e.DEPTH_COMPONENT32F:b===Fo&&(X=e.DEPTH_COMPONENT16),X}function R(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ui&&P.minFilter!==Bi?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){let b=P.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function A(P){let b=P.target;b.removeEventListener("dispose",A),M(b)}function I(P){let b=i.get(P);if(b.__webglInit===void 0)return;let X=P.source,tt=u.get(X);if(tt){let at=tt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(P),Object.keys(tt).length===0&&u.delete(X)}i.remove(P)}function S(P){let b=i.get(P);e.deleteTexture(b.__webglTexture);let X=P.source,tt=u.get(X);delete tt[b.__cacheKey],o.memory.textures--}function M(P){let b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let at=0;at<b.__webglFramebuffer[tt].length;at++)e.deleteFramebuffer(b.__webglFramebuffer[tt][at]);else e.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)e.deleteFramebuffer(b.__webglFramebuffer[tt]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=P.textures;for(let tt=0,at=X.length;tt<at;tt++){let nt=i.get(X[tt]);nt.__webglTexture&&(e.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(X[tt])}i.remove(P)}let D=0;function F(){D=0}function k(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function V(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function $(P,b){let X=i.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,P,b);return}}n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+b)}function G(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Q(X,P,b);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+b)}function et(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Q(X,P,b);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+b)}function W(P,b){let X=i.get(P);if(P.version>0&&X.__version!==P.version){mt(X,P,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+b)}let ht={[Oo]:e.REPEAT,[Ks]:e.CLAMP_TO_EDGE,[qc]:e.MIRRORED_REPEAT},_t={[ui]:e.NEAREST,[pp]:e.NEAREST_MIPMAP_NEAREST,[la]:e.NEAREST_MIPMAP_LINEAR,[Bi]:e.LINEAR,[ec]:e.LINEAR_MIPMAP_NEAREST,[js]:e.LINEAR_MIPMAP_LINEAR},Dt={[gp]:e.NEVER,[Ep]:e.ALWAYS,[yp]:e.LESS,[Xu]:e.LEQUAL,[vp]:e.EQUAL,[Sp]:e.GEQUAL,[Mp]:e.GREATER,[bp]:e.NOTEQUAL};function re(P,b){if(b.type===ki&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Bi||b.magFilter===ec||b.magFilter===la||b.magFilter===js||b.minFilter===Bi||b.minFilter===ec||b.minFilter===la||b.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,ht[b.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,ht[b.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,ht[b.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,_t[b.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ui||b.minFilter!==la&&b.minFilter!==js||b.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function gt(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));let tt=b.source,at=u.get(tt);at===void 0&&(at={},u.set(tt,at));let nt=V(b);if(nt!==P.__cacheKey){at[nt]===void 0&&(at[nt]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[nt].usedTimes++;let wt=at[P.__cacheKey];wt!==void 0&&(at[P.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),P.__cacheKey=nt,P.__webglTexture=at[nt].texture}return X}function Q(P,b,X){let tt=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=e.TEXTURE_3D);let at=gt(P,b),nt=b.source;n.bindTexture(tt,P.__webglTexture,e.TEXTURE0+X);let wt=i.get(nt);if(nt.version!==wt.__version||at===!0){n.activeTexture(e.TEXTURE0+X);let vt=Re.getPrimaries(Re.workingColorSpace),Ut=b.colorSpace===Es?null:Re.getPrimaries(b.colorSpace),de=b.colorSpace===Es||vt===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let dt=x(b.image,!1,s.maxTextureSize);dt=Kt(b,dt);let At=r.convert(b.format,b.colorSpace),$t=r.convert(b.type),Qt=y(b.internalFormat,At,$t,b.colorSpace,b.isVideoTexture);re(tt,b);let Ft,ne=b.mipmaps,te=b.isVideoTexture!==!0,Pe=wt.__version===void 0||at===!0,B=nt.dataReady,Mt=R(b,dt);if(b.isDepthTexture)Qt=g(b.format===qr,b.type),Pe&&(te?n.texStorage2D(e.TEXTURE_2D,1,Qt,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,Qt,dt.width,dt.height,0,At,$t,null));else if(b.isDataTexture)if(ne.length>0){te&&Pe&&n.texStorage2D(e.TEXTURE_2D,Mt,Qt,ne[0].width,ne[0].height);for(let K=0,rt=ne.length;K<rt;K++)Ft=ne[K],te?B&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,Ft.width,Ft.height,At,$t,Ft.data):n.texImage2D(e.TEXTURE_2D,K,Qt,Ft.width,Ft.height,0,At,$t,Ft.data);b.generateMipmaps=!1}else te?(Pe&&n.texStorage2D(e.TEXTURE_2D,Mt,Qt,dt.width,dt.height),B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt.width,dt.height,At,$t,dt.data)):n.texImage2D(e.TEXTURE_2D,0,Qt,dt.width,dt.height,0,At,$t,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,Qt,ne[0].width,ne[0].height,dt.depth);for(let K=0,rt=ne.length;K<rt;K++)if(Ft=ne[K],b.format!==wi)if(At!==null)if(te){if(B)if(b.layerUpdates.size>0){let Tt=xu(Ft.width,Ft.height,b.format,b.type);for(let Rt of b.layerUpdates){let ce=Ft.data.subarray(Rt*Tt/Ft.data.BYTES_PER_ELEMENT,(Rt+1)*Tt/Ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,Rt,Ft.width,Ft.height,1,At,ce)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,dt.depth,At,Ft.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,K,Qt,Ft.width,Ft.height,dt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?B&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,dt.depth,At,$t,Ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,K,Qt,Ft.width,Ft.height,dt.depth,0,At,$t,Ft.data)}else{te&&Pe&&n.texStorage2D(e.TEXTURE_2D,Mt,Qt,ne[0].width,ne[0].height);for(let K=0,rt=ne.length;K<rt;K++)Ft=ne[K],b.format!==wi?At!==null?te?B&&n.compressedTexSubImage2D(e.TEXTURE_2D,K,0,0,Ft.width,Ft.height,At,Ft.data):n.compressedTexImage2D(e.TEXTURE_2D,K,Qt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?B&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,Ft.width,Ft.height,At,$t,Ft.data):n.texImage2D(e.TEXTURE_2D,K,Qt,Ft.width,Ft.height,0,At,$t,Ft.data)}else if(b.isDataArrayTexture)if(te){if(Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,Qt,dt.width,dt.height,dt.depth),B)if(b.layerUpdates.size>0){let K=xu(dt.width,dt.height,b.format,b.type);for(let rt of b.layerUpdates){let Tt=dt.data.subarray(rt*K/dt.data.BYTES_PER_ELEMENT,(rt+1)*K/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,At,$t,Tt)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,$t,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Qt,dt.width,dt.height,dt.depth,0,At,$t,dt.data);else if(b.isData3DTexture)te?(Pe&&n.texStorage3D(e.TEXTURE_3D,Mt,Qt,dt.width,dt.height,dt.depth),B&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,$t,dt.data)):n.texImage3D(e.TEXTURE_3D,0,Qt,dt.width,dt.height,dt.depth,0,At,$t,dt.data);else if(b.isFramebufferTexture){if(Pe)if(te)n.texStorage2D(e.TEXTURE_2D,Mt,Qt,dt.width,dt.height);else{let K=dt.width,rt=dt.height;for(let Tt=0;Tt<Mt;Tt++)n.texImage2D(e.TEXTURE_2D,Tt,Qt,K,rt,0,At,$t,null),K>>=1,rt>>=1}}else if(ne.length>0){if(te&&Pe){let K=Et(ne[0]);n.texStorage2D(e.TEXTURE_2D,Mt,Qt,K.width,K.height)}for(let K=0,rt=ne.length;K<rt;K++)Ft=ne[K],te?B&&n.texSubImage2D(e.TEXTURE_2D,K,0,0,At,$t,Ft):n.texImage2D(e.TEXTURE_2D,K,Qt,At,$t,Ft);b.generateMipmaps=!1}else if(te){if(Pe){let K=Et(dt);n.texStorage2D(e.TEXTURE_2D,Mt,Qt,K.width,K.height)}B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,At,$t,dt)}else n.texImage2D(e.TEXTURE_2D,0,Qt,At,$t,dt);m(b)&&d(tt),wt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function mt(P,b,X){if(b.image.length!==6)return;let tt=gt(P,b),at=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+X);let nt=i.get(at);if(at.version!==nt.__version||tt===!0){n.activeTexture(e.TEXTURE0+X);let wt=Re.getPrimaries(Re.workingColorSpace),vt=b.colorSpace===Es?null:Re.getPrimaries(b.colorSpace),Ut=b.colorSpace===Es||wt===vt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let de=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!de&&!dt?At[rt]=x(b.image[rt],!0,s.maxCubemapSize):At[rt]=dt?b.image[rt].image:b.image[rt],At[rt]=Kt(b,At[rt]);let $t=At[0],Qt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),ne=y(b.internalFormat,Qt,Ft,b.colorSpace),te=b.isVideoTexture!==!0,Pe=nt.__version===void 0||tt===!0,B=at.dataReady,Mt=R(b,$t);re(e.TEXTURE_CUBE_MAP,b);let K;if(de){te&&Pe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,ne,$t.width,$t.height);for(let rt=0;rt<6;rt++){K=At[rt].mipmaps;for(let Tt=0;Tt<K.length;Tt++){let Rt=K[Tt];b.format!==wi?Qt!==null?te?B&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,Rt.width,Rt.height,Qt,Rt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,ne,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,0,0,Rt.width,Rt.height,Qt,Ft,Rt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt,ne,Rt.width,Rt.height,0,Qt,Ft,Rt.data)}}}else{if(K=b.mipmaps,te&&Pe){K.length>0&&Mt++;let rt=Et(At[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,ne,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){te?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Qt,Ft,At[rt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,At[rt].width,At[rt].height,0,Qt,Ft,At[rt].data);for(let Tt=0;Tt<K.length;Tt++){let ce=K[Tt].image[rt].image;te?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,ce.width,ce.height,Qt,Ft,ce.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,ne,ce.width,ce.height,0,Qt,Ft,ce.data)}}else{te?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Qt,Ft,At[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,Qt,Ft,At[rt]);for(let Tt=0;Tt<K.length;Tt++){let Rt=K[Tt];te?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,0,0,Qt,Ft,Rt.image[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Tt+1,ne,Qt,Ft,Rt.image[rt])}}}m(b)&&d(e.TEXTURE_CUBE_MAP),nt.__version=at.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ot(P,b,X,tt,at,nt){let wt=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),Ut=y(X.internalFormat,wt,vt,X.colorSpace),de=i.get(b),dt=i.get(X);if(dt.__renderTarget=b,!de.__hasExternalTextures){let At=Math.max(1,b.width>>nt),$t=Math.max(1,b.height>>nt);at===e.TEXTURE_3D||at===e.TEXTURE_2D_ARRAY?n.texImage3D(at,nt,Ut,At,$t,b.depth,0,wt,vt,null):n.texImage2D(at,nt,Ut,At,$t,0,wt,vt,null)}n.bindFramebuffer(e.FRAMEBUFFER,P),It(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,at,dt.__webglTexture,0,ft(b)):(at===e.TEXTURE_2D||at>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,at,dt.__webglTexture,nt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xt(P,b,X){if(e.bindRenderbuffer(e.RENDERBUFFER,P),b.depthBuffer){let tt=b.depthTexture,at=tt&&tt.isDepthTexture?tt.type:null,nt=g(b.stencilBuffer,at),wt=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,vt=ft(b);It(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,vt,nt,b.width,b.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,vt,nt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,nt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,wt,e.RENDERBUFFER,P)}else{let tt=b.textures;for(let at=0;at<tt.length;at++){let nt=tt[at],wt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),Ut=y(nt.internalFormat,wt,vt,nt.colorSpace),de=ft(b);X&&It(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,de,Ut,b.width,b.height):It(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de,Ut,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Ut,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Yt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let at=tt.__webglTexture,nt=ft(b);if(b.depthTexture.format===kr)It(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,at,0,nt):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,at,0);else if(b.depthTexture.format===qr)It(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,at,0,nt):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ee(P){let b=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",at)};tt.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=tt}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Yt(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=e.createRenderbuffer(),xt(b.__webglDepthbuffer[tt],P,!1);else{let at=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[tt];e.bindRenderbuffer(e.RENDERBUFFER,nt),e.framebufferRenderbuffer(e.FRAMEBUFFER,at,e.RENDERBUFFER,nt)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),xt(b.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,at),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,at)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(P,b,X){let tt=i.get(P);b!==void 0&&Ot(tt.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&ee(P)}function ye(P){let b=P.texture,X=i.get(P),tt=i.get(b);P.addEventListener("dispose",A);let at=P.textures,nt=P.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=b.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let Ut=0;Ut<b.mipmaps.length;Ut++)X.__webglFramebuffer[vt][Ut]=e.createFramebuffer()}else X.__webglFramebuffer[vt]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)X.__webglFramebuffer[vt]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(wt)for(let vt=0,Ut=at.length;vt<Ut;vt++){let de=i.get(at[vt]);de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture(),o.memory.textures++)}if(P.samples>0&&It(P)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){let Ut=at[vt];X.__webglColorRenderbuffer[vt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);let de=r.convert(Ut.format,Ut.colorSpace),dt=r.convert(Ut.type),At=y(Ut.internalFormat,de,dt,Ut.colorSpace,P.isXRRenderTarget===!0),$t=ft(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,$t,At,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+vt,e.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),xt(X.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(nt){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),re(e.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ut=0;Ut<b.mipmaps.length;Ut++)Ot(X.__webglFramebuffer[vt][Ut],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ut);else Ot(X.__webglFramebuffer[vt],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(b)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(wt){for(let vt=0,Ut=at.length;vt<Ut;vt++){let de=at[vt],dt=i.get(de);n.bindTexture(e.TEXTURE_2D,dt.__webglTexture),re(e.TEXTURE_2D,de),Ot(X.__webglFramebuffer,P,de,e.COLOR_ATTACHMENT0+vt,e.TEXTURE_2D,0),m(de)&&d(e.TEXTURE_2D)}n.unbindTexture()}else{let vt=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(vt,tt.__webglTexture),re(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ut=0;Ut<b.mipmaps.length;Ut++)Ot(X.__webglFramebuffer[Ut],P,b,e.COLOR_ATTACHMENT0,vt,Ut);else Ot(X.__webglFramebuffer,P,b,e.COLOR_ATTACHMENT0,vt,0);m(b)&&d(vt),n.unbindTexture()}P.depthBuffer&&ee(P)}function ot(P){let b=P.textures;for(let X=0,tt=b.length;X<tt;X++){let at=b[X];if(m(at)){let nt=v(P),wt=i.get(at).__webglTexture;n.bindTexture(nt,wt),d(nt),n.unbindTexture()}}}let pt=[],N=[];function Xt(P){if(P.samples>0){if(It(P)===!1){let b=P.textures,X=P.width,tt=P.height,at=e.COLOR_BUFFER_BIT,nt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=i.get(P),vt=b.length>1;if(vt)for(let Ut=0;Ut<b.length;Ut++)n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ut,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ut,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<b.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=e.STENCIL_BUFFER_BIT)),vt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);let de=i.get(b[Ut]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,de,0)}e.blitFramebuffer(0,0,X,tt,0,0,X,tt,at,e.NEAREST),l===!0&&(pt.length=0,N.length=0,pt.push(e.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pt.push(nt),N.push(nt),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),vt)for(let Ut=0;Ut<b.length;Ut++){n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ut,e.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);let de=i.get(b[Ut]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,wt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ut,e.TEXTURE_2D,de,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function ft(P){return Math.min(s.maxSamples,P.samples)}function It(P){let b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Kt(P,b){let X=P.colorSpace,tt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==eo&&X!==Es&&(Re.getTransfer(X)===Ge?(tt!==wi||at!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=It}function Ix(e,t){function n(i,s=Es){let r,o=Re.getTransfer(s);if(i===ss)return e.UNSIGNED_BYTE;if(i===cf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===hf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return e.BYTE;if(i===Ou)return e.SHORT;if(i===Fo)return e.UNSIGNED_SHORT;if(i===lf)return e.INT;if(i===Qs)return e.UNSIGNED_INT;if(i===ki)return e.FLOAT;if(i===Zo)return e.HALF_FLOAT;if(i===Bu)return e.ALPHA;if(i===ku)return e.RGB;if(i===wi)return e.RGBA;if(i===Hu)return e.LUMINANCE;if(i===zu)return e.LUMINANCE_ALPHA;if(i===kr)return e.DEPTH_COMPONENT;if(i===qr)return e.DEPTH_STENCIL;if(i===ff)return e.RED;if(i===uf)return e.RED_INTEGER;if(i===Vu)return e.RG;if(i===df)return e.RG_INTEGER;if(i===pf)return e.RGBA_INTEGER;if(i===ka||i===Ha||i===za||i===Va)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Zc||i===Yc||i===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kc||i===jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kc||i===jc)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===fh||i===uh||i===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===ph||i===mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gu||i===_h||i===xh||i===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var Uh=class extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ue=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=n.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new ni,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Vi({vertexShader:Dx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new lt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends rs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,x=new Nh,m=n.getContextAttributes(),d=null,v=null,y=[],g=[],R=new st,E=null,A=new Yn;A.viewport=new We;let I=new Yn;I.viewport=new We;let S=[A,I],M=new Uh,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let mt=y[Q];return mt===void 0&&(mt=new Do,y[Q]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Q){let mt=y[Q];return mt===void 0&&(mt=new Do,y[Q]=mt),mt.getGripSpace()},this.getHand=function(Q){let mt=y[Q];return mt===void 0&&(mt=new Do,y[Q]=mt),mt.getHandSpace()};function k(Q){let mt=g.indexOf(Q.inputSource);if(mt===-1)return;let Ot=y[mt];Ot!==void 0&&(Ot.update(Q.inputSource,Q.frame,c||o),Ot.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<y.length;Q++){let mt=g[Q];mt!==null&&(g[Q]=null,y[Q].disconnect(mt))}D=null,F=null,x.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,v=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new os(p.framebufferWidth,p.framebufferHeight,{format:wi,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Ot=null,xt=null;m.depth&&(xt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,mt=m.stencil?qr:kr,Ot=m.stencil?Xr:Qs);let Yt={colorFormat:n.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,n),u=f.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new os(u.textureWidth,u.textureHeight,{format:wi,type:ss,depthTexture:new tl(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Q){for(let mt=0;mt<Q.removed.length;mt++){let Ot=Q.removed[mt],xt=g.indexOf(Ot);xt>=0&&(g[xt]=null,y[xt].disconnect(Ot))}for(let mt=0;mt<Q.added.length;mt++){let Ot=Q.added[mt],xt=g.indexOf(Ot);if(xt===-1){for(let ee=0;ee<y.length;ee++)if(ee>=g.length){g.push(Ot),xt=ee;break}else if(g[ee]===null){g[ee]=Ot,xt=ee;break}if(xt===-1)break}let Yt=y[xt];Yt&&Yt.connect(Ot)}}let G=new L,et=new L;function W(Q,mt,Ot){G.setFromMatrixPosition(mt.matrixWorld),et.setFromMatrixPosition(Ot.matrixWorld);let xt=G.distanceTo(et),Yt=mt.projectionMatrix.elements,ee=Ot.projectionMatrix.elements,Jt=Yt[14]/(Yt[10]-1),ye=Yt[14]/(Yt[10]+1),ot=(Yt[9]+1)/Yt[5],pt=(Yt[9]-1)/Yt[5],N=(Yt[8]-1)/Yt[0],Xt=(ee[8]+1)/ee[0],ft=Jt*N,It=Jt*Xt,yt=xt/(-N+Xt),Kt=yt*-N;if(mt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Kt),Q.translateZ(yt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Yt[10]===-1)Q.projectionMatrix.copy(mt.projectionMatrix),Q.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Et=Jt+yt,P=ye+yt,b=ft-Kt,X=It+(xt-Kt),tt=ot*ye/P*Et,at=pt*ye/P*Et;Q.projectionMatrix.makePerspective(b,X,tt,at,Et,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ht(Q,mt){mt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(mt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let mt=Q.near,Ot=Q.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Ot=x.depthFar)),M.near=I.near=A.near=mt,M.far=I.far=A.far=Ot,(D!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),A.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let xt=Q.parent,Yt=M.cameras;ht(M,xt);for(let ee=0;ee<Yt.length;ee++)ht(Yt[ee],xt);Yt.length===2?W(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),_t(Q,M,xt)};function _t(Q,mt,Ot){Ot===null?Q.matrix.copy(mt.matrixWorld):(Q.matrix.copy(Ot.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(mt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(mt.projectionMatrix),Q.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Bo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Dt=null;function re(Q,mt){if(h=mt.getViewerPose(c||o),_=mt,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let xt=!1;Ot.length!==M.cameras.length&&(M.cameras.length=0,xt=!0);for(let ee=0;ee<Ot.length;ee++){let Jt=Ot[ee],ye=null;if(p!==null)ye=p.getViewport(Jt);else{let pt=f.getViewSubImage(u,Jt);ye=pt.viewport,ee===0&&(t.setRenderTargetTextures(v,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(v))}let ot=S[ee];ot===void 0&&(ot=new Yn,ot.layers.enable(ee),ot.viewport=new We,S[ee]=ot),ot.matrix.fromArray(Jt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Jt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ye.x,ye.y,ye.width,ye.height),ee===0&&(M.matrix.copy(ot.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),xt===!0&&M.cameras.push(ot)}let Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let ee=f.getDepthInformation(Ot[0]);ee&&ee.isValid&&ee.texture&&x.init(t,ee,s.renderState)}}for(let Ot=0;Ot<y.length;Ot++){let xt=g[Ot],Yt=y[Ot];xt!==null&&Yt!==void 0&&Yt.update(xt,mt,c||o)}Dt&&Dt(Q,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),_=null}let gt=new Yu;gt.setAnimationLoop(re),this.setAnimationLoop=function(Q){Dt=Q},this.dispose=function(){}}},$s=new zi,Nx=new Me;function Ox(e,t){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Zu(e)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,g){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,g)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,g=v.envMapRotation;y&&(m.envMap.value=y,$s.copy(g),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler($s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fx(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let g=y.program;i.uniformBlockBinding(v,g)}function c(v,y){let g=s[v.id];g===void 0&&(_(v),g=h(v),s[v.id]=g,v.addEventListener("dispose",m));let R=y.program;i.updateUBOMapping(v,R);let E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){let y=f();v.__bindingPointIndex=y;let g=e.createBuffer(),R=v.__size,E=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,R,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,g),g}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],g=v.uniforms,R=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let E=0,A=g.length;E<A;E++){let I=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,M=I.length;S<M;S++){let D=I[S];if(p(D,E,S,R)===!0){let F=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],V=0;for(let $=0;$<k.length;$++){let G=k[$],et=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,F+V,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,V),V+=et.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(v,y,g,R){let E=v.value,A=y+"_"+g;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{let I=R[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return R[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function _(v){let y=v.uniforms,g=0,R=16;for(let A=0,I=y.length;A<I;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,D=S.length;M<D;M++){let F=S[M],k=Array.isArray(F.value)?F.value:[F.value];for(let V=0,$=k.length;V<$;V++){let G=k[V],et=x(G),W=g%R,ht=W%et.boundary,_t=W+ht;g+=ht,_t!==0&&R-_t<et.storage&&(g+=R-_t),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=g,g+=et.storage}}}let E=g%R;return E>0&&(g+=R-E),v.__size=g,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)e.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var el=class{constructor(t={}){let{canvas:n=zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=As,this.toneMappingExposure=1;let g=this,R=!1,E=0,A=0,I=null,S=-1,M=null,D=new We,F=new We,k=null,V=new Vt(0),$=0,G=n.width,et=n.height,W=1,ht=null,_t=null,Dt=new We(0,0,G,et),re=new We(0,0,G,et),gt=!1,Q=new Ho,mt=!1,Ot=!1,xt=new Me,Yt=new Me,ee=new L,Jt=new We,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function pt(){return I===null?W:1}let N=i;function Xt(T,H){return n.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",Rt,!1),N===null){let H="webgl2";if(N=Xt(H,T),N===null)throw Xt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ft,It,yt,Kt,Et,P,b,X,tt,at,nt,wt,vt,Ut,de,dt,At,$t,Qt,Ft,ne,te,Pe,B;function Mt(){ft=new Q2(N),ft.init(),te=new Ix(N,ft),It=new $2(N,ft,t,te),yt=new Rx(N,ft),It.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),Kt=new n_(N),Et=new mx,P=new Px(N,ft,yt,Et,It,te,Kt),b=new Y2(g),X=new j2(g),tt=new cm(N),Pe=new X2(N,tt),at=new t_(N,tt,Kt,Pe),nt=new s_(N,at,tt,Kt),Qt=new i_(N,It,P),dt=new Z2(Et),wt=new px(g,b,X,ft,It,Pe,dt),vt=new Ox(g,Et),Ut=new xx,de=new Sx(ft),$t=new W2(g,b,X,yt,nt,p,l),At=new wx(g,nt,It),B=new Fx(N,Kt,It,yt),Ft=new q2(N,ft,Kt),ne=new e_(N,ft,Kt),Kt.programs=wt.programs,g.capabilities=It,g.extensions=ft,g.properties=Et,g.renderLists=Ut,g.shadowMap=At,g.state=yt,g.info=Kt}Mt();let K=new Oh(g,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(G,et,!1))},this.getSize=function(T){return T.set(G,et)},this.setSize=function(T,H,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,et=H,n.width=Math.floor(T*W),n.height=Math.floor(H*W),Z===!0&&(n.style.width=T+"px",n.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(G*W,et*W).floor()},this.setDrawingBufferSize=function(T,H,Z){G=T,et=H,W=Z,n.width=Math.floor(T*Z),n.height=Math.floor(H*Z),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Dt)},this.setViewport=function(T,H,Z,Y){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,H,Z,Y),yt.viewport(D.copy(Dt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,H,Z,Y){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,H,Z,Y),yt.scissor(F.copy(re).multiplyScalar(W).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(T){yt.setScissorTest(gt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(T=!0,H=!0,Z=!0){let Y=0;if(T){let z=!1;if(I!==null){let ct=I.texture.format;z=ct===pf||ct===df||ct===uf}if(z){let ct=I.texture.type,bt=ct===ss||ct===Qs||ct===Fo||ct===Xr||ct===cf||ct===hf,zt=$t.getClearColor(),Gt=$t.getClearAlpha(),ie=zt.r,se=zt.g,Wt=zt.b;bt?(_[0]=ie,_[1]=se,_[2]=Wt,_[3]=Gt,N.clearBufferuiv(N.COLOR,0,_)):(x[0]=ie,x[1]=se,x[2]=Wt,x[3]=Gt,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}H&&(Y|=N.DEPTH_BUFFER_BIT),Z&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",Rt,!1),Ut.dispose(),de.dispose(),Et.dispose(),b.dispose(),X.dispose(),nt.dispose(),Pe.dispose(),B.dispose(),wt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ms),K.removeEventListener("sessionend",Bs),Ui.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=Kt.autoReset,H=At.enabled,Z=At.autoUpdate,Y=At.needsUpdate,z=At.type;Mt(),Kt.autoReset=T,At.enabled=H,At.autoUpdate=Z,At.needsUpdate=Y,At.type=z}function Rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let H=T.target;H.removeEventListener("dispose",ce),rn(H)}function rn(T){Ln(T),Et.remove(T)}function Ln(T){let H=Et.get(T).programs;H!==void 0&&(H.forEach(function(Z){wt.releaseProgram(Z)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Z,Y,z,ct){H===null&&(H=ye);let bt=z.isMesh&&z.matrixWorld.determinant()<0,zt=Qo(T,H,Z,Y,z);yt.setMaterial(Y,bt);let Gt=Z.index,ie=1;if(Y.wireframe===!0){if(Gt=at.getWireframeAttribute(Z),Gt===void 0)return;ie=2}let se=Z.drawRange,Wt=Z.attributes.position,he=se.start*ie,me=(se.start+se.count)*ie;ct!==null&&(he=Math.max(he,ct.start*ie),me=Math.min(me,(ct.start+ct.count)*ie)),Gt!==null?(he=Math.max(he,0),me=Math.min(me,Gt.count)):Wt!=null&&(he=Math.max(he,0),me=Math.min(me,Wt.count));let Ue=me-he;if(Ue<0||Ue===1/0)return;Pe.setup(z,Y,zt,Z,Gt);let Wn,be=Ft;if(Gt!==null&&(Wn=tt.get(Gt),be=ne,be.setIndex(Wn)),z.isMesh)Y.wireframe===!0?(yt.setLineWidth(Y.wireframeLinewidth*pt()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(z.isLine){let qt=Y.linewidth;qt===void 0&&(qt=1),yt.setLineWidth(qt*pt()),z.isLineSegments?be.setMode(N.LINES):z.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else z.isPoints?be.setMode(N.POINTS):z.isSprite&&be.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)be.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))be.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let qt=z._multiDrawStarts,ai=z._multiDrawCounts,Ie=z._multiDrawCount,li=Gt?tt.get(Gt).bytesPerElement:1,Mi=Et.get(Y).currentProgram.getUniforms();for(let Xn=0;Xn<Ie;Xn++)Mi.setValue(N,"_gl_DrawID",Xn),be.render(qt[Xn]/li,ai[Xn])}else if(z.isInstancedMesh)be.renderInstances(he,Ue,z.count);else if(Z.isInstancedBufferGeometry){let qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ai=Math.min(Z.instanceCount,qt);be.renderInstances(he,Ue,ai)}else be.render(he,Ue)};function De(T,H,Z){T.transparent===!0&&T.side===ve&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,mr(T,H,Z),T.side=Cs,T.needsUpdate=!0,mr(T,H,Z),T.side=ve):mr(T,H,Z)}this.compile=function(T,H,Z=null){Z===null&&(Z=T),d=de.get(Z),d.init(H),y.push(d),Z.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==Z&&T.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let zt=ct[bt];De(zt,Z,z),Y.add(zt)}else De(ct,Z,z),Y.add(ct)}),y.pop(),d=null,Y},this.compileAsync=function(T,H,Z=null){let Y=this.compile(T,H,Z);return new Promise(z=>{function ct(){if(Y.forEach(function(bt){Et.get(bt).currentProgram.isReady()&&Y.delete(bt)}),Y.size===0){z(T);return}setTimeout(ct,10)}ft.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ri=null;function yi(T){ri&&ri(T)}function ms(){Ui.stop()}function Bs(){Ui.start()}let Ui=new Yu;Ui.setAnimationLoop(yi),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(T){ri=T,K.setAnimationLoop(T),T===null?Ui.stop():Ui.start()},K.addEventListener("sessionstart",ms),K.addEventListener("sessionend",Bs),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),T.isScene===!0&&T.onBeforeRender(g,T,H,I),d=de.get(T,y.length),d.init(H),y.push(d),Yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(Yt),Ot=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,Ot),m=Ut.get(T,v.length),m.init(),v.push(m),K.enabled===!0&&K.isPresenting===!0){let ct=g.xr.getDepthSensingMesh();ct!==null&&dr(ct,H,-1/0,g.sortObjects)}dr(T,H,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(ht,_t),ot=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ot&&$t.addToRenderList(m,T),this.info.render.frame++,mt===!0&&dt.beginShadows();let Z=d.state.shadowsArray;At.render(Z,T,H),mt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ct=H.cameras;if(z.length>0)for(let bt=0,zt=ct.length;bt<zt;bt++){let Gt=ct[bt];pr(Y,z,T,Gt)}ot&&$t.render(T);for(let bt=0,zt=ct.length;bt<zt;bt++){let Gt=ct[bt];po(m,T,Gt,Gt.viewport)}}else z.length>0&&pr(Y,z,T,H),ot&&$t.render(T),po(m,T,H);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(g,T,H),Pe.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],mt===!0&&dt.setGlobalState(g.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function dr(T,H,Z,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){Y&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Yt);let bt=nt.update(T),zt=T.material;zt.visible&&m.push(T,bt,zt,Z,Jt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let bt=nt.update(T),zt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Jt.copy(bt.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(Yt)),Array.isArray(zt)){let Gt=bt.groups;for(let ie=0,se=Gt.length;ie<se;ie++){let Wt=Gt[ie],he=zt[Wt.materialIndex];he&&he.visible&&m.push(T,bt,he,Z,Jt.z,Wt)}}else zt.visible&&m.push(T,bt,zt,Z,Jt.z,null)}}let ct=T.children;for(let bt=0,zt=ct.length;bt<zt;bt++)dr(ct[bt],H,Z,Y)}function po(T,H,Z,Y){let z=T.opaque,ct=T.transmissive,bt=T.transparent;d.setupLightsView(Z),mt===!0&&dt.setGlobalState(g.clippingPlanes,Z),Y&&yt.viewport(D.copy(Y)),z.length>0&&oi(z,H,Z),ct.length>0&&oi(ct,H,Z),bt.length>0&&oi(bt,H,Z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function pr(T,H,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new os(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Zo:ss,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let ct=d.state.transmissionRenderTarget[Y.id],bt=Y.viewport||D;ct.setSize(bt.z,bt.w);let zt=g.getRenderTarget();g.setRenderTarget(ct),g.getClearColor(V),$=g.getClearAlpha(),$<1&&g.setClearColor(16777215,.5),g.clear(),ot&&$t.render(Z);let Gt=g.toneMapping;g.toneMapping=As;let ie=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),mt===!0&&dt.setGlobalState(g.clippingPlanes,Y),oi(T,Z,Y),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),ft.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Wt=0,he=H.length;Wt<he;Wt++){let me=H[Wt],Ue=me.object,Wn=me.geometry,be=me.material,qt=me.group;if(be.side===ve&&Ue.layers.test(Y.layers)){let ai=be.side;be.side=Mn,be.needsUpdate=!0,mo(Ue,Z,Y,Wn,be,qt),be.side=ai,be.needsUpdate=!0,se=!0}}se===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}g.setRenderTarget(zt),g.setClearColor(V,$),ie!==void 0&&(Y.viewport=ie),g.toneMapping=Gt}function oi(T,H,Z){let Y=H.isScene===!0?H.overrideMaterial:null;for(let z=0,ct=T.length;z<ct;z++){let bt=T[z],zt=bt.object,Gt=bt.geometry,ie=Y===null?bt.material:Y,se=bt.group;zt.layers.test(Z.layers)&&mo(zt,H,Z,Gt,ie,se)}}function mo(T,H,Z,Y,z,ct){T.onBeforeRender(g,H,Z,Y,z,ct),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(g,H,Z,Y,T,ct),z.transparent===!0&&z.side===ve&&z.forceSinglePass===!1?(z.side=Mn,z.needsUpdate=!0,g.renderBufferDirect(Z,H,Y,z,T,ct),z.side=Cs,z.needsUpdate=!0,g.renderBufferDirect(Z,H,Y,z,T,ct),z.side=ve):g.renderBufferDirect(Z,H,Y,z,T,ct),T.onAfterRender(g,H,Z,Y,z,ct)}function mr(T,H,Z){H.isScene!==!0&&(H=ye);let Y=Et.get(T),z=d.state.lights,ct=d.state.shadowsArray,bt=z.state.version,zt=wt.getParameters(T,z.state,ct,H,Z),Gt=wt.getProgramCacheKey(zt),ie=Y.programs;Y.environment=T.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(T.isMeshStandardMaterial?X:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ie===void 0&&(T.addEventListener("dispose",ce),ie=new Map,Y.programs=ie);let se=ie.get(Gt);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===bt)return vi(T,zt),se}else zt.uniforms=wt.getUniforms(T),T.onBeforeCompile(zt,g),se=wt.acquireProgram(zt,Gt),ie.set(Gt,se),Y.uniforms=zt.uniforms;let Wt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=dt.uniform),vi(T,zt),Y.needsLights=Xl(T),Y.lightsStateVersion=bt,Y.needsLights&&(Wt.ambientLightColor.value=z.state.ambient,Wt.lightProbe.value=z.state.probe,Wt.directionalLights.value=z.state.directional,Wt.directionalLightShadows.value=z.state.directionalShadow,Wt.spotLights.value=z.state.spot,Wt.spotLightShadows.value=z.state.spotShadow,Wt.rectAreaLights.value=z.state.rectArea,Wt.ltc_1.value=z.state.rectAreaLTC1,Wt.ltc_2.value=z.state.rectAreaLTC2,Wt.pointLights.value=z.state.point,Wt.pointLightShadows.value=z.state.pointShadow,Wt.hemisphereLights.value=z.state.hemi,Wt.directionalShadowMap.value=z.state.directionalShadowMap,Wt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Wt.spotShadowMap.value=z.state.spotShadowMap,Wt.spotLightMatrix.value=z.state.spotLightMatrix,Wt.spotLightMap.value=z.state.spotLightMap,Wt.pointShadowMap.value=z.state.pointShadowMap,Wt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=se,Y.uniformsList=null,se}function jo(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=zr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function vi(T,H){let Z=Et.get(T);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Qo(T,H,Z,Y,z){H.isScene!==!0&&(H=ye),P.resetTextureUnits();let ct=H.fog,bt=Y.isMeshStandardMaterial?H.environment:null,zt=I===null?g.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:eo,Gt=(Y.isMeshStandardMaterial?X:b).get(Y.envMap||bt),ie=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,se=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Wt=!!Z.morphAttributes.position,he=!!Z.morphAttributes.normal,me=!!Z.morphAttributes.color,Ue=As;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ue=g.toneMapping);let Wn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=Wn!==void 0?Wn.length:0,qt=Et.get(Y),ai=d.state.lights;if(mt===!0&&(Ot===!0||T!==M)){let ei=T===M&&Y.id===S;dt.setState(Y,T,ei)}let Ie=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==ai.state.version||qt.outputColorSpace!==zt||z.isBatchedMesh&&qt.batching===!1||!z.isBatchedMesh&&qt.batching===!0||z.isBatchedMesh&&qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&qt.instancing===!1||!z.isInstancedMesh&&qt.instancing===!0||z.isSkinnedMesh&&qt.skinning===!1||!z.isSkinnedMesh&&qt.skinning===!0||z.isInstancedMesh&&qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&qt.instancingMorph===!1&&z.morphTexture!==null||qt.envMap!==Gt||Y.fog===!0&&qt.fog!==ct||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==dt.numPlanes||qt.numIntersection!==dt.numIntersection)||qt.vertexAlphas!==ie||qt.vertexTangents!==se||qt.morphTargets!==Wt||qt.morphNormals!==he||qt.morphColors!==me||qt.toneMapping!==Ue||qt.morphTargetsCount!==be)&&(Ie=!0):(Ie=!0,qt.__version=Y.version);let li=qt.currentProgram;Ie===!0&&(li=mr(Y,H,z));let Mi=!1,Xn=!1,ks=!1,Ze=li.getUniforms(),qn=qt.uniforms;if(yt.useProgram(li.program)&&(Mi=!0,Xn=!0,ks=!0),Y.id!==S&&(S=Y.id,Xn=!0),Mi||M!==T){yt.buffers.depth.getReversed()?(xt.copy(T.projectionMatrix),Gp(xt),Wp(xt),Ze.setValue(N,"projectionMatrix",xt)):Ze.setValue(N,"projectionMatrix",T.projectionMatrix),Ze.setValue(N,"viewMatrix",T.matrixWorldInverse);let Ni=Ze.map.cameraPosition;Ni!==void 0&&Ni.setValue(N,ee.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&Ze.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ze.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Xn=!0,ks=!0)}if(z.isSkinnedMesh){Ze.setOptional(N,z,"bindMatrix"),Ze.setOptional(N,z,"bindMatrixInverse");let ei=z.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),Ze.setValue(N,"boneTexture",ei.boneTexture,P))}z.isBatchedMesh&&(Ze.setOptional(N,z,"batchingTexture"),Ze.setValue(N,"batchingTexture",z._matricesTexture,P),Ze.setOptional(N,z,"batchingIdTexture"),Ze.setValue(N,"batchingIdTexture",z._indirectTexture,P),Ze.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Ze.setValue(N,"batchingColorTexture",z._colorsTexture,P));let Hs=Z.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&Qt.update(z,Z,li),(Xn||qt.receiveShadow!==z.receiveShadow)&&(qt.receiveShadow=z.receiveShadow,Ze.setValue(N,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(qn.envMap.value=Gt,qn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(qn.envMapIntensity.value=H.environmentIntensity),Xn&&(Ze.setValue(N,"toneMappingExposure",g.toneMappingExposure),qt.needsLights&&_o(qn,ks),ct&&Y.fog===!0&&vt.refreshFogUniforms(qn,ct),vt.refreshMaterialUniforms(qn,Y,W,et,d.state.transmissionRenderTarget[T.id]),zr.upload(N,jo(qt),qn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zr.upload(N,jo(qt),qn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ze.setValue(N,"center",z.center),Ze.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ze.setValue(N,"normalMatrix",z.normalMatrix),Ze.setValue(N,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ei=Y.uniformsGroups;for(let Ni=0,Oi=ei.length;Ni<Oi;Ni++){let ta=ei[Ni];B.update(ta,li),B.bind(ta,li)}}return li}function _o(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Xl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,Z){Et.get(T.texture).__webglTexture=H,Et.get(T.depthTexture).__webglTexture=Z;let Y=Et.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=Z===void 0,Y.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){let Z=Et.get(T);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Z=0){I=T,E=H,A=Z;let Y=!0,z=null,ct=!1,bt=!1;if(T){let Gt=Et.get(T);if(Gt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(Gt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Gt.__hasExternalTextures)P.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(Gt.__boundDepthTexture!==Wt){if(Wt!==null&&Et.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let ie=T.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(bt=!0);let se=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[H])?z=se[H][Z]:z=se[H],ct=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?z=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?z=se[Z]:z=se,D.copy(T.viewport),F.copy(T.scissor),k=T.scissorTest}else D.copy(Dt).multiplyScalar(W).floor(),F.copy(re).multiplyScalar(W).floor(),k=gt;if(yt.bindFramebuffer(N.FRAMEBUFFER,z)&&Y&&yt.drawBuffers(T,z),yt.viewport(D),yt.scissor(F),yt.setScissorTest(k),ct){let Gt=Et.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,Z)}else if(bt){let Gt=Et.get(T.texture),ie=H||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,Z||0,ie)}S=-1},this.readRenderTargetPixels=function(T,H,Z,Y,z,ct,bt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(zt=zt[bt]),zt){yt.bindFramebuffer(N.FRAMEBUFFER,zt);try{let Gt=T.texture,ie=Gt.format,se=Gt.type;if(!It.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&Z>=0&&Z<=T.height-z&&N.readPixels(H,Z,Y,z,te.convert(ie),te.convert(se),ct)}finally{let Gt=I!==null?Et.get(I).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Z,Y,z,ct,bt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&bt!==void 0&&(zt=zt[bt]),zt){let Gt=T.texture,ie=Gt.format,se=Gt.type;if(!It.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Y&&Z>=0&&Z<=T.height-z){yt.bindFramebuffer(N.FRAMEBUFFER,zt);let Wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),N.readPixels(H,Z,Y,z,te.convert(ie),te.convert(se),0);let he=I!==null?Et.get(I).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,he);let me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vp(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(Wt),N.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,Z=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-Z),z=Math.floor(T.image.width*Y),ct=Math.floor(T.image.height*Y),bt=H!==null?H.x:0,zt=H!==null?H.y:0;P.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,bt,zt,z,ct),yt.unbindTexture()},this.copyTextureToTexture=function(T,H,Z=null,Y=null,z=0){T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],H=arguments[2],z=arguments[3]||0,Z=null);let ct,bt,zt,Gt,ie,se,Wt,he,me,Ue=T.isCompressedTexture?T.mipmaps[z]:T.image;Z!==null?(ct=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,zt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,ie=Z.min.y,se=Z.isBox3?Z.min.z:0):(ct=Ue.width,bt=Ue.height,zt=Ue.depth||1,Gt=0,ie=0,se=0),Y!==null?(Wt=Y.x,he=Y.y,me=Y.z):(Wt=0,he=0,me=0);let Wn=te.convert(H.format),be=te.convert(H.type),qt;H.isData3DTexture?(P.setTexture3D(H,0),qt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),qt=N.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),qt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let ai=N.getParameter(N.UNPACK_ROW_LENGTH),Ie=N.getParameter(N.UNPACK_IMAGE_HEIGHT),li=N.getParameter(N.UNPACK_SKIP_PIXELS),Mi=N.getParameter(N.UNPACK_SKIP_ROWS),Xn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ue.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ue.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let ks=T.isDataArrayTexture||T.isData3DTexture,Ze=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let qn=Et.get(T),Hs=Et.get(H),ei=Et.get(qn.__renderTarget),Ni=Et.get(Hs.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,ei.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Oi=0;Oi<zt;Oi++)ks&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,z,se+Oi),T.isDepthTexture?(Ze&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(H).__webglTexture,z,me+Oi),N.blitFramebuffer(Gt,ie,ct,bt,Wt,he,ct,bt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ze?N.copyTexSubImage3D(qt,z,Wt,he,me+Oi,Gt,ie,ct,bt):N.copyTexSubImage2D(qt,z,Wt,he,me+Oi,Gt,ie,ct,bt);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ze?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(qt,z,Wt,he,me,ct,bt,zt,Wn,be,Ue.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(qt,z,Wt,he,me,ct,bt,zt,Wn,Ue.data):N.texSubImage3D(qt,z,Wt,he,me,ct,bt,zt,Wn,be,Ue):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,Wt,he,ct,bt,Wn,be,Ue.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,Wt,he,Ue.width,Ue.height,Wn,Ue.data):N.texSubImage2D(N.TEXTURE_2D,z,Wt,he,ct,bt,Wn,be,Ue);N.pixelStorei(N.UNPACK_ROW_LENGTH,ai),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie),N.pixelStorei(N.UNPACK_SKIP_PIXELS,li),N.pixelStorei(N.UNPACK_SKIP_ROWS,Mi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xn),z===0&&H.generateMipmaps&&N.generateMipmap(qt),yt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,Z=null,Y=null,z=0){return T.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],H=arguments[3],z=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,Z,Y,z)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,yt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),n.unpackColorSpace=Re._getUnpackColorSpace()}};var nl=class e{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=n,this.far=i}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Fh=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kn=new L,il=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.applyMatrix4(t),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.applyNormalMatrix(t),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.transformDirection(t),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=He(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ti(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ti(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ti(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ti(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=He(n,this.array),i=He(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=He(n,this.array),i=He(i,this.array),s=He(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=He(n,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new cn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gi=class extends ls{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,So=new L,Lr=new L,Dr=new L,Ur=new st,Eo=new st,td=new Me,Ca=new L,To=new L,Pa=new L,gu=new st,Cc=new st,yu=new st,cs=class extends Je{constructor(t=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Ke;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fh(n,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new il(i,3,0,!1)),Ir.setAttribute("uv",new il(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new st(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ia(Ca.set(-.5,-.5,0),Dr,o,Lr,s,r),Ia(To.set(.5,-.5,0),Dr,o,Lr,s,r),Ia(Pa.set(.5,.5,0),Dr,o,Lr,s,r),gu.set(0,0),Cc.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(Ca,To,Pa,!1,So);if(a===null&&(Ia(To.set(-.5,.5,0),Dr,o,Lr,s,r),Cc.set(0,1),a=t.ray.intersectTriangle(Ca,Pa,To,!1,So),a===null))return;let l=t.ray.origin.distanceTo(So);l<t.near||l>t.far||n.push({distance:l,point:So.clone(),uv:Ts.getInterpolation(So,Ca,To,Pa,gu,Cc,yu,new st),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ia(e,t,n,i,s,r){Ur.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*Ur.x-s*Ur.y,Eo.y=s*Ur.x+r*Ur.y):Eo.copy(Ur),e.copy(t),e.x+=Eo.x,e.y+=Eo.y,e.applyMatrix4(td)}var Bh=class extends ni{constructor(t=null,n=1,i=1,s,r,o,a,l,c=ui,h=ui,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sl=class extends cn{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Me,vu=new Me,La=[],Mu=new as,Bx=new Me,wo=new lt,Ao=new Is,Sn=class extends lt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nr),Mu.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nr),Ao.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ao)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),vu.multiplyMatrices(i,Nr),wo.matrixWorld=vu,wo.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,n.push(l)}La.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bh(new Float32Array(s*this.count),s,this.count,ff,ki));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Jr=class extends ls{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bu=new Me,kh=new tr,Da=new Is,Ua=new L,zo=class extends Je{constructor(t=new Ke,n=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;bu.copy(s).invert(),kh.copy(t.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=u,x=p;_<x;_++){let m=c.getX(_);Ua.fromBufferAttribute(f,m),Su(Ua,m,l,s,t,n,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,x=p;_<x;_++)Ua.fromBufferAttribute(f,_),Su(Ua,_,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Su(e,t,n,i,s,r,o){let a=kh.distanceSqToPoint(e);if(a<n){let l=new L;kh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bn=class extends ni{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new st:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new L,s=[],r=[],o=[],a=new L,l=new Me;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Fn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(Fn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vo=class extends gi{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,n=new st){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hh=class extends Vo{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Na=new L,Pc=new xf,Ic=new xf,Lc=new xf,er=class extends gi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new L){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),c=Na);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),Pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,x,m),Ic.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,x,m),Lc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ic.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Lc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function kx(e,t){let n=1-e;return n*n*t}function Hx(e,t){return 2*(1-e)*e*t}function zx(e,t){return e*e*t}function Uo(e,t,n,i){return kx(e,t)+Hx(e,n)+zx(e,i)}function Vx(e,t){let n=1-e;return n*n*n*t}function Gx(e,t){let n=1-e;return 3*n*n*e*t}function Wx(e,t){return 3*(1-e)*e*e*t}function Xx(e,t){return e*e*e*t}function No(e,t,n,i,s){return Vx(e,t)+Gx(e,n)+Wx(e,i)+Xx(e,s)}var rl=class extends gi{constructor(t=new st,n=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new st){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zh=class extends gi{constructor(t=new L,n=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new L){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends gi{constructor(t=new st,n=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new st){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new st){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vh=class extends gi{constructor(t=new L,n=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new L){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new L){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends gi{constructor(t=new st,n=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new st){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends gi{constructor(t=new L,n=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new L){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y),Uo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new st){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Eu(a,l.x,c.x,h.x,f.x),Eu(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new st().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:Hh,CatmullRomCurve3:er,CubicBezierCurve:rl,CubicBezierCurve3:zh,EllipseCurve:Vo,LineCurve:ol,LineCurve3:Vh,QuadraticBezierCurve:al,QuadraticBezierCurve3:ll,SplineCurve:cl}),Gh=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new hl[s.type]().fromJSON(s))}return this}},Wi=class extends Gh{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new ol(this.currentPoint.clone(),new st(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new al(this.currentPoint.clone(),new st(t,n),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let a=new rl(this.currentPoint.clone(),new st(t,n),new st(i,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new cl(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,n+l,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,n+h,i,s,r,o,a,l),this}absellipse(t,n,i,s,r,o,a,l){let c=new Vo(t,n,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Kr=class e extends Ke{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],o=[],a=[],l=[],c=new L,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=n;f++,u+=3){let p=i+f/n*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=n;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class e extends Ke{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,x=[],m=i/2,d=0;v(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(p,2));function v(){let g=new L,R=new L,E=0,A=(n-t)/i;for(let I=0;I<=r;I++){let S=[],M=I/r,D=M*(n-t)+t;for(let F=0;F<=s;F++){let k=F/s,V=k*l+a,$=Math.sin(V),G=Math.cos(V);R.x=D*$,R.y=-M*i+m,R.z=D*G,f.push(R.x,R.y,R.z),g.set($,A,G).normalize(),u.push(g.x,g.y,g.z),p.push(k,1-M),S.push(_++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],D=x[S+1][I],F=x[S+1][I+1],k=x[S][I+1];(t>0||S!==0)&&(h.push(M,D,k),E+=3),(n>0||S!==r-1)&&(h.push(D,F,k),E+=3)}c.addGroup(d,E,0),d+=E}function y(g){let R=_,E=new st,A=new L,I=0,S=g===!0?t:n,M=g===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),_++;let D=_;for(let F=0;F<=s;F++){let V=F/s*l+a,$=Math.cos(V),G=Math.sin(V);A.x=S*G,A.y=m*M,A.z=S*$,f.push(A.x,A.y,A.z),u.push(0,M,0),E.x=$*.5+.5,E.y=G*.5*M+.5,p.push(E.x,E.y),_++}for(let F=0;F<s;F++){let k=R+F,V=D+F;g===!0?h.push(V,V+1,k):h.push(V+1,V,k),I+=3}c.addGroup(d,I,g===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class e extends mn{constructor(t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wh=class e extends Ke{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new L,g=new L,R=new L;for(let E=0;E<n.length;E+=3)p(n[E+0],y),p(n[E+1],g),p(n[E+2],R),l(y,g,R,v)}function l(v,y,g,R){let E=R+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let S=v.clone().lerp(g,I/E),M=y.clone().lerp(g,I/E),D=E-I;for(let F=0;F<=D;F++)F===0&&I===E?A[I][F]=S:A[I][F]=S.clone().lerp(M,F/D)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){let M=Math.floor(S/2);S%2===0?(u(A[I][M+1]),u(A[I+1][M]),u(A[I][M])):(u(A[I][M+1]),u(A[I+1][M+1]),u(A[I+1][M]))}}function c(v){let y=new L;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(v),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let g=m(v)/2/Math.PI+.5,R=d(v)/Math.PI+.5;o.push(g,1-R)}_(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],g=o[v+2],R=o[v+4],E=Math.max(y,g,R),A=Math.min(y,g,R);E>.9&&A<.1&&(y<.2&&(o[v+0]+=1),g<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let g=v*3;y.x=t[g+0],y.y=t[g+1],y.z=t[g+2]}function _(){let v=new L,y=new L,g=new L,R=new L,E=new st,A=new st,I=new st;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),R.copy(v).add(y).add(g).divideScalar(3);let D=m(R);x(E,M+0,v,D),x(A,M+2,y,D),x(I,M+4,g,D)}}function x(v,y,g,R){R<0&&v.x===1&&(o[y]=v.x-1),g.x===0&&g.z===0&&(o[y]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var En=class extends Wi{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Wi().fromJSON(s))}return this}},qx={triangulate:function(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=ed(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,p;if(i&&(r=Kx(e,t,r,n)),e.length>80*n){a=c=e[0],l=h=e[1];for(let _=n;_<s;_+=n)f=e[_],u=e[_+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Go(r,o,n,a,l,p,0),o}};function ed(e,t,n,i,s){let r,o;if(s===lg(e,t,n,i)>0)for(r=t;r<n;r+=i)o=Tu(r,e[r],e[r+1],o);else for(r=n-i;r>=t;r-=i)o=Tu(r,e[r],e[r+1],o);return o&&Sl(o,o.next)&&(Xo(o),o=o.next),o}function nr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Sl(n,n.next)||ln(n.prev,n,n.next)===0)){if(Xo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Go(e,t,n,i,s,r,o){if(!e)return;!o&&r&&ng(e,i,s,r);let a=e,l,c;for(;e.prev!==e.next;){if(l=e.prev,c=e.next,r?Zx(e,i,s,r):$x(e)){t.push(l.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),Xo(e),e=c.next,a=c.next;continue}if(e=c,e===a){o?o===1?(e=Yx(nr(e),t,n),Go(e,t,n,i,s,r,2)):o===2&&Jx(e,t,n,i,s,r):Go(nr(e),t,n,i,s,r,1);break}}}function $x(e){let t=e.prev,n=e,i=e.next;if(ln(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=p&&Fr(s,a,r,l,o,c,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Zx(e,t,n,i){let s=e.prev,r=e,o=e.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,_=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=Xh(p,_,t,n,i),v=Xh(x,m,t,n,i),y=e.prevZ,g=e.nextZ;for(;y&&y.z>=d&&g&&g.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==o&&Fr(a,h,l,f,c,u,y.x,y.y)&&ln(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=p&&g.x<=x&&g.y>=_&&g.y<=m&&g!==s&&g!==o&&Fr(a,h,l,f,c,u,g.x,g.y)&&ln(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==o&&Fr(a,h,l,f,c,u,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=v;){if(g.x>=p&&g.x<=x&&g.y>=_&&g.y<=m&&g!==s&&g!==o&&Fr(a,h,l,f,c,u,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Yx(e,t,n){let i=e;do{let s=i.prev,r=i.next.next;!Sl(s,r)&&nd(s,i,i.next,r)&&Wo(s,r)&&Wo(r,s)&&(t.push(s.i/n|0),t.push(i.i/n|0),t.push(r.i/n|0),Xo(i),Xo(i.next),i=e=r),i=i.next}while(i!==e);return nr(i)}function Jx(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rg(o,a)){let l=id(o,a);o=nr(o,o.next),l=nr(l,l.next),Go(o,t,n,i,s,r,0),Go(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function Kx(e,t,n,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=ed(e,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(sg(c));for(s.sort(jx),r=0;r<s.length;r++)n=Qx(s[r],n);return n}function jx(e,t){return e.x-t.x}function Qx(e,t){let n=tg(e,t);if(!n)return t;let i=id(n,e);return nr(i,i.next),nr(n,n.next)}function tg(e,t){let n=t,i=-1/0,s,r=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let u=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=r&&u>i&&(i=u,s=n.x<n.next.x?n:n.next,u===r))return s}n=n.next}while(n!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;n=s;do r>=n.x&&n.x>=l&&r!==n.x&&Fr(o<c?r:i,o,l,c,o<c?i:r,o,n.x,n.y)&&(f=Math.abs(o-n.y)/(r-n.x),Wo(n,e)&&(f<h||f===h&&(n.x>s.x||n.x===s.x&&eg(s,n)))&&(s=n,h=f)),n=n.next;while(n!==a);return s}function eg(e,t){return ln(e.prev,e,t.prev)<0&&ln(t.next,e,e.next)<0}function ng(e,t,n,i){let s=e;do s.z===0&&(s.z=Xh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(e){let t,n,i,s,r,o,a,l,c=1;do{for(n=e,e=null,r=null,o=0;n;){for(o++,i=n,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;n=i}r.nextZ=null,c*=2}while(o>1);return e}function Xh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function sg(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Fr(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function rg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!og(e,t)&&(Wo(e,t)&&Wo(t,e)&&ag(e,t)&&(ln(e.prev,e,t.prev)||ln(e,t.prev,t))||Sl(e,t)&&ln(e.prev,e,e.next)>0&&ln(t.prev,t,t.next)>0)}function ln(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sl(e,t){return e.x===t.x&&e.y===t.y}function nd(e,t,n,i){let s=Fa(ln(e,t,n)),r=Fa(ln(e,t,i)),o=Fa(ln(n,i,e)),a=Fa(ln(n,i,t));return!!(s!==r&&o!==a||s===0&&Oa(e,n,t)||r===0&&Oa(e,i,t)||o===0&&Oa(n,e,i)||a===0&&Oa(n,t,i))}function Oa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Fa(e){return e>0?1:e<0?-1:0}function og(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&nd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wo(e,t){return ln(e.prev,e,e.next)<0?ln(e,t,e.next)>=0&&ln(e,e.prev,t)>=0:ln(e,t,e.prev)<0||ln(e,e.next,t)<0}function ag(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function id(e,t){let n=new qh(e.i,e.x,e.y),i=new qh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Tu(e,t,n,i){let s=new qh(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qh(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function lg(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var Rs=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];wu(t),Au(i,t);let o=t.length;n.forEach(wu);for(let l=0;l<n.length;l++)s.push(o),o+=n[l].length,Au(i,n[l]);let a=qx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Au(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var kn=class e extends Ke{constructor(t=new En([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,_=n.bevelSize!==void 0?n.bevelSize:p-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3,d=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:cg,y,g=!1,R,E,A,I;d&&(y=d.getSpacedPoints(h),g=!0,u=!1,R=d.computeFrenetFrames(h,!1),E=new L,A=new L,I=new L),u||(m=0,p=0,_=0,x=0);let S=a.extractPoints(c),M=S.shape,D=S.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let ot=0,pt=D.length;ot<pt;ot++){let N=D[ot];Rs.isClockWise(N)&&(D[ot]=N.reverse())}}let k=Rs.triangulateShape(M,D),V=M;for(let ot=0,pt=D.length;ot<pt;ot++){let N=D[ot];M=M.concat(N)}function $(ot,pt,N){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(pt,N)}let G=M.length,et=k.length;function W(ot,pt,N){let Xt,ft,It,yt=ot.x-pt.x,Kt=ot.y-pt.y,Et=N.x-ot.x,P=N.y-ot.y,b=yt*yt+Kt*Kt,X=yt*P-Kt*Et;if(Math.abs(X)>Number.EPSILON){let tt=Math.sqrt(b),at=Math.sqrt(Et*Et+P*P),nt=pt.x-Kt/tt,wt=pt.y+yt/tt,vt=N.x-P/at,Ut=N.y+Et/at,de=((vt-nt)*P-(Ut-wt)*Et)/(yt*P-Kt*Et);Xt=nt+yt*de-ot.x,ft=wt+Kt*de-ot.y;let dt=Xt*Xt+ft*ft;if(dt<=2)return new st(Xt,ft);It=Math.sqrt(dt/2)}else{let tt=!1;yt>Number.EPSILON?Et>Number.EPSILON&&(tt=!0):yt<-Number.EPSILON?Et<-Number.EPSILON&&(tt=!0):Math.sign(Kt)===Math.sign(P)&&(tt=!0),tt?(Xt=-Kt,ft=yt,It=Math.sqrt(b)):(Xt=yt,ft=Kt,It=Math.sqrt(b/2))}return new st(Xt/It,ft/It)}let ht=[];for(let ot=0,pt=V.length,N=pt-1,Xt=ot+1;ot<pt;ot++,N++,Xt++)N===pt&&(N=0),Xt===pt&&(Xt=0),ht[ot]=W(V[ot],V[N],V[Xt]);let _t=[],Dt,re=ht.concat();for(let ot=0,pt=D.length;ot<pt;ot++){let N=D[ot];Dt=[];for(let Xt=0,ft=N.length,It=ft-1,yt=Xt+1;Xt<ft;Xt++,It++,yt++)It===ft&&(It=0),yt===ft&&(yt=0),Dt[Xt]=W(N[Xt],N[It],N[yt]);_t.push(Dt),re=re.concat(Dt)}for(let ot=0;ot<m;ot++){let pt=ot/m,N=p*Math.cos(pt*Math.PI/2),Xt=_*Math.sin(pt*Math.PI/2)+x;for(let ft=0,It=V.length;ft<It;ft++){let yt=$(V[ft],ht[ft],Xt);xt(yt.x,yt.y,-N)}for(let ft=0,It=D.length;ft<It;ft++){let yt=D[ft];Dt=_t[ft];for(let Kt=0,Et=yt.length;Kt<Et;Kt++){let P=$(yt[Kt],Dt[Kt],Xt);xt(P.x,P.y,-N)}}}let gt=_+x;for(let ot=0;ot<G;ot++){let pt=u?$(M[ot],re[ot],gt):M[ot];g?(A.copy(R.normals[0]).multiplyScalar(pt.x),E.copy(R.binormals[0]).multiplyScalar(pt.y),I.copy(y[0]).add(A).add(E),xt(I.x,I.y,I.z)):xt(pt.x,pt.y,0)}for(let ot=1;ot<=h;ot++)for(let pt=0;pt<G;pt++){let N=u?$(M[pt],re[pt],gt):M[pt];g?(A.copy(R.normals[ot]).multiplyScalar(N.x),E.copy(R.binormals[ot]).multiplyScalar(N.y),I.copy(y[ot]).add(A).add(E),xt(I.x,I.y,I.z)):xt(N.x,N.y,f/h*ot)}for(let ot=m-1;ot>=0;ot--){let pt=ot/m,N=p*Math.cos(pt*Math.PI/2),Xt=_*Math.sin(pt*Math.PI/2)+x;for(let ft=0,It=V.length;ft<It;ft++){let yt=$(V[ft],ht[ft],Xt);xt(yt.x,yt.y,f+N)}for(let ft=0,It=D.length;ft<It;ft++){let yt=D[ft];Dt=_t[ft];for(let Kt=0,Et=yt.length;Kt<Et;Kt++){let P=$(yt[Kt],Dt[Kt],Xt);g?xt(P.x,P.y+y[h-1].y,y[h-1].x+N):xt(P.x,P.y,f+N)}}}Q(),mt();function Q(){let ot=s.length/3;if(u){let pt=0,N=G*pt;for(let Xt=0;Xt<et;Xt++){let ft=k[Xt];Yt(ft[2]+N,ft[1]+N,ft[0]+N)}pt=h+m*2,N=G*pt;for(let Xt=0;Xt<et;Xt++){let ft=k[Xt];Yt(ft[0]+N,ft[1]+N,ft[2]+N)}}else{for(let pt=0;pt<et;pt++){let N=k[pt];Yt(N[2],N[1],N[0])}for(let pt=0;pt<et;pt++){let N=k[pt];Yt(N[0]+G*h,N[1]+G*h,N[2]+G*h)}}i.addGroup(ot,s.length/3-ot,0)}function mt(){let ot=s.length/3,pt=0;Ot(V,pt),pt+=V.length;for(let N=0,Xt=D.length;N<Xt;N++){let ft=D[N];Ot(ft,pt),pt+=ft.length}i.addGroup(ot,s.length/3-ot,1)}function Ot(ot,pt){let N=ot.length;for(;--N>=0;){let Xt=N,ft=N-1;ft<0&&(ft=ot.length-1);for(let It=0,yt=h+m*2;It<yt;It++){let Kt=G*It,Et=G*(It+1),P=pt+Xt+Kt,b=pt+ft+Kt,X=pt+ft+Et,tt=pt+Xt+Et;ee(P,b,X,tt)}}}function xt(ot,pt,N){l.push(ot),l.push(pt),l.push(N)}function Yt(ot,pt,N){Jt(ot),Jt(pt),Jt(N);let Xt=s.length/3,ft=v.generateTopUV(i,s,Xt-3,Xt-2,Xt-1);ye(ft[0]),ye(ft[1]),ye(ft[2])}function ee(ot,pt,N,Xt){Jt(ot),Jt(pt),Jt(Xt),Jt(pt),Jt(N),Jt(Xt);let ft=s.length/3,It=v.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);ye(It[0]),ye(It[1]),ye(It[3]),ye(It[1]),ye(It[2]),ye(It[3])}function Jt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ye(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return hg(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hl[s.type]().fromJSON(s)),new e(i,t.options)}},cg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],p=t[s*3+1],_=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-f),new st(u,1-_),new st(x,1-d)]:[new st(a,1-l),new st(h,1-f),new st(p,1-_),new st(m,1-d)]}};function hg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ul=class e extends Wh{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var dl=class e extends Ke{constructor(t=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(n-t)/s,p=new L,_=new st;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/n+1)/2,_.y=(p.y/n+1)/2,h.push(_.x,_.y)}f+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,g=v+i+1,R=v+i+2,E=v+1;a.push(y,g,E),a.push(g,R,E)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hn=class e extends Ke{constructor(t=new En([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function c(h){let f=s.length/3,u=h.extractPoints(n),p=u.shape,_=u.holes;Rs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=_.length;m<d;m++){let v=_[m];Rs.isClockWise(v)===!0&&(_[m]=v.reverse())}let x=Rs.triangulateShape(p,_);for(let m=0,d=_.length;m<d;m++){let v=_[m];p=p.concat(v)}for(let m=0,d=p.length;m<d;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,d=x.length;m<d;m++){let v=x[m],y=v[0]+f,g=v[1]+f,R=v[2]+f;i.push(y,g,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return fg(n,t)}static fromJSON(t,n){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=n[t.shapes[s]];i.push(o)}return new e(i,t.curveSegments)}};function fg(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}var Cn=class e extends Ke{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,u=new L,p=[],_=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,g=0;d===0&&o===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let R=0;R<=n;R++){let E=R/n;f.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),_.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(E+g,1-y),v.push(c++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<n;v++){let y=h[d][v+1],g=h[d][v],R=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&p.push(y,g,E),(d!==i-1||l<Math.PI)&&p.push(g,R,E)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class e extends Ke{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,f=new L,u=new L;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){let x=_/s*r,m=p/i*Math.PI*2;f.x=(t+n*Math.cos(m))*Math.cos(x),f.y=(t+n*Math.cos(m))*Math.sin(x),f.z=n*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){let x=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,v=(s+1)*p+_;o.push(x,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jr=class e extends Ke{constructor(t=new ll(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(n,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new st,h=new L,f=[],u=[],p=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(p,2));function x(){for(let y=0;y<n;y++)m(y);m(r===!1?n:0),v(),d()}function m(y){h=t.getPointAt(y/n,h);let g=o.normals[y],R=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,I=Math.sin(A),S=-Math.cos(A);l.x=S*g.x+I*R.x,l.y=S*g.y+I*R.y,l.z=S*g.z+I*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let R=(s+1)*(y-1)+(g-1),E=(s+1)*y+(g-1),A=(s+1)*y+g,I=(s+1)*(y-1)+g;_.push(R,E,I),_.push(E,A,I)}}function v(){for(let y=0;y<=n;y++)for(let g=0;g<=s;g++)c.x=y/n,c.y=g/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var jt=class extends ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ba(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ug(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Qr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break t}o=n.length;break e}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$h=class extends Qr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:b0,endingEnd:b0}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case S0:r=t,a=2*n-i;break;case E0:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case S0:o=t,l=2*i-n;break;case E0:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-n)/(s-n),x=_*_,m=x*_,d=-u*m+2*u*x-u*_,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*_+1,y=(-1-p)*m+(1.5+p)*x+.5*_,g=p*m-p*x;for(let R=0;R!==a;++R)r[R]=d*o[h+R]+v*o[c+R]+y*o[l+R]+g*o[f+R];return r}},Zh=class extends Qr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(s-n),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Yh=class extends Qr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ri=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ba(n,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ba(t.times,Array),values:Ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Wa:n=this.InterpolantFactoryMethodDiscrete;break;case yh:n=this.InterpolantFactoryMethodLinear;break;case nc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ug(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let _=0;_!==i;++_){let x=n[f+_];if(x!==n[u+_]||x!==n[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)n[u+p]=n[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=yh;var ir=class extends Ri{constructor(t,n,i){super(t,n,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Wa;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends Ri{};Jh.prototype.ValueTypeName="color";var Kh=class extends Ri{};Kh.prototype.ValueTypeName="number";var jh=class extends Qr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=t*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},pl=class extends Ri{InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Ri{constructor(t,n,i){super(t,n,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Wa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qh=class extends Ri{};Qh.prototype.ValueTypeName="vector";var tf=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},dg=new tf,ef=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ef.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends Je{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},ml=class extends qo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Dc=new Me,Ru=new L,Cu=new L,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Cu),n.updateMatrixWorld(),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pu=new Me,Ro=new L,Uc=new L,nf=class extends _l{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ro.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ro),Uc.copy(i.position),Uc.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Uc),i.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu)}},to=class extends qo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sf=class extends _l{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends qo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gf="\\[\\]\\.:\\/",pg=new RegExp("["+gf+"]","g"),yf="[^"+gf+"]",mg="[^"+gf.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",yf),xg=/(WCOD+)?/.source.replace("WCOD",mg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),vg=new RegExp("^"+_g+xg+gg+yg+"$"),Mg=["material","materials","bones","map"],rf=class{constructor(t,n,i){let s=i||on.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},on=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let n=vg.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=rf;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var Iu=new Me,$o=class{constructor(t,n,i=0,s=1/0){this.ray=new tr(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(t,n=!0,i=[]){return of(t,this,i,n),i.sort(Lu),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)of(t[s],this,i,n);return i.sort(Lu),i}};function Lu(e,t){return e.distance-t.distance}function of(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let r=e.children;for(let o=0,a=r.length;o<a;o++)of(r[o],t,n,!0)}}var hs=class{constructor(t=1,n=0,i=0){return this.radius=t,this.phi=n,this.theta=i,this}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Fn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gl=class extends rs{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var sd={type:"change"},Mf={type:"start"},od={type:"end"},El=new tr,rd=new fi,bg=Math.cos(70*Ci.DEG2RAD),Pn=new L,ii=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vf=1e-6,Tl=class extends gl{constructor(t,n=null){super(t,n),this.state=qe.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rr.ROTATE,MIDDLE:rr.DOLLY,RIGHT:rr.PAN},this.touches={ONE:or.ROTATE,TWO:or.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ai,this._lastTargetPosition=new L,this._quat=new Ai().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hs,this._sphericalDelta=new hs,this._scale=1,this._panOffset=new L,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new L,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eg.bind(this),this._onPointerDown=Sg.bind(this),this._onPointerUp=Tg.bind(this),this._onContextMenu=Lg.bind(this),this._onMouseWheel=Rg.bind(this),this._onKeyDown=Cg.bind(this),this._onTouchStart=Pg.bind(this),this._onTouchMove=Ig.bind(this),this._onMouseDown=wg.bind(this),this._onMouseMove=Ag.bind(this),this._interceptControlDown=Dg.bind(this),this._interceptControlUp=Ug.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sd),this.update(),this.state=qe.NONE}update(t=null){let n=this.object.position;Pn.copy(n).sub(this.target),Pn.applyQuaternion(this._quat),this._spherical.setFromVector3(Pn),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ii:i>Math.PI&&(i-=ii),s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pn.setFromSpherical(this._spherical),Pn.applyQuaternion(this._quatInverse),n.copy(this.target).add(Pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<bg?this.object.lookAt(this.target):(rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(rd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vf||this._lastTargetPosition.distanceToSquared(this.target)>vf?(this.dispatchEvent(sd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ii/60*this.autoRotateSpeed*t:ii/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Pn.setFromMatrixColumn(n,0),Pn.multiplyScalar(-t),this._panOffset.add(Pn)}_panUp(t,n){this.screenSpacePanning===!0?Pn.setFromMatrixColumn(n,1):(Pn.setFromMatrixColumn(n,0),Pn.crossVectors(this.object.up,Pn)),Pn.multiplyScalar(t),this._panOffset.add(Pn)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pn.copy(s).sub(this.target);let r=Pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=n-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/n.clientHeight),this._rotateUp(ii*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/n.clientHeight),this._rotateUp(ii*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+n.x)*.5,a=(t.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new st,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Sg(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Eg(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Tg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(od),this.state=qe.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function wg(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=qe.DOLLY;break;case rr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=qe.ROTATE}break;case rr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Mf)}function Ag(e){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Rg(e){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(e.preventDefault(),this.dispatchEvent(Mf),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(od))}function Cg(e){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(e)}function Pg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case or.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=qe.TOUCH_ROTATE;break;case or.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case or.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=qe.TOUCH_DOLLY_PAN;break;case or.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Mf)}function Ig(e){switch(this._trackPointer(e),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=qe.NONE}}function Lg(e){this.enabled!==!1&&e.preventDefault()}function Dg(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ug(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wl=class extends Yr{constructor(){super();let t=new Xe;t.deleteAttribute("uv");let n=new jt({side:Mn}),i=new jt,s=new to(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new lt(t,n);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new lt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new lt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new lt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new lt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new lt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new lt(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new lt(t,io(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new lt(t,io(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let _=new lt(t,io(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);let x=new lt(t,io(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new lt(t,io(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new lt(t,io(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function io(e){let t=new bn;return t.color.setScalar(e),t}var so=150,Ls=["#e8403a","#f0c040","#3a7ad8","#4ab870","#a858d0","#ff8a3a"],Rl=1,In=()=>(Rl=Rl*16807%2147483647)/2147483647,Ds=(e,t)=>{let n=parseInt(e.slice(1),16),i=s=>Math.max(0,Math.min(255,Math.round(s*(1+t))));return`#${[n>>16&255,n>>8&255,n&255].map(i).map(s=>s.toString(16).padStart(2,"0")).join("")}`};function ld(e,t,n){let[i,s]=Jn(Math.max(2,Math.round(e*so)),Math.max(2,Math.round(t*so)));return s.setTransform(so,0,0,-so,-n*so,t*so),s.lineJoin=s.lineCap="round",[i,s]}var Sf=(e,t)=>{e.beginPath(),t.forEach(([n,i],s)=>s?e.lineTo(n,i):e.moveTo(n,i)),e.closePath()};function Ef(e,t){let n=e[t],i=n.paint||{};Rl=11+t*97;let s=n.x1-n.x0,r=n.top,[o,a]=ld(s,r,n.x0),l=sa(e,t);a.save(),Sf(a,l),a.clip();let c=i.body||"#fbf8f1",h=a.createLinearGradient(0,0,0,n.H);h.addColorStop(0,Ds(c,-.1)),h.addColorStop(1,Ds(c,.04)),a.fillStyle=h,a.fillRect(n.x0,0,s,n.H+.001),Ng(a,n,i),ad(a,n,i,"body"),n.top>n.H+.01&&(a.save(),a.beginPath(),a.rect(n.x0,n.H,s,r-n.H+.01),a.clip(),Og(a,n,i),a.restore(),ad(a,n,i,"top")),i.trim&&(a.fillStyle=i.trim,a.fillRect(n.x0,n.H-.06,s,.06),a.fillRect(n.x0,0,s,.07));for(let f of n.holes){a.strokeStyle=i.trim||Ds(c,-.35),a.lineWidth=.07,Sf(a,f),a.stroke();let u=Math.min(...f.map(([,x])=>x)),p=Math.min(...f.map(([x])=>x)),_=Math.max(...f.map(([x])=>x));_-p>.2&&(a.fillStyle=i.trim||Ds(c,-.3),a.fillRect(p-.04,u-.07,_-p+.08,.05))}return a.restore(),o}function Ng(e,t,n){let i=t.x1-t.x0;switch(e.save(),n.style){case"stone":e.strokeStyle="rgba(120,90,60,.18)",e.lineWidth=.012;for(let s=.2,r=0;s<t.H;s+=.2,r++){e.beginPath(),e.moveTo(t.x0,s),e.lineTo(t.x1,s),e.stroke();for(let o=t.x0+r%2*.2;o<t.x1;o+=.4)e.beginPath(),e.moveTo(o,s-.2),e.lineTo(o,s),e.stroke()}break;case"brick":for(let s=.06,r=0;s<t.H;s+=.12,r++)for(let o=t.x0-r%2*.11;o<t.x1;o+=.22)e.fillStyle=`rgba(255,255,255,${.05+In()*.06})`,e.fillRect(o+.01,s+.01,.2,.1);break;case"wood":e.strokeStyle="rgba(70,40,20,.28)",e.lineWidth=.02;for(let s=t.x0+.12;s<t.x1;s+=.14)e.beginPath(),e.moveTo(s,0),e.lineTo(s,t.H),e.stroke();break;case"hedge":for(let s=0;s<i*18;s++)e.fillStyle=["#2f8a4f","#3fa060","#256e3e"][s%3],e.beginPath(),e.arc(t.x0+In()*i,In()*t.H,.06+In()*.05,0,7),e.fill();n.snow&&(e.fillStyle="#ffffff",e.fillRect(t.x0,t.H-.12,i,.12));break;case"pot":e.fillStyle=Ds(n.body,-.25);for(let s=t.x0;s<t.x1;s+=.3)e.fillRect(s,t.H*.45,.15,.06);break;case"lacquer":e.strokeStyle=n.trim||"#f0c040",e.lineWidth=.025,e.strokeRect(t.x0+.08,.1,i-.16,t.H-.22);break;case"pastel":for(let s=0;s<i*6;s++)e.fillStyle="rgba(255,255,255,.35)",e.beginPath(),e.arc(t.x0+In()*i,In()*t.H,.03+In()*.03,0,7),e.fill();break;default:}e.restore()}function Og(e,t,n){let i=t.x1-t.x0,s=n.crown||"#3f62b0",r=e.createLinearGradient(0,t.H,0,t.top);if(r.addColorStop(0,Ds(s,-.12)),r.addColorStop(1,Ds(s,.12)),e.fillStyle=r,e.fillRect(t.x0,t.H,i,t.top-t.H+.01),n.style==="pine"||n.tree==="pine"){for(let o=0;o<40*i;o++)e.fillStyle="rgba(0,40,20,.18)",e.beginPath(),e.arc(t.x0+In()*i,t.H+In()*(t.top-t.H),.05,0,7),e.fill();for(let o=0;o<14*i;o++)e.fillStyle=Ls[o%Ls.length],e.beginPath(),e.arc(t.x0+In()*i,t.H+.2+In()*(t.top-t.H-.5),.045,0,7),e.fill();e.fillStyle="#ffd24a";for(let o of t.crown){let a=o.reduce((l,c)=>c[1]>l[1]?c:l);Fg(e,a[0],a[1]-.1,.11)}}else if(n.flowers){e.fillStyle="#6a3e22";for(let o of t.crown){let a=o.map(([c])=>c),l=(Math.min(...a)+Math.max(...a))/2;e.fillRect(l-.05,t.H,.1,(t.top-t.H)*.5)}for(let o=0;o<120*i;o++){let a=t.x0+In()*i,l=t.H+.3+In()*(t.top-t.H-.3);e.fillStyle=n.flowers[o%n.flowers.length];for(let c=0;c<5;c++)e.beginPath(),e.arc(a+Math.cos(c*1.26)*.035,l+Math.sin(c*1.26)*.035,.03,0,7),e.fill();e.fillStyle="#fff3b0",e.beginPath(),e.arc(a,l,.015,0,7),e.fill()}}else{e.strokeStyle="rgba(0,0,0,.16)",e.lineWidth=.02;for(let o=t.H+.12;o<t.top;o+=.12)e.beginPath(),e.moveTo(t.x0,o),e.lineTo(t.x1,o),e.stroke();n.gold&&(e.fillStyle=n.gold,e.fillRect(t.x0,t.top-.42,i,.43))}if(n.snow){e.strokeStyle="#ffffff",e.lineWidth=.13;for(let o of t.crown)e.beginPath(),o.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.stroke()}if(n.ridge){e.strokeStyle=n.ridge,e.lineWidth=.06;for(let o of t.crown)e.beginPath(),o.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.stroke()}}function Fg(e,t,n,i){e.beginPath();for(let s=0;s<10;s++){let r=Math.PI/2+s*Math.PI/5,o=s%2?i*.45:i;e.lineTo(t+Math.cos(r)*o,n+Math.sin(r)*o)}e.closePath(),e.fill()}function Tf(e,t){let n=e[t],i=n.paint||{};Rl=31+t*53;let s=n.x1-n.x0,[r,o]=ld(s,n.L,n.x0);Sf(o,ra(e,t)),o.clip();let a=i.top||(i.snow?"#ffffff":Ds(i.crown||i.body||"#fbf8f1",.05));o.fillStyle=a,o.fillRect(n.x0,0,s,n.L),o.fillStyle="rgba(0,0,0,.06)";for(let l=0;l<30*s;l++)o.beginPath(),o.arc(n.x0+In()*s,In()*n.L,.03,0,7),o.fill();return r}var Bg='"Playfair Display", Georgia, serif';function bf(e,t,n,i,s,r,o="700"){e.save(),e.translate(n,i),e.scale(1,-1),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.font=`${o} ${s}px ${Bg}`,e.fillText(t,0,0),e.restore()}var ar=(e,t,n,i,s,r,o)=>{e.fillStyle=o,e.beginPath(),e.roundRect(t,n,i,s,r),e.fill()},Al=(e,t,n,i,s)=>{let r=e.createRadialGradient(t,n,0,t,n,i*3);r.addColorStop(0,"rgba(255,240,180,.75)"),r.addColorStop(1,"rgba(255,240,180,0)"),e.fillStyle=r,e.fillRect(t-i*3,n-i*3,i*6,i*6),e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill()};function kg(e,t,n){let i=0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,l]=e[s],c=Math.hypot(a-r,l-o);for(let h=0;h<c;h+=t)n(r+(a-r)*h/c,o+(l-o)*h/c,i++)}}function ad(e,t,n,i){for(let s of n.deco||[])if(i==="body"){if(s.t==="sign"&&(ar(e,s.u-s.w/2,s.v-s.h/2,s.w,s.h,.04,s.bg||"#2a5aa8"),e.strokeStyle=s.edge||"#f0c040",e.lineWidth=.025,e.strokeRect(s.u-s.w/2+.03,s.v-s.h/2+.03,s.w-.06,s.h-.06),bf(e,s.text,s.u,s.v-.005,s.h*.55,s.fg||"#fff3d0")),s.t==="awning"){let r=Math.max(3,Math.round((s.u1-s.u0)/.12)),o=(s.u1-s.u0)/r;for(let a=0;a<r;a++)e.fillStyle=(s.colors||["#e8403a","#ffffff"])[a%2],e.fillRect(s.u0+a*o,s.v-s.h,o,s.h),e.beginPath(),e.arc(s.u0+a*o+o/2,s.v-s.h,o/2,Math.PI,0),e.fill()}if(s.t==="door"&&(ar(e,s.u-s.w/2,s.v,s.w,s.h-s.w/2,.01,s.color||"#7a3a22"),e.fillStyle=s.color||"#7a3a22",e.beginPath(),e.arc(s.u,s.v+s.h-s.w/2,s.w/2,0,Math.PI),e.fill(),e.strokeStyle="rgba(0,0,0,.25)",e.lineWidth=.015,e.beginPath(),e.moveTo(s.u,s.v),e.lineTo(s.u,s.v+s.h),e.stroke(),e.fillStyle="#f0c040",e.beginPath(),e.arc(s.u+s.w*.28,s.v+s.h*.45,.025,0,7),e.fill()),s.t==="wreath"){for(let r=0;r<18;r++){let o=r/18*Math.PI*2;e.fillStyle=r%2?"#2f7a45":"#3f9a5a",e.beginPath(),e.ellipse(s.u+Math.cos(o)*s.r,s.v+Math.sin(o)*s.r,s.r*.42,s.r*.26,o,0,7),e.fill()}for(let r=0;r<6;r++){let o=r/6*Math.PI*2+.3;e.fillStyle="#e8303a",e.beginPath(),e.arc(s.u+Math.cos(o)*s.r,s.v+Math.sin(o)*s.r,s.r*.14,0,7),e.fill()}e.fillStyle="#d42a2a",e.beginPath(),e.ellipse(s.u-s.r*.3,s.v-s.r,s.r*.32,s.r*.18,.5,0,7),e.ellipse(s.u+s.r*.3,s.v-s.r,s.r*.32,s.r*.18,-.5,0,7),e.fill()}if(s.t==="garland"){let r=s.v??t.H-.1,o=.4;e.strokeStyle="#2f7a45",e.lineWidth=.06;for(let a=t.x0;a<t.x1-.01;a+=o)e.beginPath(),e.moveTo(a,r),e.quadraticCurveTo(a+o/2,r-.16,Math.min(t.x1,a+o),r),e.stroke();for(let a=t.x0+o/2;a<t.x1;a+=o)Al(e,a,r-.08,.03,Ls[Math.round(a*7)%Ls.length])}if(s.t==="boxes"){ar(e,s.u-s.w/2,s.v-.08,s.w,.08,.01,"#7a4a22");for(let r=0;r<s.w*26;r++)e.fillStyle=["#e8403a","#ffd24a","#f48fb1","#ffffff"][r%4],e.beginPath(),e.arc(s.u-s.w/2+.02+In()*(s.w-.04),s.v+In()*.06,.022,0,7),e.fill()}if(s.t==="banner"&&(ar(e,s.u-s.w/2,s.v,s.w,s.h,.02,s.bg||"#c8202a"),e.strokeStyle="#f0c040",e.lineWidth=.02,e.strokeRect(s.u-s.w/2+.025,s.v+.025,s.w-.05,s.h-.05),(s.words||[...s.text]).forEach((r,o,a)=>bf(e,r,s.u,s.v+s.h-(o+.55)*(s.h/a.length),Math.min(s.w*(s.words?.32:.7),s.h/a.length*.7),"#ffe27a"))),s.t==="lanterns"){e.strokeStyle="rgba(60,30,20,.7)",e.lineWidth=.015,e.beginPath(),e.moveTo(s.u0,s.v),e.quadraticCurveTo((s.u0+s.u1)/2,s.v-.12,s.u1,s.v),e.stroke();for(let r=0;r<s.n;r++){let o=(r+.5)/s.n,a=s.u0+(s.u1-s.u0)*o,l=s.v-.12*4*o*(1-o)*1-.1;Al(e,a,l,.001,"#fff"),e.fillStyle=(s.colors||["#e8303a","#f0a020","#e8303a","#d84aa0"])[r%(s.colors?.length||4)],e.beginPath(),e.ellipse(a,l,.07,.085,0,0,7),e.fill(),e.fillStyle="#f0c040",e.fillRect(a-.04,l+.07,.08,.025),e.fillRect(a-.04,l-.095,.08,.025)}}if(s.t==="clock"&&(e.fillStyle="#fffaf0",e.beginPath(),e.arc(s.u,s.v,s.r,0,7),e.fill(),e.strokeStyle="#3a2a22",e.lineWidth=s.r*.12,e.stroke(),e.lineWidth=s.r*.1,e.beginPath(),e.moveTo(s.u,s.v),e.lineTo(s.u,s.v+s.r*.65),e.moveTo(s.u,s.v),e.lineTo(s.u+s.r*.45,s.v),e.stroke()),s.t==="balcony"){e.fillStyle=s.color||"#5a3a22",e.fillRect(s.u0,s.v,s.u1-s.u0,.035),e.fillRect(s.u0,s.v+.2,s.u1-s.u0,.03);for(let r=s.u0;r<=s.u1+.001;r+=.08)e.fillRect(r-.01,s.v,.02,.2)}if(s.t==="gifts"){let r=t.x0+.05,o=0;for(;r<t.x1-.18;){let a=.14+In()*.1,l=.12+In()*.14;ar(e,r,.02,a,l,.01,Ls[o%Ls.length]),e.fillStyle="#fff3d0",e.fillRect(r+a/2-.012,.02,.024,l),e.fillRect(r,.02+l/2-.012,a,.024),r+=a+.03,o++}}s.t==="text"&&bf(e,s.text,s.u,s.v,s.size||.16,s.color||"#fff3d0",s.weight||"italic 700"),s.t==="rect"&&!s.top&&ar(e,s.u,s.v,s.w,s.h,s.r||.01,s.color)}else if(s.t==="rect"&&s.top)ar(e,s.u,s.v,s.w,s.h,s.r||.01,s.color);else if(s.t==="dot")e.fillStyle=s.color,e.beginPath(),e.arc(s.u,s.v,s.r,0,7),e.fill();else if(s.t==="glow")Al(e,s.u,s.v,s.r||.06,s.color||"#ffd24a");else if(s.t==="image")e.save(),e.translate(s.u,s.vTop),e.scale(1,-1),e.drawImage(s.img,0,0,s.w,s.h),e.restore();else if(s.t==="lights")for(let r of t.crown)kg(r,.13,(o,a,l)=>Al(e,o,a,.03,Ls[l%Ls.length]));if(i==="body")for(let s of t.holes){let r=s.map(([f])=>f),o=s.map(([,f])=>f),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),h=Math.max(...o);n.shutters&&l-a<.6&&(e.fillStyle=n.shutters,e.fillRect(a-.1,c,.08,h-c),e.fillRect(l+.02,c,.08,h-c)),n.sills&&l-a<.7&&(e.fillStyle=n.sills,e.beginPath(),e.roundRect(a-.06,c-.05,l-a+.12,.06,.03),e.fill())}}function Hg(e,t,n){let i=Array.from({length:n},(a,l)=>Array.from({length:t},(c,h)=>e[l*t+h]>110));i=zg(i),i=cd(Vg(cd(i,1),1),2);let s=-1;for(let a=n-1;a>=0&&s<0;a--)i[a].some(Boolean)&&(s=a);if(s<0)return{grid:i,bottom:-1};let r=t,o=-1;for(let a=Math.max(0,s-6);a<=s;a++)i[a].forEach((l,c)=>{l&&(r=Math.min(r,c),o=Math.max(o,c))});for(let a=Math.max(0,s-2);a<=s;a++)for(let l=r;l<=o;l++)i[a][l]=!0;return{grid:i,bottom:s}}function zg(e){let t=e.length,n=e[0].length,i=e.map(o=>o.map(()=>!1)),s=[];for(let o=0;o<t;o++)for(let a=0;a<n;a++){if(!e[o][a]||i[o][a])continue;let l=[],c=[[a,o]];for(i[o][a]=!0;c.length;){let[h,f]=c.pop();l.push([h,f]);for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=h+u,x=f+p;_>=0&&x>=0&&_<n&&x<t&&e[x][_]&&!i[x][_]&&(i[x][_]=!0,c.push([_,x]))}}l.length>s.length&&(s=l)}let r=e.map(o=>o.map(()=>!1));for(let[o,a]of s)r[a][o]=!0;return r}function hd(e,t,n){let i=e.length,s=e[0].length;return e.map((r,o)=>r.map((a,l)=>{for(let c=-t;c<=t;c++)for(let h=-t;h<=t;h++)if((e[o+c]?.[l+h]??!1)===n)return n;return!n}))}var cd=(e,t)=>hd(e,t,!0),Vg=(e,t)=>hd(e,t,!1);function Gg(e){let t=e.length,n=e[0].length,i=(f,u)=>f>=0&&u>=0&&f<n&&u<t&&e[u][f],s=-1,r=-1;for(let f=0;f<t&&s<0;f++)for(let u=0;u<n;u++)if(e[f][u]){s=u,r=f;break}if(s<0)return[];let o=[[-1,0],[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1]],a=[[s,r]],l=s,c=r,h=0;for(let f=0;f<n*t*4;f++){let u=!1;for(let p=0;p<8;p++){let _=(h+1+p)%8,x=l+o[_][0],m=c+o[_][1];if(i(x,m)){h=(_+4)%8,l=x,c=m,u=!0;break}}if(!u||l===s&&c===r)break;a.push([l,c])}return a}function wf(e,t){if(e.length<3)return e;let[n,i]=e[0],[s,r]=e.at(-1),o=Math.hypot(s-n,r-i)||1,a=0,l=0;for(let c=1;c<e.length-1;c++){let h=Math.abs((r-i)*e[c][0]-(s-n)*e[c][1]+s*i-r*n)/o;h>a&&(a=h,l=c)}return a<=t?[e[0],e.at(-1)]:[...wf(e.slice(0,l+1),t).slice(0,-1),...wf(e.slice(l),t)]}function fd(e,t=document){let n=150/e.height,i=Math.max(8,Math.round(e.width*n)),s=150,r=4,o=Object.assign(t.createElement("canvas"),{width:i+r*2,height:s+r*2}),a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(e,r,r,i,s);let l=a.getImageData(0,0,o.width,o.height).data,c=new Uint8Array(o.width*o.height);for(let F=0;F<c.length;F++)c[F]=l[F*4+3];let{grid:h,bottom:f}=Hg(c,o.width,o.height);if(f<0)return null;let u=Gg(h);if(u.length<8)return null;let p=u.map(([F])=>F),_=u.map(([,F])=>F),x=Math.min(...p),m=Math.max(...p),d=Math.min(..._),v=u.map((F,k)=>[F,k]).filter(([F])=>F[1]===f),y=v.reduce((F,k)=>k[0][0]<F[0][0]?k:F)[1],g=v.reduce((F,k)=>k[0][0]>F[0][0]?k:F)[1],R=(F,k)=>{let V=[];for(let $=F;V.push(u[$]),$!==k;$=($+1)%u.length);return V},E=R(y,g),A=R(g,y).reverse(),I=Math.min(...E.map(([,F])=>F))<=Math.min(...A.map(([,F])=>F))?E:A,S=wf(I,.9),M=f-d+1,D=m-x+1;return{aspect:D/M,box:{x:(x-r)/n,y:(d-r)/n,w:D/n,h:M/n},imageRect(F,k,V){let $=V/M;return{u:F+(r-x)*$,vTop:k+(f-r)*$,w:i*$,h:s*$}},crown(F,k,V){let $=V/M,G=S.map(([et,W])=>[F+(et-x)*$,k+(f-W)*$]);return G[0]=[G[0][0],k],G[G.length-1]=[G.at(-1)[0],k],G.map(([et,W])=>[et,Math.max(k,W)])}}}var cr=99,Qn=()=>(cr=cr*16807%2147483647)/2147483647;function Af(e,t){let n=e.createLinearGradient(0,70,0,960);t.forEach((i,s)=>n.addColorStop(s/(t.length-1),i)),Zt(e,70,70,780,890,24,n)}function Rf(e,t,n,i=230){e.textAlign="center",e.fillStyle=n,e.save(),e.shadowColor="rgba(0,0,0,.25)",e.shadowBlur=10,Yi(e,t,460,i,700,70,Ne,"italic 700"),e.restore()}function ud(e,t,n,i,s="rgba(255,255,255,.9)"){for(let[r,o,a]of[[0,0,40],[42,-18,46],[88,0,36],[44,12,48]])Te(e,t+r*i,n+o*i,a*i,a*.72*i,s)}function Jo(e,t,n,i,s,r,o,a){for(let l=0;l<o;l++){let c=Qn()*Math.PI*2,h=Math.sqrt(Qn());Te(e,t+Math.cos(c)*i*h,n+Math.sin(c)*s*h,a*(.6+Qn()),a*(.5+Qn()*.6),r[l%r.length],Qn()*3)}}function hn(e,t,n,i="#5e3a24"){e.strokeStyle=i,e.lineCap="round",e.lineWidth=n,e.beginPath(),e.moveTo(...t[0]),e.quadraticCurveTo(...t[1],...t[2]),e.stroke()}function lr(e,t,n,i,s,r,o){e.save(),e.translate(t,n),e.scale(i,i);for(let a of[-1,1])Zt(e,a*13-9,-86,18,76,7,r),Te(e,a*14,-6,14,8,"#4a342c"),hn(e,[[a*30,-180],[a*46,-150],[a*40,-112]],15,s==="#fbfbf8"?"#eeeae2":s),Te(e,a*40,-108,8,9,"#f6cdb2");Zt(e,-34,-198,68,122,24,s),hn(e,[[0,-176],[1,-130],[0,-84]],1.5,"rgba(120,90,80,.35)"),o&&(yn(e,[[-20,-198],[20,-198],[0,-170]],o),yn(e,[[-4,-174],[4,-174],[12,-140],[2,-148]],o),yn(e,[[-4,-174],[4,-174],[-12,-142],[-2,-150]],o)),Zt(e,-9,-208,18,16,6,"#eebf9f"),Te(e,0,-240,41,40,"#2b1a17"),Te(e,0,-232,35,36,"#f8d3b9");for(let a of[-1,1])Te(e,a*35,-230,7,9,"#f2c4a6"),Te(e,a*20,-219,8,5,"rgba(240,120,110,.4)"),Te(e,a*13,-233,5,6.5,"#33211d"),Te(e,a*13+2,-236,1.8,2,"#fff"),hn(e,[[a*7,-246],[a*13,-249],[a*20,-246]],2,"#4a2e26");hn(e,[[-8,-216],[0,-208],[8,-216]],2.6,"#b84a50"),e.fillStyle="#2b1a17",e.beginPath(),e.moveTo(-39,-236),e.bezierCurveTo(-40,-296,40,-296,39,-236),e.bezierCurveTo(30,-262,14,-266,4,-264),e.bezierCurveTo(-8,-256,-28,-258,-39,-236),e.fill(),hn(e,[[-22,-270],[-4,-282],[18,-274]],4,"rgba(255,210,180,.28)"),e.restore()}we.schoolyard=(e,t)=>{Af(e,["#8fcdf0","#d8eff8","#fdf0d0"]),cr=101;for(let[n,i,s]of[[130,360,1],[560,310,1.2],[330,460,.8]])ud(e,n,i,s);for(let n=0;n<9;n++)Jo(e,110+n*92,800,80,90,["#79a96a","#5f9460","#8fb878"],60,18);Zt(e,70,840,780,120,10,"#c9d9a8"),Rf(e,t.cover,"#b3261e")};we.tet=(e,t)=>{Af(e,["#9c1219","#c92a24","#e8663a"]),Te(e,460,520,250,250,"#f7c65a"),Te(e,460,520,205,205,"#fbdc8a"),cr=111;for(let[n,i,s]of[[190,340,"#ffe27a"],[720,380,"#ffb0a0"],[660,180,"#ffe27a"],[200,150,"#fff1c0"]])for(let r=0;r<18;r++){let o=r/18*Math.PI*2,a=50+Qn()*40;hn(e,[[n+Math.cos(o)*14,i+Math.sin(o)*14],[n+Math.cos(o)*a*.6,i+Math.sin(o)*a*.6],[n+Math.cos(o)*a,i+Math.sin(o)*a]],3,s),Te(e,n+Math.cos(o)*(a+9),i+Math.sin(o)*(a+9),4,4,s)}for(let n=0;n<6;n++)Te(e,120+n*140,900,140,90,n%2?"#8a1a1a":"#a52620");Rf(e,t.cover,"#fff0bc",262)};we.beach=(e,t)=>{Af(e,["#4b4f94","#c8688c","#f59a62","#fbd27a"]),e.save(),e.shadowColor="#ffd98a",e.shadowBlur=90,Te(e,470,590,140,140,"#ffe3a0"),e.restore(),cr=121;for(let[n,i,s]of[[110,330,1.1],[600,400,1],[380,300,.6]])ud(e,n,i,s,"rgba(255,196,184,.75)");Zt(e,70,640,780,320,8,"#3e6f9c");for(let n=0;n<90;n++){let i=655+Qn()*280,s=n<40?400+Qn()*120:90+Qn()*710;Zt(e,s,i,30+Qn()*40,4,2,n<40?"rgba(255,220,140,.8)":"rgba(190,225,245,.45)")}Rf(e,t.cover,"#fff3d6")};Fe.schoolyard=e=>{for(let t=60;t<1340;t+=128)for(let n=60;n<940;n+=110)Zt(e,t+3,n+3,Math.min(122,1337-t),Math.min(104,937-n),6,(t+n)%256<128?"#d9a184":"#cf9276")};Fe.tet=e=>{Zt(e,70,70,1260,860,20,"#a6201f"),Zt(e,480,70,440,860,0,"#bc2c24"),e.strokeStyle="#f0c050",e.lineWidth=8,e.strokeRect(100,100,1200,800);for(let t=160;t<880;t+=130)for(let n of[180,1220])Te(e,n,t,26,26,"#f0c050")};Fe.beach=e=>{let t=e.createLinearGradient(0,40,0,960);t.addColorStop(0,"#3e6f9c"),t.addColorStop(.42,"#7fb8c8"),t.addColorStop(.5,"#f4ead0"),t.addColorStop(.58,"#ecd09a"),t.addColorStop(1,"#dcb878"),Zt(e,50,50,1300,900,16,t),cr=131;for(let n=0;n<900;n++)Te(e,60+Qn()*1280,560+Qn()*380,2,2,"rgba(140,100,50,.35)")};var sn=(e,t,n,i)=>{xs[e]=[t,n],_i[e]=s=>{cr=7+e.length*31,i(s)}};sn("school",1200,620,e=>{for(let t of[40,820])Zt(e,t,220,340,400,4,"#f4cf6e"),yn(e,[[t-20,224],[t+40,150],[t+300,150],[t+360,224]],"#b5452f");Zt(e,360,150,480,470,4,"#f8da82"),yn(e,[[330,156],[600,20],[870,156]],"#c04e34"),Te(e,600,100,34,34,"#fdf6e0"),hn(e,[[600,100],[600,90],[600,76]],5,"#333"),hn(e,[[600,100],[610,100],[622,104]],5,"#333");for(let t of[70,175,280,850,955,1060])for(let n of[270,440])Zt(e,t,n,74,108,30,"#7a4a30"),Zt(e,t+8,n+10,58,90,24,"#9fd0e4");for(let t of[400,520,640,760])Zt(e,t,250,50,100,24,"#9fd0e4");Zt(e,390,180,420,52,8,"#b3261e"),e.fillStyle="#ffe9a0",e.textAlign="center",e.font=`700 32px ${Ne}`,e.fillText("TRƯỜNG MẾN YÊU",600,218),Zt(e,525,420,150,200,60,"#6b3f28"),Zt(e,596,430,8,190,2,"#4a2a1a")});sn("phoenix",600,700,e=>{hn(e,[[300,700],[280,520],[300,340]],46),hn(e,[[290,480],[200,400],[140,300]],22),hn(e,[[300,430],[400,360],[470,260]],22);for(let[t,n,i,s]of[[300,180,200,150],[130,280,120,100],[470,260,125,105],[300,320,150,90]])Jo(e,t,n,i,s,["#4e8a3c","#5f9c46"],130,15),Jo(e,t,n-20,i*.9,s*.8,["#e63a26","#f4592c","#cf2a1e"],150,12)});sn("flagpole",400,700,e=>{Zt(e,110,660,100,40,6,"#a8a29a"),Zt(e,152,40,16,640,6,"#d8d4cc"),Te(e,160,36,18,18,"#e8c45a"),e.fillStyle="#da251d",e.beginPath(),e.moveTo(168,60),e.bezierCurveTo(240,30,300,96,390,62),e.lineTo(390,212),e.bezierCurveTo(300,246,240,180,168,210),e.fill();let t=[];for(let n=0;n<10;n++){let i=-Math.PI/2+n*Math.PI/5,s=n%2?20:50;t.push([278+Math.cos(i)*s,137+Math.sin(i)*s])}yn(e,t,"#ffde00")});sn("flowerbed",700,220,e=>{Zt(e,20,150,660,70,12,"#a8603c"),Jo(e,350,130,320,40,["#4e8a3c","#6aa84e"],260,14);for(let t=60;t<660;t+=54){let n=80+Qn()*55,i=["#f2527a","#ffd23c","#fff","#ff8a3c"][(t/54|0)%4];for(let s=0;s<5;s++)Te(e,t+Math.cos(s*1.26)*14,n+Math.sin(s*1.26)*14,12,12,i);Te(e,t,n,9,9,"#e8a020")}});sn("bench",500,260,e=>{for(let t of[70,410])Zt(e,t,120,22,140,4,"#333a40");for(let t of[30,80,150])Zt(e,30,t,440,34,8,"#a86a38")});sn("bike",600,420,e=>{e.lineWidth=14;for(let t of[130,470])e.strokeStyle="#2c3038",e.beginPath(),e.arc(t,300,108,0,Math.PI*2),e.stroke(),Te(e,t,300,14,14,"#888");for(let t of[[[130,300],[230,170],[300,300]],[[130,300],[215,300],[300,300]],[[300,300],[370,190],[420,170]],[[230,170],[300,180],[400,180]],[[470,300],[440,230],[405,120]]])hn(e,t,12,"#2f8f8a");Zt(e,195,150,80,22,10,"#4a2a1a"),Zt(e,415,130,130,80,8,"#c8924c"),Jo(e,480,115,70,40,["#f2527a","#fff","#ffd23c","#6aa84e"],60,13)});sn("pupils",600,500,e=>{lr(e,130,495,1.5,"#fbfbf8","#243a66","#da251d"),lr(e,310,495,1.65,"#fbfbf8","#243a66","#da251d"),lr(e,480,495,1.4,"#fbfbf8","#243a66","#da251d")});sn("house",900,700,e=>{Zt(e,110,300,680,400,4,"#f6d9a0"),yn(e,[[20,320],[190,130],[710,130],[880,320]],"#a43a28");for(let t=90;t<850;t+=46)Te(e,t,312,25,22,"#7e2a1e");Zt(e,230,100,440,40,18,"#7e2a1e"),yn(e,[[20,320],[0,270],[70,285]],"#7e2a1e"),yn(e,[[880,320],[900,270],[830,285]],"#7e2a1e");for(let t of[140,270,600,730])Zt(e,t,330,34,370,6,"#8a2418");Zt(e,345,420,210,280,6,"#6b2014"),Zt(e,446,430,8,270,2,"#f0c050");for(let t of[425,475])Te(e,t,575,11,11,"#f0c050");Zt(e,300,345,300,62,6,"#c8201c"),e.fillStyle="#ffe27a",e.textAlign="center",e.font=`700 38px ${Ne}`,e.fillText("Phúc · Lộc · Thọ",450,389);for(let t of[180,640]){Zt(e,t,440,80,130,4,"#8a2418");for(let n=1;n<4;n++)Zt(e,t+n*20-3,448,6,114,2,"#f6d9a0")}});function dd(e,t,n){hn(e,[[260,590],[230,430],[300,320]],34);let i=[[[300,320],[250,200],[120,150]],[[295,340],[380,250],[440,110]],[[270,410],[160,330],[60,330]],[[285,370],[400,380],[480,300]],[[290,320],[290,180],[250,60]]];for(let s of i)hn(e,s,14);for(let[s,r,o]of i)for(let a=0;a<22;a++){let l=.25+a/22*.75,c=(1-l)**2*s[0]+2*(1-l)*l*r[0]+l*l*o[0]+Qn()*56-28,h=(1-l)**2*s[1]+2*(1-l)*l*r[1]+l*l*o[1]+Qn()*56-28;for(let f=0;f<5;f++)Te(e,c+Math.cos(f*1.26)*10,h+Math.sin(f*1.26)*10,9,9,t[a%t.length]);Te(e,c,h,5,5,n)}yn(e,[[170,590],[350,590],[325,698],[195,698]],"#2a5a8a"),Zt(e,160,580,200,28,8,"#3a74a8")}sn("peach",520,700,e=>dd(e,["#f48fb1","#f8bbd0","#ec6f98"],"#c2185b"));sn("apricot",520,700,e=>dd(e,["#ffd21f","#ffe45c","#f9b800"],"#c96a00"));sn("lanterns",300,460,e=>{for(let[t,n,i]of[[90,170,1],[215,280,.85]]){Zt(e,t-2,0,4,n-60*i,2,"#6a4a2a"),Te(e,t,n,72*i,62*i,"#d81f1f");for(let s of[50,26])e.strokeStyle="#f0a030",e.lineWidth=3,e.beginPath(),e.ellipse(t,n,s*i,62*i,0,0,Math.PI*2),e.stroke();for(let s of[-70,56])Zt(e,t-30*i,n+s*i,60*i,16*i,4,"#f0c050");for(let s=-3;s<=3;s++)Zt(e,t+s*7*i,n+72*i,3,60*i,1,"#f0c050")}});sn("banhchung",460,340,e=>{for(let[t,n]of[[40,220],[230,220],[135,105]]){Zt(e,t,n,185,115,10,"#3f7a34"),Zt(e,t+12,n+10,161,18,6,"#58994a");for(let i of[55,120])Zt(e,t+i,n,10,115,2,"#e8d8a0");Zt(e,t,n+55,185,10,2,"#e8d8a0")}Zt(e,190,60,75,55,8,"#c8201c")});sn("melon",420,300,e=>{Zt(e,60,240,300,56,12,"#8a2418"),Te(e,210,150,150,110,"#1f6b34");for(let t of[110,62,18])e.strokeStyle="#3f9a50",e.lineWidth=12,e.beginPath(),e.ellipse(210,150,t,104,0,0,Math.PI*2),e.stroke();yn(e,[[210,100],[262,150],[210,200],[158,150]],"#c8201c"),e.fillStyle="#ffe27a",e.textAlign="center",e.font=`700 44px ${Ne}`,e.fillText("Lộc",210,166)});sn("firecrackers",220,640,e=>{Zt(e,106,0,8,520,3,"#6a4a2a");for(let t=70;t<510;t+=36)for(let n of[-1,1])e.save(),e.translate(110,t),e.rotate(n*.7),Zt(e,n>0?6:-76,-13,70,26,8,"#d81f1f"),Zt(e,n>0?62:-76,-13,14,26,4,"#f0c050"),e.restore();Te(e,110,565,66,66,"#d81f1f"),e.fillStyle="#ffe27a",e.textAlign="center",e.font=`700 70px ${Ne}`,e.fillText("Tết",110,590)});function pd(e,t){Zt(e,20,10,140,580,10,"#c8201c"),e.strokeStyle="#f0c050",e.lineWidth=6,e.strokeRect(32,22,116,556),e.fillStyle="#ffe27a",e.textAlign="center",e.font=`700 54px ${Ne}`,t.split(" ").forEach((n,i)=>e.fillText(n,90,100+i*92))}sn("coupletLeft",180,600,e=>pd(e,"Tết đến gia đình sum họp"));sn("coupletRight",180,600,e=>pd(e,"Xuân về con cháu bình an"));sn("tetKids",460,500,e=>{lr(e,140,495,1.6,"#d81f1f","#fbe3b0","#f0c050"),lr(e,320,495,1.45,"#f0b020","#b3261e","#d81f1f")});sn("wave",1400,240,e=>{e.fillStyle="#4f93b8",e.beginPath(),e.moveTo(0,240),e.lineTo(0,130);for(let t=0;t<1400;t+=175)e.bezierCurveTo(t+50,40,t+125,40,t+175,130);e.lineTo(1400,240),e.fill();for(let t=0;t<1400;t+=175)hn(e,[[t+40,85],[t+88,40],[t+136,85]],14,"#e8f8ff"),hn(e,[[t+60,175],[t+100,145],[t+150,178]],8,"#8cc4dc")});sn("lighthouse",360,700,e=>{Te(e,180,690,175,70,"#6a5a58"),yn(e,[[110,650],[140,190],[220,190],[250,650]],"#faf4e8");for(let t of[260,400,540])yn(e,[[135-(t-190)*.065,t],[225+(t-190)*.065,t],[229+(t-190)*.065,t+62],[131-(t-190)*.065,t+62]],"#d23a2e");Zt(e,120,172,120,24,6,"#333a48"),Zt(e,140,100,80,74,6,"#ffe27a"),Zt(e,177,100,6,74,1,"#333a48"),yn(e,[[125,104],[180,40],[235,104]],"#d23a2e")});sn("boat",520,480,e=>{Zt(e,252,40,12,340,4,"#6b3f28"),yn(e,[[270,50],[270,350],[480,350]],"#fbf3e2"),yn(e,[[246,90],[246,350],[80,350]],"#f2825a"),yn(e,[[262,34],[330,54],[262,76]],"#d23a2e"),yn(e,[[40,372],[490,372],[420,460],[120,460]],"#8a4a2c"),Zt(e,40,372,450,20,6,"#c8844c")});sn("palm",560,700,e=>{hn(e,[[230,700],[330,460],[280,230]],42,"#8a5a34");for(let t=660;t>270;t-=42)hn(e,[[245+(660-t)*.12,t],[270+(660-t)*.08,t+10],[300+(660-t)*.05,t]],5,"#6a4224");for(let[t,n,i,s]of[[150,80,40,260],[160,190,70,400],[240,40,150,70],[360,40,470,90],[440,140,540,290],[390,230,450,420]])e.fillStyle="#2f7a4a",e.beginPath(),e.moveTo(280,225),e.quadraticCurveTo(t,n,i,s),e.quadraticCurveTo(t+20,n+90,280,245),e.fill(),hn(e,[[280,232],[t+10,n+38],[i,s]],5,"#56a066");for(let[t,n]of[[255,258],[305,262],[282,285]])Te(e,t,n,28,30,"#7a4a28")});sn("umbrella",480,460,e=>{Zt(e,232,120,14,340,4,"#8a5a34");let t=["#ef5a5a","#fff4dc"];for(let n=0;n<6;n++)e.fillStyle=t[n%2],e.beginPath(),e.moveTo(240,40),e.lineTo(20+n*73.3,200),e.quadraticCurveTo(57+n*73.3,160,93.3+n*73.3,200),e.fill();Zt(e,90,420,300,34,8,"#3fa8a0")});sn("shells",560,200,e=>{let t=[];for(let n=0;n<10;n++){let i=-Math.PI/2+n*Math.PI/5,s=n%2?34:85;t.push([110+Math.cos(i)*s,120+Math.sin(i)*s])}yn(e,t,"#f08a4a");for(let[n,i,s]of[[300,1,"#f8c8c0"],[440,.75,"#fbe8c8"]]){e.fillStyle=s,e.beginPath(),e.arc(n,195,90*i,Math.PI,0),e.fill();for(let r=1;r<6;r++)hn(e,[[n,195],[n,190],[n-Math.cos(r*Math.PI/6)*82*i,195-Math.sin(r*Math.PI/6)*82*i]],4,"#d8988c")}});sn("couple",420,500,e=>{lr(e,140,495,1.65,"#fbfbf8","#3a5a8a"),lr(e,280,495,1.5,"#ef6f8f","#ef6f8f")});sn("gulls",500,200,e=>{for(let[t,n,i]of[[100,120,1],[270,60,1.25],[420,130,.8]])hn(e,[[t-60*i,n],[t-28*i,n-40*i],[t,n]],10*i,"#fdfdfd"),hn(e,[[t,n],[t+28*i,n-40*i],[t+60*i,n]],10*i,"#fdfdfd")});var hr=5,_n=()=>(hr=hr*16807%2147483647)/2147483647;function Ye(e,t,n,i){if(Array.isArray(n)){let[s,r,o,a]=i,l=e.createLinearGradient(s,r,o,a);n.forEach((c,h)=>l.addColorStop(h/(n.length-1),c)),e.fillStyle=l}else e.fillStyle=n;e.fill(new Path2D(t))}function Ce(e,t,n,i){e.strokeStyle=n,e.lineWidth=i,e.lineCap="round",e.stroke(new Path2D(t))}function je(e,t,n,i,s,r,o=0){e.fillStyle=r,e.beginPath(),e.ellipse(t,n,i,s,o,0,Math.PI*2),e.fill()}function Ko(e,t,n,i,s){let r=e.createRadialGradient(t,n,0,t,n,i);r.addColorStop(0,s),r.addColorStop(1,s.replace(/[\d.]+\)$/,"0)")),e.fillStyle=r,e.fillRect(t-i,n-i,i*2,i*2)}function Cl(e,t,n,i,s,r,o,a){e.save(),e.translate(t,n),e.rotate(r);let l=e.createLinearGradient(0,0,0,-i);l.addColorStop(0,o),l.addColorStop(1,a),e.fillStyle=l,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-s,-i*.25,-s*.8,-i*.8,0,-i),e.bezierCurveTo(s*.8,-i*.8,s,-i*.25,0,0),e.fill(),e.strokeStyle="rgba(190,60,100,.28)",e.lineWidth=1;for(let c of[-.35,0,.35])e.beginPath(),e.moveTo(0,-4),e.quadraticCurveTo(c*s,-i*.5,c*s*.35,-i*.86),e.stroke();e.restore()}function Cf(e,t,n,i,s,r="#5d8a48"){e.save(),e.translate(t,n),e.rotate(s);let o=e.createLinearGradient(-i*.3,0,i*.3,-i);o.addColorStop(0,Nn(r,"dark",.3)),o.addColorStop(1,Nn(r,"light",.3)),e.fillStyle=o,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-i*.42,-i*.55,0,-i),e.quadraticCurveTo(i*.42,-i*.55,0,0),e.fill(),e.strokeStyle="rgba(240,250,210,.5)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-3),e.quadraticCurveTo(i*.05,-i*.5,0,-i*.88),e.stroke(),e.restore()}function Pl(e,t,n,i){for(let s of[-1.45,1.45,-1.05,1.05])Cl(e,t,n+12*i,78*i,25*i,s,"#fbe3ea","#e0668f");for(let s of[-.72,.72,-.2,.2])Cl(e,t,n+8*i,92*i,27*i,s,"#fff0f2","#ea7ba2");je(e,t,n-20*i,22*i,12*i,"#e9c23c");for(let s=0;s<18;s++)je(e,t+(_n()-.5)*46*i,n-26*i+(_n()-.5)*16*i,2.6*i,2.6*i,"#fff0a0");for(let s of[-.95,.95])Cl(e,t+s*8*i,n+14*i,62*i,25*i,s,"#fff6f6","#ee8fb0");Cl(e,t,n+18*i,54*i,28*i,0,"#fffaf8","#f2a0bc")}function Wg(e,t,n,i){je(e,t,n,i,i,"#8e1330");for(let s=0;s<4;s++){let r=i*(1-s*.22),o=6-s;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+s*.7,c=t+Math.cos(l)*r*.45,h=n+Math.sin(l)*r*.45,f=e.createRadialGradient(t,n,r*.1,c,h,r*.75);f.addColorStop(0,"#90152f"),f.addColorStop(1,["#d12f4c","#de4560","#ea6178","#f48896"][s]),je(e,c,h,r*.55,r*.45,f,l+Math.PI/2),e.strokeStyle="rgba(255,210,215,.55)",e.lineWidth=Math.max(1,i*.035),e.beginPath(),e.ellipse(c,h,r*.55,r*.45,l+Math.PI/2,l-2.4,l-.7),e.stroke()}}je(e,t,n,i*.13,i*.11,"#8e1330")}function Xg(e,t,n,i,s){let r=i-n,o=`M ${t-s*.28} ${n} C ${t-s*.18} ${n+r*.2} ${t-s*.62} ${n+r*.42} ${t-s*.46} ${n+r*.74} C ${t-s*.4} ${n+r*.9} ${t-s*.28} ${i} ${t-s*.24} ${i} L ${t+s*.24} ${i} C ${t+s*.28} ${i} ${t+s*.4} ${n+r*.9} ${t+s*.46} ${n+r*.74} C ${t+s*.62} ${n+r*.42} ${t+s*.18} ${n+r*.2} ${t+s*.28} ${n} Z`;Ye(e,o,["#b9c8cc","#ffffff","#f2efe6","#c3beb2"],[t-s/2,0,t+s/2,0]);for(let a of[.46,.8])Ce(e,`M ${t-s*.43} ${n+r*a} Q ${t} ${n+r*(a+.07)} ${t+s*.43} ${n+r*a}`,"#d4af5a",4);for(let a=-2;a<=2;a++)for(let l=0;l<5;l++)je(e,t+a*s*.14+Math.cos(l*1.26)*6,n+r*.63+Math.sin(l*1.26)*6,4.5,4.5,"#5f89b8");je(e,t,n,s*.3,8,"#d9c48c"),Ce(e,`M ${t-s*.28} ${n+r*.3} Q ${t-s*.38} ${n+r*.55} ${t-s*.28} ${n+r*.82}`,"rgba(255,255,255,.9)",7)}_i.vase=e=>{hr=41;for(let[t,n]of[[80,190],[320,205],[130,105],[275,115],[200,170]])Ce(e,`M 200 372 Q ${(t+200)/2} ${n+130} ${t} ${n+12}`,"#5b7d3e",6);for(let[t,n,i,s]of[[165,330,-1.1,110],[235,330,1.1,115],[180,300,-.5,100],[225,295,.55,105],[200,330,.05,150]])Cf(e,t,n,s,i);for(let[t,n,i]of[[130,105,.8],[275,115,.85],[80,190,.72],[320,205,.7],[200,170,1.05]])Pl(e,t,n,i);Xg(e,200,342,496,190)};_i.lotus=e=>{hr=43;for(let[t,n,i]of[[200,455,190],[90,430,95],[315,440,90]]){let s=e.createRadialGradient(t,n-8,4,t,n,i);s.addColorStop(0,"#7db572"),s.addColorStop(1,"#256048"),je(e,t,n,i,i*.22,s);for(let r=0;r<11;r++)Ce(e,`M ${t} ${n} L ${t+Math.cos(r*.57)*i*.92} ${n+Math.sin(r*.57)*i*.2}`,"rgba(220,245,200,.4)",1.5)}Ce(e,"M 200 455 Q 188 370 200 285","#4f7a3a",9),Ce(e,"M 190 455 Q 110 420 92 345","#4f7a3a",7),Ce(e,"M 212 455 Q 300 420 318 335","#4f7a3a",7),Pl(e,200,262,1.7),Pl(e,92,335,.82),Pl(e,318,325,.95)};_i.roses=e=>{hr=47;let t=[[105,165],[200,92],[297,152],[150,238],[255,232],[82,265],[322,262],[205,172]];for(let[n,i]of t)Ce(e,`M 200 372 Q ${(n+200)/2} ${i+80} ${n} ${i}`,"#4f7a3a",6);for(let n=0;n<42;n++)Cf(e,200+(_n()-.5)*250,190+_n()*160,38+_n()*22,(_n()-.5)*3.6);for(let[n,i]of t)Wg(e,n,i,40+_n()*7);for(let n=0;n<40;n++)je(e,200+(_n()-.5)*300,90+_n()*220,4,4,"#fffaf0");Ye(e,"M 115 345 L 285 345 L 232 498 L 168 498 Z",["#e8cfa8","#fff3de","#d8b88c"],[115,0,285,0]),Ye(e,"M 115 345 L 160 345 L 190 498 L 168 498 Z","rgba(160,100,60,.18)"),Ye(e,"M 148 398 L 252 398 L 246 420 L 154 420 Z","#b32a40"),Ye(e,"M 200 409 C 150 375 140 440 200 413 C 260 440 250 375 200 409 Z","#c9354c"),Ce(e,"M 195 412 L 176 458 M 205 412 L 226 452","#b32a40",8)};_i.books=e=>{[["#8a2f3b",438,36,262],["#2f5d7c",404,252,244],["#3f7a4a",372,32,232],["#c08a2c",340,56,210]].forEach(([n,i,s,r],o)=>{let a=o===1?48:s,l=o===1?244:r;Ye(e,`M ${a} ${i} h ${l} q 8 17 0 34 h ${-l} q -12 -17 0 -34 Z`,[Nn(n,"light",.3),n,Nn(n,"dark",.35)],[0,i,0,i+34]),Ye(e,`M ${a+20} ${i+6} h ${l-24} v 22 h ${-(l-24)} Z`,["#fff8e6","#e8d9b0"],[0,i,0,i+30]);for(let c=i+10;c<i+28;c+=4)Ce(e,`M ${a+22} ${c} h ${l-30}`,"rgba(150,120,70,.35)",1);Ce(e,`M ${a+8} ${i+4} v 26 M ${a+15} ${i+4} v 26`,"#e8c45a",3)}),Ye(e,"M 290 496 q 0 -18 47 -18 q 47 0 47 18 Z",["#c89048","#6a4220"],[290,0,384,0]),Ye(e,"M 330 480 h 14 v -42 h -14 Z","#8a5a2c");let t=e.createRadialGradient(312,325,8,337,355,74);t.addColorStop(0,"#b9e6f4"),t.addColorStop(.55,"#3f9cc8"),t.addColorStop(1,"#14486e"),je(e,337,355,62,62,t),Ye(e,"M 296 322 q 22 -26 46 -14 q 4 18 -16 22 q 12 14 -6 24 q -26 2 -24 -32 Z","#7cb264"),Ye(e,"M 348 354 q 26 -10 38 8 q -6 30 -26 40 q -18 -14 -12 -48 Z","#8cbc66"),Ce(e,"M 275 355 Q 337 380 399 355 M 337 293 Q 305 355 337 417","rgba(255,255,255,.4)",1.5),Ce(e,"M 382 308 A 66 66 0 0 1 337 421","#c99c40",7),je(e,312,328,15,9,"rgba(255,255,255,.6)",-.7),je(e,150,318,24,22,"#c8303c"),je(e,142,310,8,6,"rgba(255,220,210,.8)",-.6),Ce(e,"M 150 298 q 4 -14 14 -18","#5a3a20",4),Cf(e,156,294,24,1.2)};xs.figure=[400,700];_i.figure=e=>{let t=["#4a2c24","#2a1714","#1c0f10"],n=["#ffe3cf","#f6cbb0"],i=["#ffffff","#fdf8f2","#e4dbe6"];Ye(e,"M 205 42 C 142 38 126 100 132 158 C 136 220 108 270 130 320 C 150 342 176 318 182 296 L 250 250 C 282 214 272 160 272 130 C 272 76 250 44 205 42 Z",t,[130,40,280,320]),Ye(e,"M 168 470 C 150 540 134 600 128 650 L 196 658 L 204 520 L 222 656 L 286 646 C 272 590 258 520 240 468 Z",["#ffffff","#d9d2e0"],[128,0,290,0]);for(let s of[160,248])Ye(e,`M ${s-18} 654 q 20 -8 36 2 q 8 18 -4 22 h -30 q -12 -8 -2 -24 Z`,["#fbf0dc","#c9a878"],[s-20,650,s+20,680]);Ye(e,"M 188 188 L 218 188 L 220 214 L 238 224 C 258 232 262 262 252 292 C 242 318 236 330 238 352 C 244 400 272 470 296 598 C 244 624 160 626 106 600 C 132 478 164 404 168 352 C 168 328 158 316 152 290 C 144 258 150 232 170 224 L 188 214 Z",i,[110,200,300,610]),Ce(e,"M 204 224 Q 232 244 242 272","#e7c978",3),Ce(e,"M 188 214 Q 204 222 218 214","#d9c48c",5);for(let s of["M 178 346 Q 172 440 134 590","M 224 348 Q 240 450 270 588","M 204 410 Q 196 470 192 520","M 170 340 Q 204 356 238 342"])Ce(e,s,"rgba(150,130,175,.3)",5);for(let[s,r]of[[145,570],[165,548],[132,596],[258,576],[275,592],[246,550]]){for(let o=0;o<5;o++)je(e,s+Math.cos(o*1.26)*7,r+Math.sin(o*1.26)*7,5,5,"rgba(236,140,170,.75)");je(e,s,r,3.5,3.5,"#e8b84a")}Ce(e,"M 62 78 L 124 242","#9a6a34",7),Ce(e,"M 62 78 L 70 99","#f3ead4",8),Ye(e,"M 170 228 C 142 240 126 268 108 250 L 108 228 C 118 220 134 226 142 232 C 152 218 164 216 176 220 Z",i,[108,220,176,260]),Ce(e,"M 168 234 Q 140 262 112 246","rgba(150,130,175,.35)",4),je(e,112,236,12,14,n[1],-.4),Ye(e,"M 236 226 C 262 244 276 288 272 322 C 268 342 240 338 212 330 L 214 308 C 232 308 246 310 248 304 C 246 280 238 262 226 250 Z",i,[212,230,276,340]),Ye(e,"M 160 282 L 236 268 L 248 326 L 172 342 Z",["#a8455a","#6e2238"],[160,270,248,340]),Ye(e,"M 168 288 L 230 277 L 239 319 L 177 331 Z","rgba(255,230,200,.18)"),Ce(e,"M 172 342 L 248 326","#f6ecd2",6),je(e,214,322,17,11,n[0],-.2);for(let s=0;s<3;s++)Ce(e,`M ${200+s*6} ${316+s*5} h -14`,n[1],5);Ye(e,"M 190 172 h 28 v 34 q -14 10 -28 0 Z",n[1]),Ye(e,"M 204 66 C 170 66 160 94 162 124 C 164 158 186 188 205 190 C 226 188 248 160 248 124 C 248 90 238 66 204 66 Z",n,[170,70,250,190]),Ko(e,180,146,17,"rgba(240,110,110,.45)"),Ko(e,230,146,17,"rgba(240,110,110,.45)");for(let s of[186,224])je(e,s,128,9,6.5,"#fff"),je(e,s,129,5.5,6,"#4a2a20"),je(e,s+2,126,2,2,"#fff"),Ce(e,`M ${s-11} 124 Q ${s} 116 ${s+11} 123`,"#2a1410",3),Ce(e,`M ${s-11} 111 Q ${s} 105 ${s+11} 110`,"#5a3428",2.5);Ce(e,"M 204 134 q -4 14 3 17","rgba(180,110,90,.7)",2.5),Ye(e,"M 190 163 q 8 -6 15 -1 q 7 -5 15 1 q -6 13 -15 13 q -9 0 -15 -13 Z",["#e2606c","#b83a50"],[0,160,0,176]),Ce(e,"M 192 163 q 13 5 26 0","#8e2438",1.5),Ye(e,"M 204 52 C 164 54 150 94 156 150 C 162 124 170 108 178 100 C 200 98 222 86 232 68 C 236 90 246 104 254 118 C 262 160 258 196 272 226 C 280 160 276 56 204 52 Z",t,[160,50,272,200]),Ye(e,"M 160 120 C 146 170 158 220 140 276 C 168 262 176 226 172 196 C 164 170 162 150 166 128 Z",t,[140,120,180,270]),Ce(e,"M 190 64 Q 164 84 164 120 M 214 60 Q 244 74 250 108","rgba(255,205,170,.28)",4);for(let s=0;s<5;s++)je(e,246+Math.cos(s*1.26)*10,84+Math.sin(s*1.26)*10,8,8,"#fff4f6");je(e,246,84,6,6,"#f0b83c")};function fs(e,t,n,i,s,r,o){let a=e.createLinearGradient(t,n,t,n+s);a.addColorStop(0,r),a.addColorStop(1,o),e.fillStyle=a,e.fillRect(t,n,i,s);for(let l=0;l<i*s/900;l++)e.fillStyle=_n()>.5?"rgba(70,35,10,.16)":"rgba(255,225,180,.14)",e.fillRect(t+_n()*Math.max(1,i-40),n+_n()*s,Math.min(i,20+_n()*40),1.5)}we.teacher=(e,t)=>{hr=53;let n=e.createLinearGradient(0,70,0,960);n.addColorStop(0,"#fdf6e8"),n.addColorStop(1,"#f1e0c2"),e.fillStyle=n,e.fillRect(70,70,790,890),fs(e,70,720,790,240,"#d8ac78","#b88450");for(let r=150;r<860;r+=90)Ce(e,`M ${r} 728 v 230`,"rgba(110,70,30,.35)",3);fs(e,70,708,790,22,"#a8703e","#7c4c26"),fs(e,84,226,220,440,"#c08a52","#8a5a30");let i=e.createLinearGradient(0,240,0,650);i.addColorStop(0,"#9fd4ee"),i.addColorStop(1,"#fdeccb"),e.fillStyle=i,e.fillRect(100,242,188,408),e.save(),e.beginPath(),e.rect(100,242,188,408),e.clip(),Ko(e,240,300,150,"rgba(255,240,190,.9)"),Ce(e,"M 288 640 Q 230 520 190 380 M 238 500 Q 170 460 124 470","#7a4a2c",9);for(let r=0;r<520;r++){let o=[[190,380],[124,470],[250,470],[170,580],[260,590],[130,620]][r%6],a=o[0]+(_n()-.5)*100,l=o[1]+(_n()-.5)*80;je(e,a,l,4+_n()*6,3+_n()*4,["#e23a2c","#f2643a","#6f9c4e","#c9281e","#8cb860"][r%5],_n()*3)}Ye(e,"M 100 242 L 188 242 L 100 420 Z","rgba(255,255,255,.22)"),e.restore(),fs(e,189,242,10,408,"#c08a52","#8a5a30"),fs(e,100,440,188,10,"#c08a52","#8a5a30"),fs(e,72,656,244,24,"#d09a60","#8a5a30"),Ye(e,"M 72 214 C 150 220 130 330 88 380 C 120 470 96 560 78 650 L 72 650 Z",["#e8869a","#f7b8c4"],[72,0,130,0]),e.save(),e.shadowColor="rgba(80,45,20,.4)",e.shadowBlur=22,e.shadowOffsetY=12,fs(e,322,246,540,372,"#c8925a","#86542a"),e.restore();let s=e.createLinearGradient(342,266,842,598);s.addColorStop(0,"#2f6650"),s.addColorStop(.5,"#1f4c3c"),s.addColorStop(1,"#163a2e"),e.fillStyle=s,e.fillRect(342,266,500,332);for(let r=0;r<26;r++)Ko(e,360+_n()*460,290+_n()*290,20+_n()*50,"rgba(255,255,255,.05)");e.textAlign="center",e.fillStyle="#fdf6dc",Yi(e,t.cover,592,352,460,52,Ne,"italic 700"),Ce(e,"M 470 374 Q 592 392 714 372","#f4d675",3),e.font=`italic 400 22px ${Ne}`,e.fillStyle="#e9f2e4",e.fillText("“Một chữ cũng là thầy, nửa chữ cũng là thầy”",592,428),e.font=`500 20px ${p0}`,e.fillText("Chào mừng ngày Nhà giáo Việt Nam 20-11",592,474);for(let[r,o,a]of[[390,545,1],[795,540,.8]])for(let l=0;l<5;l++)je(e,r+Math.cos(l*1.26)*17*a,o+Math.sin(l*1.26)*17*a,14*a,9*a,"rgba(255,190,200,.55)",l*1.26);fs(e,330,614,524,16,"#d8a468","#8a5a30");for(let[r,o]of[[380,"#fff"],[430,"#ffd84a"],[470,"#ff9aa8"]])e.fillStyle=o,e.fillRect(r,606,32,8);je(e,200,150,52,52,"#9a6636"),je(e,200,150,42,42,"#fffaf0"),Ce(e,"M 200 150 v -28 M 200 150 l 20 10","#4a2a1a",5),Ye(e,"M 690 238 l 34 -26 l 6 18 l 30 -30 l -10 34 l 26 4 Z",["#f6d67a","#c8982c"],[690,200,780,240]),Ko(e,120,120,420,"rgba(255,236,180,.35)")};Fe.teacher=e=>{hr=57,fs(e,60,60,1280,880,"#f0d8b0","#e2c08c");for(let t=60;t<=940;t+=80){Ce(e,`M 60 ${t} H 1340`,"rgba(130,90,45,.35)",2.5);for(let n=60+t/80%3*140;n<1340;n+=420)Ce(e,`M ${n} ${t} v ${Math.min(80,940-t)}`,"rgba(130,90,45,.35)",2)}e.strokeStyle="#d4b26a",e.lineWidth=6,e.strokeRect(78,78,1244,844)};var Us=3,ae=()=>(Us=Us*16807%2147483647)/2147483647,Le=(e,t,n,i)=>{xs[e]=[t,n],_i[e]=s=>{Us=13+e.length*91,s.lineJoin=s.lineCap="round",i(s,t,n),/^(dl|ho)[A-Z]/.test(e)&&qg(s,t,n)}};function qg(e,t,n){let i=new Path2D;i.rect(40,0,t-80,n);for(let s=n-20,r=0;s>-40;s-=46,r++){let o=r===0?26:r===1?8:0;i.ellipse(42+o,s,38,32,0,0,Math.PI*2),i.closePath(),i.ellipse(t-42-o,s,38,32,0,0,Math.PI*2),i.closePath()}e.globalCompositeOperation="destination-in",e.fillStyle="#000",e.fill(i,"nonzero"),e.globalCompositeOperation="source-over"}var $g="rgba(52,34,40,.75)";function J(e,t,n,i=1.6,s=$g){let r=typeof t=="string"?new Path2D(t):t;n&&(e.fillStyle=n,e.fill(r)),i&&(e.strokeStyle=s,e.lineWidth=i,e.stroke(r))}function Nt(e,t,n,...i){let s=e.createLinearGradient(0,t,0,n);return i.forEach((r,o)=>s.addColorStop(o/(i.length-1),r)),s}function Bt(e,t,n,i,s,r,o=0){e.fillStyle=r,e.beginPath(),e.ellipse(t,n,i,s,o,0,Math.PI*2),e.fill()}function ro(e,t,n,i,s=0){let r=[["#2f6b45","#163f2e"],["#3f7d4a","#1d4a33"],["#55904e","#28583a"]][s%3];e.fillStyle="#5a3a24",e.fillRect(t-i*.03,n-i*.12,i*.06,i*.12);for(let o=0;o<6;o++){let a=n-i*(.08+o*.145),l=i*(.24-o*.034),c=new Path2D;c.moveTo(t,a-i*.24);for(let f=1;f<=4;f++)c.lineTo(t+l*(f/4)+(f%2?2:-2),a-i*.24+i*.24*(f/4));for(let f=6;f>=0;f--)c.lineTo(t-l+l*2*f/6,a+(f%2?-i*.025:i*.02));c.closePath();let h=e.createLinearGradient(t-l,0,t+l,0);h.addColorStop(0,Nn(r[0],"light",.25)),h.addColorStop(.5,r[0]),h.addColorStop(1,r[1]),J(e,c,h,.9)}}function fn(e,t,n,i,s,r,o,a){for(let l=0;l<o;l++){let c=ae()*6.28,h=Math.sqrt(ae()),f=t+Math.cos(c)*i*h,u=n+Math.sin(c)*s*h,p=a*(.6+ae()*.7),_=r[l%r.length];for(let x=0;x<5;x++)Bt(e,f+Math.cos(x*1.256)*p*.55,u+Math.sin(x*1.256)*p*.55,p*.5,p*.5,x>2?Nn(_,"dark",.12):_);Bt(e,f,u,p*.26,p*.26,"#ffe27a")}}function Il(e,t,n,i,s){Bt(e,t,n,i,i*.92,Nn(s,"dark",.4));for(let r=0;r<26;r++){let o=ae()*6.28,a=Math.sqrt(ae())*i*.86,l=t+Math.cos(o)*a,c=n+Math.sin(o)*a*.92,h=i*.2,f=Nn(s,a<i*.5&&c<n?"light":"dark",ae()*.35);for(let u=0;u<4;u++)Bt(e,l+Math.cos(u*1.57)*h*.6,c+Math.sin(u*1.57)*h*.6,h*.55,h*.55,f);Bt(e,l,c,h*.2,h*.2,"#fff6d0")}}function si(e,t,n,i,s,r,o=13){for(let a=0;a<r;a++){let l=ae()*6.28,c=Math.sqrt(ae());Bt(e,t+Math.cos(l)*i*c,n+Math.sin(l)*s*c,o*(.6+ae()*.6),o*.36,["#3c7a3e","#57994a","#79b45a","#2c6038"][a%4],ae()*6.28)}}function Ll(e,t,n,i,s){let r=new Path2D;r.moveTo(6,t);let o=6,a=n(0);r.lineTo(o,a);for(let l=1;l<=i;l++){let c=6+(e-12)*l/i,h=n(l/i);r.bezierCurveTo(o+(c-o)*.05,Math.min(a,h)-s,c-(c-o)*.05,Math.min(a,h)-s,c,h),o=c,a=h}return r.lineTo(e-6,t),r.closePath(),r}Le("dlSky",1400,680,(e,t,n)=>{let i=Ll(t,n,s=>250-Math.sin(s*Math.PI)*175,15,46);e.save(),e.clip(i),e.fillStyle=Nt(e,0,n,"#4f9fe0","#a8d8f4","#fdf0d0","#f6d8b0"),e.fillRect(0,0,t,n);for(let[s,r,o]of[[180,190,1.2],[420,90,1],[760,70,1.3],[1080,130,1.1],[1260,230,1],[620,180,.8]]){for(let[a,l,c]of[[0,0,42],[46,-20,50],[96,-4,42],[48,14,46]])Bt(e,s+a*o,r+l*o,c*o,c*.62*o,"rgba(255,255,255,.92)");Bt(e,s+46*o,r+24*o,70*o,14*o,"rgba(150,180,215,.35)")}J(e,"M0 400 C120 330 220 300 320 340 C440 220 540 160 640 250 C700 300 730 250 800 190 C900 110 1000 250 1080 290 C1200 260 1320 330 1400 350 L1400 680 L0 680Z",Nt(e,130,520,"#6a88b8","#7fa8a0","#8ab87a"),1.5),J(e,"M0 450 C200 380 360 420 520 390 C700 330 900 360 1060 400 C1200 380 1300 400 1400 430 L1400 680 L0 680Z",Nt(e,360,600,"#8fbf6a","#4f8f4e"),1.5);for(let s=0;s<150;s++)ro(e,ae()*1400,440+ae()*110,34+ae()*34,s);e.font=`900 66px ${Ne}`,e.textAlign="center",e.lineWidth=9,e.strokeStyle="#35603c",e.strokeText("LANGBIANG",1e3,300),e.fillStyle="#fffdf4",e.fillText("LANGBIANG",1e3,300),e.restore()});Le("dlHills",1400,520,(e,t,n)=>{let i=Ll(t,n,r=>250-Math.abs(r-.5)*330,13,26);e.save(),e.clip(i),e.fillStyle=Nt(e,60,n,"#a9cf6c","#6ba651","#3c7a42"),e.fillRect(0,0,t,n);for(let r=0;r<16;r++)e.strokeStyle=r%2?"rgba(40,96,52,.55)":"rgba(205,232,130,.6)",e.lineWidth=7,e.beginPath(),e.moveTo(-20,300+r*20),e.bezierCurveTo(350,180+r*22,900,380+r*14,1420,220+r*20),e.stroke();for(let r=0;r<46;r++){let o=r%2;ro(e,o?ae()*420:1e3+ae()*400,330+ae()*180,90+ae()*80,r)}e.restore();let s=Nt(e,210,400,"#ffe37a","#f2a420","#c86c14");for(let r=-4;r<=4;r++)e.save(),e.translate(650,400),e.rotate(r*.2),J(e,"M-34 0 C-60 -70 -40 -140 0 -186 C40 -140 60 -70 34 0Z",s,2),J(e,"M0 0 L0 -176",null,1.4,"rgba(140,70,10,.6)"),e.restore();J(e,"M520 400 H780 L764 440 H536Z","#fff3da",2);for(let r=552;r<760;r+=34)J(e,`M${r} 408 h18 v28 h-18Z`,"#6f98b4",1);J(e,"M900 430 C840 360 860 250 930 206 C1000 250 1020 360 960 430Z",Nt(e,206,430,"#e6fbe0","#86cf9a","#3f8f72"),2);for(let r of["M930 206 C900 290 900 370 915 430","M930 206 C960 290 960 370 945 430","M872 330 Q930 350 990 330","M884 278 Q930 296 978 278","M872 386 Q930 404 990 386"])J(e,r,null,1.5,"rgba(255,255,255,.75)")});Le("dlChurch",1400,620,(e,t,n)=>{let i=new Path2D("M6 620 L6 200 C60 150 120 190 150 230 C230 260 300 330 420 400 C560 470 800 480 960 430 C1100 380 1180 300 1240 250 C1290 200 1340 190 1394 220 L1394 620Z");e.save(),e.clip(i),e.fillStyle=Nt(e,180,n,"#7fb05c","#4b8a4a","#2a5f3c"),e.fillRect(0,0,t,n),e.restore();for(let r=0;r<26;r++)ro(e,30+ae()*330,400+ae()*190,170+ae()*130,r);for(let r=0;r<22;r++)ro(e,1080+ae()*300,410+ae()*190,150+ae()*140,r+1);let s=Nt(e,180,600,"#f8b896","#e88a6c","#c9664e");J(e,"M390 600 V380 L440 340 L490 380 V600Z",s,2),J(e,"M560 600 V380 L610 340 L660 380 V600Z",s,2),J(e,"M470 600 V240 H580 V600Z",Nt(e,240,600,"#fcc6a6","#ee9878","#d4725a"),2),J(e,"M458 244 L525 40 L592 244Z",Nt(e,40,244,"#b65a4a","#8a3a34"),2),J(e,"M525 40 V6 M512 18 H538",null,5,"#5a3a30");for(let[r,o,a,l]of[[506,280,38,70],[506,480,38,120],[420,430,34,70],[596,430,34,70]])J(e,`M${r} ${o+l} V${o+a/2} A${a/2} ${a/2} 0 0 1 ${r+a} ${o+a/2} V${o+l}Z`,Nt(e,o,o+l,"#8fc7e8","#3f6a9c"),2,"#fff2e0");Bt(e,525,402,26,26,"#fff4e0"),Bt(e,525,402,20,20,"#5f8fc0"),J(e,"M525 384 V420 M507 402 H543",null,2.4,"#fff4e0"),J(e,"M150 600 V440 H400 V600Z",Nt(e,440,600,"#ffe6a0","#f2bf5c"),2),J(e,"M130 446 L190 380 H370 L420 446Z",Nt(e,380,446,"#d8583c","#a63a2c"),2);for(let r=166;r<380;r+=54)J(e,`M${r} 590 V530 A20 20 0 0 1 ${r+40} 530 V590Z`,"#8a5a3c",1.6),J(e,`M${r+6} 462 h28 v34 h-28Z`,"#a8d4ea",1.6);fn(e,60,420,70,60,["#f7a8c0","#f48fb1","#fbd0dc"],80,13),fn(e,1330,360,70,80,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),fn(e,1210,520,90,50,["#f29cb6","#fbd0dc"],80,12)});Le("dlTown",1400,420,(e,t)=>{J(e,"M6 420 V250 C80 210 160 260 240 300 C420 330 960 330 1120 300 C1220 250 1320 220 1394 250 V420Z",Nt(e,220,420,"#86b860","#3f7c42"),0);for(let i=0;i<10;i++)ro(e,20+ae()*180,400,130+ae()*110,i),ro(e,1210+ae()*170,400,130+ae()*110,i);let n=Nt(e,90,240,"#f2604a","#d83a30","#a82420");J(e,"M300 400 V226 H1100 V400Z",Nt(e,226,400,"#fff2cc","#f6cf80"),2),J(e,"M270 232 L320 168 H1080 L1130 232Z",n,2);for(let i of[430,700,970]){J(e,`M${i-116} 240 L${i} 70 L${i+116} 240Z`,n,2.4),J(e,`M${i-84} 236 L${i} 112 L${i+84} 236Z`,Nt(e,112,236,"#fff6dc","#f8d890"),1.8);for(let[s,r]of[[-38,"#e8584a"],[-14,"#f4c24a"],[10,"#5aa86a"]])J(e,`M${i+s} 232 V${190-(s===-14?18:0)} h26 V232Z`,r,1.6);J(e,`M${i-44} 400 V310 A44 44 0 0 1 ${i+44} 310 V400Z`,Nt(e,270,400,"#7a4a30","#4a2a1c"),2),J(e,`M${i} 72 V40`,null,3,"#8a3a30")}Bt(e,700,206,21,21,"#fffaf0"),J(e,"M700 206 V192 M700 206 L710 210",null,2.6,"#3a2420");for(let i of[330,540,585,815,860,1050])J(e,`M${i-14} 350 V290 h28 V350Z`,"#8cc4e0",2);e.strokeStyle="rgba(120,24,20,.5)",e.lineWidth=1.4;for(let i=300;i<1110;i+=12)e.beginPath(),e.moveTo(i,176),e.lineTo(i,230),e.stroke();si(e,700,404,420,14,160),fn(e,700,404,420,12,["#f2527a","#fff","#ffd23c","#b07ae0"],110,9),fn(e,90,280,90,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),fn(e,1310,280,80,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13)});Le("dlLake",1300,240,(e,t,n)=>{let i=new Path2D("M6 240 V120 C90 60 170 40 260 62 C420 90 860 92 1040 60 C1140 40 1220 70 1294 120 V240Z");e.save(),e.clip(i),e.fillStyle=Nt(e,40,n,"#cfe9ee","#6fb0c8","#2f6f94"),e.fillRect(0,0,t,n);for(let s of[430,650,870])e.globalAlpha=.35,J(e,`M${s-80} 74 L${s} 190 L${s+80} 74Z`,"#d84a3c",0),e.globalAlpha=1;for(let s=0;s<90;s++)e.fillStyle=`rgba(255,255,255,${.2+ae()*.45})`,e.fillRect(ae()*t,80+ae()*150,20+ae()*60,2.4);e.restore();for(let[s,r]of[[520,1],[760,.85]])e.save(),e.translate(s,150),e.scale(r,r),J(e,"M-50 6 C-40 34 40 34 52 2 C40 -4 30 -14 14 -10 C0 -30 -30 -24 -50 6Z","#fff",1.8),J(e,"M38 4 C60 -8 52 -40 40 -46 C28 -52 22 -38 34 -34",null,8,"#fff"),J(e,"M30 -40 l-14 5 14 3Z","#f08a30",1),e.restore();for(let s of[70,150,1150,1230])si(e,s,130,80,40,90),fn(e,s,118,70,32,["#f48fb1","#ffd23c","#fff"],46,10)});Le("dlFlowers",1400,380,e=>{let t=new Path2D("M6 380 V150 C70 90 150 130 220 220 C330 300 430 318 560 326 H840 C980 318 1080 300 1180 220 C1250 130 1330 90 1394 150 V380Z");J(e,t,Nt(e,120,380,"#5f9c4c","#2c6038"),0);for(let i=0;i<16;i++)si(e,60+i*86,320+Math.sin(i)*14-(Math.abs(i-7.5)>5?90:0),80,56,60,17);for(let[i,s]of[[120,190],[1280,190]])fn(e,i,s,120,100,["#f7a8c0","#f48fb1","#fbd0dc","#ee7fa4"],170,16);let n=["#7a8be8","#b07ae0","#f08ab4","#8ac4f0","#e86a9a","#c4a0f0"];for(let i=0;i<30;i++){let s=40+i*45.5,r=Math.abs(s-700)/700;r<.36||Il(e,s,350-r*70-ae()*46,30+ae()*16,n[i%6])}for(let i=0;i<10;i++){let s=470+i*51;Il(e,s,358,20+ae()*6,n[(i+2)%6])}J(e,"M1060 380 V180 h14 V380Z","#7a4a28",2);for(let[i,s,r]of[[190,1,"Hồ Xuân Hương"],[234,-1,"Vườn Hoa"],[278,1,"Đồi Chè"]])e.save(),e.translate(1067,i),J(e,s>0?"M-66 0 H74 L92 17 L74 34 H-66Z":"M66 0 H-74 L-92 17 L-74 34 H66Z",Nt(e,0,34,"#e0b070","#a86c38"),2),e.fillStyle="#4a2814",e.font=`700 18px ${Ne}`,e.textAlign="center",e.fillText(r,0,24),e.restore();e.font=`900 118px ${Ne}`,e.textAlign="center",e.lineWidth=24,e.strokeStyle="#fffaf0",e.strokeText("ĐÀ LẠT",700,340),e.lineWidth=9,e.strokeStyle="#7a1420",e.strokeText("ĐÀ LẠT",700,340),e.fillStyle=Nt(e,240,345,"#ff8a6a","#e02c34","#b0182a"),e.fillText("ĐÀ LẠT",700,340)});function Dl(e,t,n,i,s){let r=Nn(n,"dark",.14),o="#6a4a44";if(t==="bunny")for(let a of[-1,1])e.save(),e.translate(200+a*52,120),e.rotate(a*.16),J(e,"M-34 40 C-46 -30 -30 -108 0 -108 C30 -108 46 -30 34 40Z",n,5,o),J(e,"M-15 30 C-20 -20 -14 -76 0 -76 C14 -76 20 -20 15 30Z",i,0),e.restore();else for(let a of[-1,1])J(e,`M${200+a*92} 62 a44 44 0 1 0 .1 0Z`,n,5,o),Bt(e,200+a*92,106,23,23,i);J(e,"M200 300 C130 300 104 360 108 420 C112 480 160 492 200 492 C240 492 288 480 292 420 C296 360 270 300 200 300Z",n,5,o);for(let a of[-1,1])J(e,`M${200+a*58} 458 a36 25 0 1 0 .1 0Z`,n,4.5,o);J(e,"M200 100 C110 100 62 160 62 222 C62 294 120 326 200 326 C280 326 338 294 338 222 C338 160 290 100 200 100Z",e.createRadialGradient?(()=>{let a=e.createRadialGradient(165,165,20,200,215,160);return a.addColorStop(0,"#fff"),a.addColorStop(.6,n),a.addColorStop(1,r),a})():n,5,o);for(let a of[-1,1])Bt(e,200+a*58,222,13,16,"#3a2724"),Bt(e,200+a*58+4,215,5,6,"#fff"),Bt(e,200+a*96,256,25,15,i);J(e,"M188 244 q12 -10 24 0 q-3 13 -12 13 q-9 0 -12 -13Z","#e87a8a",2.5,o),J(e,"M200 257 q-3 18 -22 15 M200 257 q3 18 22 15",null,4,o),s(e);for(let a of[-1,1])J(e,`M${200+a*78} 344 c${a*34} 4 ${a*40} 46 ${a*10} 52 c${-a*24} 0 ${-a*30} -44 ${-a*10} -52Z`,n,4.5,o)}var md=(e,t)=>n=>{J(n,"M138 366 H262 V470 H138Z",e,4,"#6a4a44"),J(n,"M188 366 h24 v104 h-24Z M138 404 h124 v20 h-124Z",t,0),J(n,"M200 364 C160 320 130 352 200 366 C270 352 240 320 200 364Z",t,4,"#6a4a44")},Zg=e=>t=>{J(t,"M296 372 Q330 260 344 170",null,3.5,"#8a6a60"),J(t,"M344 60 C300 60 290 106 304 140 C314 160 330 172 344 174 C358 172 374 160 384 140 C398 106 388 60 344 60Z",e,4.5,"#6a4a44"),Bt(t,326,92,9,16,"rgba(255,255,255,.75)",.5)},Yg=(e,t)=>n=>{J(n,"M126 400 H274 V462 H126Z","#fff4e2",4,"#6a4a44"),J(n,"M126 400 H274 V420 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 18 -24 0Z",e,3.5,"#6a4a44"),J(n,"M194 400 v-34 h12 v34Z",t,3,"#6a4a44"),Bt(n,200,352,7,13,"#ffb428")};Le("bunnyGift",420,500,e=>Dl(e,"bunny","#fff3f2","#f9a9b8",md("#f48fa8","#fff0d8")));Le("bunnyCake",420,500,e=>Dl(e,"bunny","#fffaf2","#f9b4a8",Yg("#f48fa8","#f4c24a")));Le("bearBalloon",420,500,e=>Dl(e,"bear","#f2f8ff","#a8cdf4",Zg("#6aaee8")));Le("bearGift",420,500,e=>Dl(e,"bear","#fffdf8","#f7c0c8",md("#6aaee8","#fff0b8")));function _d(e,t,n){J(e,"M60 150 H340 V380 H60Z",Nt(e,150,380,Nn(t,"light",.3),t),6,"#6a4a44"),J(e,"M40 110 H360 V170 H40Z",t,6,"#6a4a44"),J(e,"M176 110 h48 v270 h-48Z",n,4,"#6a4a44"),J(e,"M200 108 C110 10 50 70 200 112 C350 70 290 10 200 108Z",n,6,"#6a4a44");for(let[i,s]of[[110,230],[290,230],[110,320],[290,320]])J(e,`M${i} ${s+16} c-34 -24 -20 -46 0 -28 c20 -18 34 4 0 28Z`,"#fff",0)}Le("giftRose",400,400,e=>_d(e,"#f07a98","#fff0d0"));Le("giftSky",400,400,e=>_d(e,"#6aa8e4","#ffe9a0"));Le("tagTo",420,300,e=>{J(e,"M30 60 H390 V270 H30Z",Nt(e,60,270,"#ffe2e8","#f9b8c8"),6,"#b8486a");for(let t=60;t<390;t+=36)J(e,`M${t} 36 v44`,null,6,"#b8486a");e.fillStyle="#a02c50",e.textAlign="center",e.font=`italic 700 58px ${Ne}`,e.fillText("Happy",210,160),e.fillText("Birthday",210,230)});Le("sakuraSprig",500,300,e=>{J(e,"M10 290 C150 240 260 180 470 60 M210 210 C260 130 300 100 340 40 M330 140 C400 150 440 160 480 150",null,9,"#7a5238");for(let[t,n]of[[470,60],[340,40],[480,150],[270,130],[380,110],[200,214],[120,250],[420,90]])fn(e,t,n,34,26,["#f7b7c8","#f29cb4","#ffe0e8"],14,22)});Le("lanternStone",260,420,e=>{let t=Nt(e,40,410,"#d8d2c8","#a8a298","#7f7a74");for(let n of["M60 410 h140 l-16 -40 h-108Z","M104 370 h52 v-120 h-52Z","M60 250 h140 l-12 -30 h-116Z","M78 220 h104 v-92 h-104Z","M30 130 C70 96 100 84 130 50 C160 84 190 96 230 130Z"])J(e,n,t,3);J(e,"M104 206 v-54 h52 v54Z",Nt(e,150,206,"#fff0b0","#f8b84a"),3),Bt(e,130,44,13,13,"#a8a298")});Le("deer",420,420,e=>{let t=Nt(e,90,410,"#e8b87c","#c98a4c");for(let n of[120,160,250,285])J(e,`M${n} 290 l6 120 h18 l8 -120Z`,"#c08448",3);J(e,"M100 230 C120 180 230 190 290 200 C330 220 330 300 290 320 C220 340 130 330 108 300 C92 280 92 250 100 230Z",t,3.5),J(e,"M270 220 C280 170 290 140 300 120 L350 130 C340 170 340 220 320 250Z",t,3.5),J(e,"M290 90 C320 70 360 84 384 120 C390 140 370 150 350 148 C320 150 292 140 290 90Z",t,3.5),J(e,"M306 88 C286 60 292 30 280 8 M292 52 l-24 -8 M322 82 C330 50 352 40 356 10 M342 48 l26 -2",null,8,"#8a5a34"),J(e,"M292 96 C262 86 252 98 258 112 C272 122 288 116 292 110Z","#d8a468",3),Bt(e,342,110,6,7,"#2a1a14"),Bt(e,384,130,8,6,"#3a2420");for(let[n,i]of[[140,230],[175,215],[210,232],[245,220],[160,262],[200,268],[238,262]])Bt(e,n,i,9,8,"#fff0d8");J(e,"M100 240 q-26 -10 -24 -34 q22 2 34 20Z","#fff4e0",3)});we.dalat=(e,t)=>{e.fillStyle=Nt(e,0,1e3,"#dcebf0","#f6f0e0","#e2ecd8"),e.fillRect(44,44,1312,912),Us=201;for(let n=0;n<70;n++){let i=60+ae()*1280,s=60+ae()*880,r=20+ae()*70;Bt(e,i,s,r,r*.8,`rgba(${[["120,170,110"],["255,255,255"],["150,190,150"],["200,180,120"]][n%4]},.2)`)}si(e,110,90,66,46,60,16),si(e,800,84,66,34,44,14),fn(e,110,90,50,34,["#f7a8c0","#fff","#f4c24a"],16,13),e.textAlign="center",e.fillStyle="#1f5a3c",Yi(e,t.cover,460,190,640,72,Ne,"italic 700")};Fe.dalat=e=>{e.fillStyle=Nt(e,0,1e3,"#e4ede4","#f4eedc","#dfe9e8"),e.fillRect(44,44,1312,912),Us=211;for(let t=0;t<90;t++){let n=16+ae()*60;Bt(e,50+ae()*1300,50+ae()*900,n,n,`rgba(${t%2?"255,255,255":"110,165,100"},.22)`)}for(let[t,n]of[[120,880],[1270,860],[1200,120],[160,140]])si(e,t,n,120,70,70,20),fn(e,t,n,90,50,["#f4c24a","#fff3c0"],26,14)};function Pf(e,t,n){e.fillStyle=t,e.fillRect(0,0,1400,1e3);for(let i=28,s=0;i<1e3;i+=40,s++)for(let r=s%2?20:40;r<1400;r+=40)Bt(e,r,i,5,5,n)}function xd(e,t,n,i,s,r){Pf(e,n,i),e.fillStyle=s,e.beginPath(),e.roundRect(90,90,740,820,60),e.fill(),e.setLineDash([16,12]),e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.roundRect(112,112,696,776,46),e.stroke(),e.setLineDash([]),Us=231;for(let o=0;o<9;o++){let a=150+o*78,l=280+Math.sin(o*.8)*26;e.fillStyle=[r,i,"#ffd45e"][o%3],e.beginPath(),e.moveTo(a,l),e.lineTo(a+58,l),e.lineTo(a+29,l+58),e.fill()}e.textAlign="center",e.fillStyle=r,Yi(e,t.cover,460,218,620,70,Ne,"italic 700")}we.cakePink=(e,t)=>xd(e,t,"#f9c6d2","#ffe6ec","#fff3f3","#b8365c");we.cakeBlue=(e,t)=>xd(e,t,"#bcdcf6","#e6f4ff","#f6fbff","#2a62a4");Fe.cakePink=e=>{Pf(e,"#fbd4dd","#fff0f3"),e.strokeStyle="#fff",e.lineWidth=10,e.strokeRect(50,50,1300,900)};Fe.cakeBlue=e=>{Pf(e,"#cfe6fa","#f2f9ff"),e.strokeStyle="#fff",e.lineWidth=10,e.strokeRect(50,50,1300,900)};function If(e,t,n){Us=251;for(let i=0;i<n;i+=3.2){let s=i/n,r=s<.42?["#f3b6bf","#eda3b0","#f8c8cc"]:s<.5?["#f2cdb4","#f0c0b0","#f4d8bc"]:["#f2e0b0","#e8d29c","#f6e8c2"];e.fillStyle=r[Math.floor(ae()*3)],e.fillRect(0,i,t,3.4),e.fillStyle="rgba(120,70,50,.2)",e.fillRect(0,i+2.6,t,.8)}}we.sakura=(e,t)=>{If(e,1400,1e3);for(let n of[70,850])e.strokeStyle="#b89a6a",e.lineWidth=7,e.setLineDash([26,5]),e.beginPath(),e.moveTo(n,0),e.lineTo(n,1e3),e.stroke(),e.setLineDash([]);e.textAlign="center",e.lineWidth=10,e.lineJoin="round",e.strokeStyle="rgba(255,246,236,.85)",e.fillStyle="#8e2a4c",e.font=`italic 700 66px ${Ne}`,e.measureText(t.cover).width>680&&(e.font=`italic 700 44px ${Ne}`),e.strokeText(t.cover,460,120,720),e.fillText(t.cover,460,120,720)};Fe.sakura=e=>{e.fillStyle=Nt(e,0,1e3,"#f4e2dc","#f8ece4"),e.fillRect(0,0,1400,1e3),Us=261;for(let t=0;t<70;t++){let n=60+ae()*1280,i=120+ae()*840,s=9+ae()*14,r=ae()*6;for(let[o,a]of[[-2,"rgba(90,30,40,.35)"],[0,["#c25a6c","#d97a8a","#e89aa8"][t%3]]])for(let l=0;l<(t%4?5:1);l++){let c=r+l*1.256;Te(e,n+Math.cos(c)*s*.7,i+Math.sin(c)*s*.7+o,s*.62,s*.4,a,c)}}};var Pi=7,ge=()=>(Pi=Pi*16807%2147483647)/2147483647,ze="#6a4a44";function gd(e,t,n,i){let s=Nn(t,"dark",.15);for(let r of["M128 262 C120 300 96 320 92 352 l26 6 c10 -28 34 -48 42 -84Z","M270 262 C290 296 286 322 300 350 l26 -6 c-8 -30 -2 -58 -22 -96Z"])J(e,r,s,4,ze);J(e,"M96 168 C70 176 46 210 52 262 C60 250 72 248 80 254 C76 226 84 206 104 200Z",n,4,ze),J(e,"M100 180 C150 150 230 160 276 168 C296 130 306 96 336 74 L346 46 L364 70 C392 84 408 108 414 132 C410 150 392 152 376 144 C366 140 356 142 350 152 C340 190 340 232 312 262 C260 290 160 290 118 264 C94 246 88 206 100 180Z",Nt(e,60,290,"#ffffff",t,s),4.5,ze);for(let r of["M140 262 C150 300 176 306 190 340 l24 -12 c-10 -30 -20 -44 -22 -70Z","M248 264 C236 296 214 304 206 336 l24 10 c14 -24 40 -40 54 -78Z"])J(e,r,t,4,ze);J(e,"M336 74 C316 80 300 110 290 140 C276 160 268 172 262 190 C284 186 300 172 308 156 C314 168 322 160 326 140 C334 146 338 128 340 112 C352 112 352 92 336 74Z",n,4,ze),J(e,"M168 168 C178 206 228 210 244 170 C232 156 184 152 168 168Z",i,4,ze),J(e,"M186 196 C190 240 218 244 226 198",null,7,i);for(let r=0;r<7;r++)Bt(e,172+r*12,196+Math.sin(r)*4,5,5,"#ffd45e");J(e,"M352 104 C366 128 378 138 398 140 M350 106 L340 152",null,5,i),Bt(e,372,100,6.5,8,"#3a2420"),Bt(e,374,97,2.4,3,"#fff"),Bt(e,386,124,10,6,"rgba(240,120,130,.5)");for(let r=0;r<5;r++)Bt(e,300+Math.cos(r*1.256)*12,226+Math.sin(r*1.256)*12,8,8,i);Bt(e,300,226,7,7,"#ffd45e")}Le("horsePink",460,380,e=>gd(e,"#fff4f0","#f3a3b8","#e0607e"));Le("horseBlue",460,380,e=>gd(e,"#f6fbff","#9fc9e8","#4f8fc8"));Le("weddingPair",460,500,e=>{let t=(n,i)=>{Bt(e,n,106,49,44,"#2b1a17"),J(e,`M${n-42} 124 C${n-42} 70 ${n+42} 70 ${n+42} 124 C${n+42} 170 ${n-42} 170 ${n-42} 124Z`,Nt(e,80,170,"#ffe6d4","#f6cbb0"),3,ze);for(let s of[-1,1])Bt(e,n+s*17,126,5.5,7,"#3a2420"),Bt(e,n+s*17+2,123,2,2.4,"#fff"),Bt(e,n+s*27,142,10,6,"rgba(240,120,120,.45)");J(e,`M${n-10} 146 q10 9 20 0`,null,3,"#b8484e"),J(e,i,"#2b1a17",2,"#1a0f0d")};for(let n of[128,176])J(e,`M${n-20} 360 h40 v128 h-40Z`,"#2c3a56",3,ze);J(e,"M96 190 C110 172 190 172 206 190 L216 372 H86Z",Nt(e,180,372,"#3d4f74","#26334f"),3.5,ze),J(e,"M130 182 L152 262 L174 182Z","#fff",2.5,ze),J(e,"M138 194 l14 8 14 -8 v22 l-14 -8 -14 8Z","#d8405c",2.5,ze),J(e,"M100 200 C76 230 72 290 84 320 L108 316 C104 280 108 250 116 226Z","#33435f",3,ze),t(152,"M104 122 C96 66 150 54 180 70 C206 80 206 110 198 124 C192 100 168 96 148 100 C128 98 112 104 104 122Z"),J(e,"M300 74 C230 90 218 250 206 470 C250 484 290 486 300 486 C340 486 420 480 440 462 C420 260 390 90 300 74Z","rgba(255,255,255,.72)",2.5,"#d8c8d0"),J(e,"M268 196 C280 184 324 184 336 196 L344 262 C378 330 408 420 416 478 C360 498 250 498 196 478 C206 420 232 330 262 262Z",Nt(e,190,490,"#ffffff","#fdf2f4","#ead8e2"),3.5,ze);for(let n of["M280 290 Q262 390 236 474","M304 300 V486","M326 290 Q346 390 374 474"])J(e,n,null,3,"rgba(190,150,170,.45)");for(let n=206;n<412;n+=22)Bt(e,n,472+Math.sin(n)*4,8,6,"#f7c6d2");t(302,"M252 126 C244 60 300 52 330 66 C356 76 360 110 350 128 C346 104 322 92 304 92 C284 92 262 104 252 126Z"),fn(e,302,66,46,10,["#f7a8bc","#fff"],14,13),fn(e,232,300,40,30,["#f48fa8","#fff","#f7c6d2","#e8607c"],34,15),si(e,232,320,36,20,16,12)});Le("moonRabbit",420,480,e=>{for(let t of[-1,1])e.save(),e.translate(200+t*34,120),e.rotate(t*.2),J(e,"M-24 34 C-34 -40 -20 -104 0 -104 C20 -104 34 -40 24 34Z","#fffdf8",4.5,ze),J(e,"M-10 24 C-14 -20 -8 -72 0 -72 C8 -72 14 -20 10 24Z","#f9b4c0",0),e.restore();J(e,"M200 262 C120 270 92 340 100 420 C110 462 160 470 200 470 C240 470 290 462 300 420 C308 340 280 270 200 262Z",Nt(e,262,470,"#ffffff","#f2e8ec"),4.5,ze),J(e,"M130 320 C160 296 240 296 270 320 L262 372 C230 388 170 388 138 372Z",Nt(e,300,388,"#f27a8c","#c83a54"),3.5,ze);for(let t=0;t<6;t++)Bt(e,150+t*20,344+Math.sin(t*2)*8,5,5,"#ffd45e");J(e,"M200 110 C124 110 88 160 92 208 C96 262 148 282 200 282 C252 282 304 262 308 208 C312 160 276 110 200 110Z",Nt(e,110,282,"#ffffff","#f6ecee"),4.5,ze);for(let t of[-1,1])Bt(e,200+t*46,202,11,14,"#4a2430"),Bt(e,203+t*46,196,4,5,"#fff"),Bt(e,200+t*74,230,20,12,"#f9b4c0");J(e,"M191 222 q9 -8 18 0 q-2 10 -9 10 q-7 0 -9 -10Z M200 232 q-2 14 -16 12 M200 232 q2 14 16 12","#e87a8a",3,ze),J(e,"M120 400 a82 34 0 0 0 160 0Z",Nt(e,400,440,"#d8a050","#a06a28"),4,ze);for(let t of[156,200,244])Bt(e,t,394,26,17,"#e8a850"),Bt(e,t,390,20,11,"#f6c878")});Le("cloudPaper",520,240,e=>{for(let[t,n,i]of[[110,160,72],[200,110,86],[310,104,90],[410,158,74],[260,170,92]])Bt(e,t,n,i,i*.8,Nt(e,20,240,"#ffffff","#e4eefa"))});Le("popcorn",320,420,e=>{J(e,"M50 160 H270 L240 400 H80Z","#fff8ec",4,ze);for(let t=0;t<4;t++)J(e,`M${66+t*56} 162 h28 l${-6+t*2} 236 h-18Z`,"#e8505e",0);J(e,"M50 160 H270 L240 400 H80Z",null,4,ze);for(let[t,n]of[[80,140],[130,120],[180,116],[236,138],[104,92],[160,72],[214,92],[156,130]])for(let i=0;i<4;i++)Bt(e,t+Math.cos(i*1.57)*15,n+Math.sin(i*1.57)*15,19,18,i%2?"#fff6d8":"#ffe9a8")});Le("tulips",400,480,e=>{for(let[t,n,i]of[[110,150,"#f48fa8"],[200,100,"#e0506c"],[292,148,"#ffb86a"],[155,200,"#c98ae0"],[248,204,"#f8c0d0"]])J(e,`M200 440 Q${(t+200)/2} ${n+160} ${t} ${n+40}`,null,8,"#5c9450"),J(e,`M${t-36} ${n-34} C${t-50} ${n+30} ${t-20} ${n+56} ${t} ${n+56} C${t+20} ${n+56} ${t+50} ${n+30} ${t+36} ${n-34} L${t+16} ${n-4} L${t} ${n-44} L${t-16} ${n-4}Z`,Nt(e,n-44,n+56,Nn(i,"light",.35),i),3,ze);for(let[t,n]of[[110,300],[300,310],[150,340],[262,350]])J(e,`M200 446 C${t} 420 ${t-10} ${n} ${t} ${n-40} C${t+30} ${n+20} 200 400 200 446Z`,"#6aa85a",2.5,ze);J(e,"M130 400 H270 L252 474 H148Z",Nt(e,400,474,"#fff6ea","#e8c8b0"),3.5,ze)});Le("loveLetter",420,300,e=>{J(e,"M30 60 H390 V280 H30Z",Nt(e,60,280,"#fffaf2","#f6e2d6"),4,ze),J(e,"M30 60 L210 190 L390 60",null,4,ze),J(e,"M210 216 C150 170 150 120 188 126 C204 128 210 146 210 146 C210 146 216 128 232 126 C270 120 270 170 210 216Z","#d8405c",3,ze)});Le("mooncakes",460,260,e=>{J(e,"M30 190 C30 230 430 230 430 190 L410 214 C360 250 100 250 50 214Z",Nt(e,180,250,"#f4e4d0","#c8a890"),3.5,ze);for(let[t,n]of[[130,170],[330,170],[230,110]]){for(let i=0;i<12;i++)Bt(e,t+Math.cos(i*.5236)*66,n+Math.sin(i*.5236)*40,18,14,Nt(e,n-50,n+50,"#e8b060","#a8662c"));Bt(e,t,n,66,40,Nt(e,n-40,n+40,"#f4c878","#c8843c"));for(let i=0;i<6;i++)J(e,`M${t} ${n} L${t+Math.cos(i*1.047)*46} ${n+Math.sin(i*1.047)*27}`,null,4,"#9a5a24");Bt(e,t,n,16,10,"#e8a850")}});Le("lotusLamp",360,260,e=>{for(let n of[-1.3,1.3,-.85,.85,-.4,.4,0])e.save(),e.translate(180,220),e.rotate(n),J(e,"M0 0 C-44 -50 -34 -120 0 -150 C34 -120 44 -50 0 0Z",Nt(e,-150,0,"#f27a9c","#ffe0e8"),2.5,"#b8486a"),e.restore();let t=e.createRadialGradient(180,150,4,180,150,60);t.addColorStop(0,"rgba(255,250,200,1)"),t.addColorStop(1,"rgba(255,200,90,0)"),Bt(e,180,150,60,60,t),Bt(e,180,150,10,20,"#ffb428"),J(e,"M40 220 C80 250 280 250 320 220 C280 206 80 206 40 220Z","#4f9a5c",2.5,ze)});Le("hoSky",1400,680,(e,t,n)=>{e.save(),e.clip(Ll(t,n,s=>250-Math.sin(s*Math.PI)*175,15,46)),e.fillStyle=Nt(e,0,n,"#27346e","#6a4a8c","#d8708a","#f8b878","#fde0a8"),e.fillRect(0,0,t,n),Pi=31;for(let s=0;s<110;s++)Bt(e,ge()*t,ge()*300,1+ge()*2.2,1+ge()*2.2,"#fff6d0");let i=e.createRadialGradient(980,200,30,980,200,190);i.addColorStop(0,"rgba(255,240,190,.9)"),i.addColorStop(1,"rgba(255,220,150,0)"),Bt(e,980,200,190,190,i),Bt(e,980,200,76,76,"#fff3c4");for(let[s,r,o]of[[220,260,1.1],[560,180,.9],[1200,320,1]])for(let[a,l,c]of[[0,0,40],[50,-18,48],[102,0,40],[52,14,44]])Bt(e,s+a*o,r+l*o,c*o,c*.5*o,"rgba(255,200,180,.55)");J(e,"M0 470 C160 400 300 430 460 400 C640 360 820 420 980 400 C1140 380 1280 420 1400 400 V680 H0Z",Nt(e,360,600,"#5a4a86","#8a5a86"),0),e.restore()});function Jg(e,t,n,i,s,r,o){J(e,`M${t} ${n+s} V${n} H${t+i} V${n+s}Z`,Nt(e,n,n+s,Nn(r,"light",.3),r,Nn(r,"dark",.16)),2.4);let a=Nt(e,n-60,n+8,"#a85a44","#7a3a30","#5c2a26");J(e,`M${t-22} ${n+8} C${t+i*.1} ${n-4} ${t+i*.2} ${n-62} ${t+i*.24} ${n-62} H${t+i*.76} C${t+i*.8} ${n-62} ${t+i*.9} ${n-4} ${t+i+22} ${n+8}Z`,a,2.4);for(let l=t-14;l<t+i+14;l+=13)Bt(e,l,n+6,6.5,5,"#8a4438");for(let l=0;l<2;l++){let c=t+i*(.14+l*.48),h=i*.24;J(e,`M${c} ${n+34} h${h} v${s*.26} h${-h}Z`,"#fff0b8",2);for(let f of[c-h*.34,c+h])J(e,`M${f} ${n+30} h${h*.34} v${s*.3} h${-h*.34}Z`,o,2)}J(e,`M${t-8} ${n+s*.5} h${i+16} l10 22 h${-i-36}Z`,a,2),J(e,`M${t+i*.3} ${n+s} V${n+s*.62} H${t+i*.7} V${n+s}Z`,Nt(e,n+s*.6,n+s,"#ffe09a","#f2a84a"),2);for(let l of[.3,.6])J(e,`M${t+i*l} ${n+s} V${n+s*.62} h${i*.1} V${n+s}Z`,o,2)}function oo(e,t,n,i,s){J(e,`M${t} ${n-i*1.7} V${n-i}`,null,2,"#5a3a24");let r=e.createRadialGradient(t,n,i*.1,t,n,i*1.9);r.addColorStop(0,"rgba(255,230,140,.75)"),r.addColorStop(1,"rgba(255,200,90,0)"),Bt(e,t,n,i*1.9,i*1.9,r),J(e,`M${t} ${n-i} C${t+i*1.3} ${n-i*.8} ${t+i*1.1} ${n+i*.7} ${t} ${n+i} C${t-i*1.1} ${n+i*.7} ${t-i*1.3} ${n-i*.8} ${t} ${n-i}Z`,Nt(e,n-i,n+i,Nn(s,"light",.45),s),1.8),J(e,`M${t} ${n-i} V${n+i} M${t} ${n-i} C${t+i*.6} ${n} ${t+i*.5} ${n} ${t} ${n+i} M${t} ${n-i} C${t-i*.6} ${n} ${t-i*.5} ${n} ${t} ${n+i}`,null,1,"rgba(90,30,20,.5)"),e.fillStyle="#f2c14a",e.fillRect(t-i*.35,n-i-4,i*.7,6),e.fillRect(t-i*.35,n+i-2,i*.7,6),J(e,`M${t} ${n+i+4} v${i*.8}`,null,3,"#f2c14a")}var Ul=["#e8404a","#f2a42c","#4aa86a","#4a7ad0","#d8589a","#f2c84a"];Le("hoHouses",1400,520,e=>{J(e,"M6 520 V330 C200 300 1200 300 1394 330 V520Z","#7a5a5c",0),[[20,190,200,330,"#f4c45a","#3f6a58"],[215,140,190,380,"#f2b04a","#7a4a30"],[400,200,210,320,"#f8d47a","#2f5a6a"],[605,120,200,400,"#f0b452","#3f6a58"],[800,190,200,330,"#f6cc68","#8a3a34"],[995,150,190,370,"#f2b450","#2f5a6a"],[1180,200,200,320,"#f8d27a","#7a4a30"]].forEach(t=>Jg(e,...t));for(let t=0;t<26;t++)oo(e,40+t*53,330+Math.sin(t*1.3)*30,17,Ul[t%6]);for(let t of[60,420,1e3,1330])fn(e,t,190,60,46,["#e83a8a","#f2589c","#f78ab8"],60,12)});Le("hoBridge",1400,460,e=>{J(e,"M6 460 V300 C120 250 220 280 320 320 H1080 C1180 280 1280 250 1394 300 V460Z",Nt(e,260,460,"#8a9a58","#5a6a44"),0),J(e,"M330 400 C330 330 420 300 480 300 H920 C980 300 1070 330 1070 400 V440 H930 C930 384 830 372 810 440 H590 C570 372 470 384 470 440 H330Z",Nt(e,300,440,"#e8a08c","#b0604e"),2.4);for(let n=320;n<430;n+=18)J(e,`M350 ${n} H1050`,null,1,"rgba(110,50,40,.35)");J(e,"M440 300 V196 H960 V300Z",Nt(e,196,300,"#b8503e","#7a2e28"),2.4);for(let n=462;n<950;n+=58)J(e,`M${n} 290 V214 h40 V290Z`,"#ffe09a",2),J(e,`M${n+20} 290 V214 M${n} 252 h40`,null,2,"#6a2a24");let t=Nt(e,90,206,"#8a7a6a","#5c4a44","#3f3230");J(e,"M396 206 C450 190 480 150 520 132 H880 C920 150 950 190 1004 206 C960 200 440 200 396 206Z",t,2.4),J(e,"M560 136 C610 126 640 96 660 78 H740 C760 96 790 126 840 136Z",t,2.4),J(e,"M396 206 C380 196 372 180 360 176 M1004 206 C1020 196 1028 180 1040 176 M640 80 C630 66 640 58 650 60 M760 80 C770 66 760 58 750 60",null,7,"#5c4a44");for(let n=420;n<990;n+=14)Bt(e,n,203,7,5,"#7a6a5c");for(let n of[470,590,700,810,930])oo(e,n,248,20,Ul[n/10%6|0]);for(let[n,i]of[[120,300],[1280,300]])si(e,n,i,110,70,120,18),fn(e,n,i-20,100,60,["#e83a8a","#f2589c","#f78ab8"],110,14)});Le("hoRiver",1300,260,(e,t,n)=>{e.save(),e.clip(new Path2D("M6 260 V130 C90 70 170 50 260 70 C420 96 860 98 1040 68 C1140 48 1220 80 1294 130 V260Z")),e.fillStyle=Nt(e,50,n,"#f2b878","#8a6a9a","#34487e"),e.fillRect(0,0,t,n),Pi=41;for(let i=0;i<120;i++)e.fillStyle=`rgba(255,${200+ge()*50},140,${.2+ge()*.5})`,e.fillRect(ge()*t,84+ge()*170,16+ge()*50,2.4);e.restore();for(let[i,s,r]of[[470,150,1],[860,176,1.1]])e.save(),e.translate(i,s),e.scale(r,r),J(e,"M-110 0 C-70 40 70 40 112 -4 C70 10 -70 14 -110 0Z",Nt(e,0,36,"#a86a38","#6a3c20"),2.4),J(e,"M-46 6 V-34 H46 V6",null,4,"#7a4a28"),J(e,"M-60 -30 C-40 -56 40 -56 60 -30Z","#c8904c",2.4),oo(e,92,-26,13,"#e8404a"),Bt(e,-82,-16,11,12,"#f2c8a8"),J(e,"M-104 -20 L-82 -42 L-60 -20Z","#e8cf90",2),J(e,"M-92 -4 h22 v14 h-22Z","#7a4a68",2),e.restore();for(let i=0;i<22;i++){let s=190+ge()*900,r=120+ge()*110,o=Ul[i%6],a=e.createRadialGradient(s,r,1,s,r,26);a.addColorStop(0,"rgba(255,240,170,.9)"),a.addColorStop(1,"rgba(255,200,90,0)"),Bt(e,s,r,26,18,a),J(e,`M${s-13} ${r} l5 -13 h16 l5 13Z`,o,1.2),Bt(e,s,r-8,3,5,"#fff3b8")}});Le("hoFront",1400,400,e=>{J(e,"M6 400 V160 C70 100 150 140 220 236 C330 316 430 332 560 340 H840 C980 332 1080 316 1180 236 C1250 140 1330 100 1394 160 V400Z",Nt(e,120,400,"#6a5a44","#3c4a34"),0);for(let t=0;t<16;t++)si(e,60+t*86,340+Math.sin(t)*12-(Math.abs(t-7.5)>5?90:0),80,50,56,17);for(let t of[120,1280])fn(e,t,190,130,110,["#e83a8a","#f2589c","#f78ab8","#d82a7a"],210,15);for(let t=0;t<12;t++){let n=t%2;oo(e,n?60+ge()*260:1080+ge()*260,190+ge()*120,24+ge()*9,Ul[t%6])}for(let t=0;t<26;t++){let n=240+t*37;Il(e,n,372+Math.sin(t*2)*6,17,["#f2a42c","#e8404a","#f2c84a","#d8589a"][t%4])}e.font=`900 112px ${Ne}`,e.textAlign="center",e.lineWidth=24,e.strokeStyle="#fff6dc",e.strokeText("HỘI AN",700,352),e.lineWidth=9,e.strokeStyle="#6a1a1c",e.strokeText("HỘI AN",700,352),e.fillStyle=Nt(e,256,356,"#ffd45e","#f28a2c","#d8402c"),e.fillText("HỘI AN",700,352)});function fr(e,t,{sky:n,text:i,motif:s,halo:r}){e.fillStyle=Nt(e,0,1e3,...n),e.fillRect(44,44,1312,912),s?.(),e.textAlign="center",e.lineJoin="round",r&&(e.strokeStyle=r,e.lineWidth=12);let o=74;do e.font=`italic 700 ${o}px ${Ne}`,o-=2;while(e.measureText(t.cover).width>680&&o>30);r&&e.strokeText(t.cover,450,180),e.fillStyle=i,e.fillText(t.cover,450,180)}var Lf=(e,t,n=900)=>i=>{Pi=301;for(let s=0;s<e;s++){let r=1.5+ge()*4;Bt(i,60+ge()*1280,60+ge()*n,r,r,t)}};we.carousel=(e,t)=>fr(e,t,{sky:["#fde2ea","#fff4e4","#dff2ee"],text:"#a8325a",motif:()=>{for(let n=0;n<16;n++){e.fillStyle=n%2?"rgba(243,163,184,.2)":"rgba(255,255,255,.35)",e.beginPath(),e.moveTo(450,980);let i=-Math.PI+n/16*Math.PI;e.lineTo(450+Math.cos(i)*1100,980+Math.sin(i)*1100),e.lineTo(450+Math.cos(i+.2)*1100,980+Math.sin(i+.2)*1100),e.fill()}for(let n=0;n<13;n++){let i=90+n*62,s=250+Math.sin(n*.9)*22;e.fillStyle=["#f3a3b8","#9fd8cc","#ffd28a"][n%3],e.beginPath(),e.moveTo(i,s),e.lineTo(i+50,s),e.lineTo(i+25,s+52),e.fill()}}});Fe.carousel=e=>{for(let t=0;t<24;t++)e.fillStyle=t%2?"#fdeef0":"#f6d8dc",e.beginPath(),e.moveTo(540,500),e.arc(540,500,1200,t/24*6.2832,(t+1)/24*6.2832),e.fill();e.strokeStyle="#d4b26a",e.lineWidth=8,e.strokeRect(40,40,1320,920)};we.airBalloon=(e,t)=>fr(e,t,{sky:["#7cc0ee","#bfe4f8","#fdf3dc"],text:"#1f4a78",halo:"rgba(255,255,255,.7)",motif:()=>{for(let[n,i,s]of[[120,330,1.2],[560,420,1.5],[300,640,1.2],[700,700,1]])for(let[r,o,a]of[[0,0,46],[54,-22,56],[112,0,46],[56,14,50]])Bt(e,n+r*s,i+o*s,a*s,a*.62*s,"rgba(255,255,255,.9)")}});Fe.airBalloon=e=>{e.fillStyle=Nt(e,0,1e3,"#cdeafa","#e8f6e0","#bfe0a0"),e.fillRect(0,0,1400,1e3),si(e,200,880,170,70,150,20),si(e,1180,860,190,80,160,20),fn(e,200,870,150,60,["#f48fa8","#fff","#ffd23c"],60,15),fn(e,1180,850,160,70,["#f48fa8","#fff","#b07ae0"],70,15)};we.bouquet=(e,t)=>fr(e,t,{sky:["#fff3f0","#fbdfe2","#f6c8d0"],text:"#9a2040",motif:()=>{Pi=311;for(let n=0;n<26;n++)fn(e,80+ge()*1240,260+ge()*660,16,16,["rgba(240,150,170,.5)"].map(()=>["#f7c6d2","#fbe0e4","#f3b0c0"][n%3]),3,20);e.strokeStyle="#d4b26a",e.lineWidth=3,e.beginPath(),e.ellipse(450,560,330,350,0,0,7),e.stroke()}});Fe.bouquet=e=>{e.fillStyle=Nt(e,0,1e3,"#fce8e6","#fff4ee"),e.fillRect(0,0,1400,1e3),Pi=313;for(let t=0;t<60;t++)Bt(e,60+ge()*1280,80+ge()*860,18,11,["#f3a0b4","#e87a94","#f9c6d0"][t%3],ge()*6)};we.castle=(e,t)=>fr(e,t,{sky:["#c9b4ec","#f3cfe2","#ffeadb"],text:"#5a2a78",halo:"rgba(255,255,255,.6)",motif:()=>{Lf(90,"rgba(255,255,255,.85)",560)(e);for(let[n,i]of[[440,"rgba(242,130,130,.4)"],[410,"rgba(255,200,120,.4)"],[380,"rgba(160,220,160,.4)"],[350,"rgba(130,180,240,.4)"],[320,"rgba(190,150,230,.4)"]])e.strokeStyle=i,e.lineWidth=30,e.beginPath(),e.arc(440,900,n,Math.PI,0),e.stroke()}});Fe.castle=e=>{e.fillStyle=Nt(e,0,1e3,"#e8dcf4","#f6ecec","#e4f0dc"),e.fillRect(0,0,1400,1e3);for(let[t,n]of[[140,800],[1230,780],[1200,250],[160,300]])si(e,t,n,110,60,90,18),fn(e,t,n,100,52,["#f7a8bc","#fff","#c9a0dc"],50,15)};we.trainTree=(e,t)=>fr(e,t,{sky:["#16294e","#2f5280","#8fb4cc"],text:"#fff3cc",motif:()=>{Lf(240,"rgba(255,255,255,.9)")(e);for(let n=0;n<14;n++){let i=70+n*100,s=120+n*53%130;J(e,`M${i-60} 960 L${i} ${960-s} L${i+60} 960Z`,"#1c4a44",0),J(e,`M${i-22} ${960-s*.62} L${i} ${960-s} L${i+22} ${960-s*.62}Z`,"#e8f2fa",0)}}});Fe.trainTree=e=>{e.fillStyle=Nt(e,0,1e3,"#dceaf6","#f8fcff","#e4eef8"),e.fillRect(0,0,1400,1e3),Pi=321;for(let t=0;t<200;t++)Bt(e,ge()*1400,ge()*1e3,2+ge()*5,2+ge()*4,t%2?"#fff":"rgba(150,185,220,.35)")};we.midAutumn=(e,t)=>fr(e,t,{sky:["#14204e","#2c3f86","#5a5aa0"],text:"#ffe6a0",motif:()=>Lf(220,"rgba(255,240,190,.9)")(e)});Fe.midAutumn=e=>{e.fillStyle=Nt(e,0,1e3,"#2c4a8a","#3f6aa8","#34548f"),e.fillRect(0,0,1400,1e3),Pi=331;for(let t=0;t<70;t++){e.strokeStyle=`rgba(200,220,255,${.12+ge()*.25})`,e.lineWidth=3,e.beginPath();let n=ge()*1400,i=ge()*1e3;e.arc(n,i,14+ge()*40,Math.PI,0),e.stroke()}for(let[t,n]of[[200,760],[1150,820],[1220,300],[640,900]])Bt(e,t,n,110,62,"#3f8a6a")};we.hoian=(e,t)=>fr(e,t,{sky:["#fbe6c0","#f6d2a0","#f2bf90"],text:"#8a2a20",motif:()=>{Pi=341;for(let n=0;n<60;n++){let i=16+ge()*56;Bt(e,60+ge()*1280,60+ge()*880,i,i,`rgba(${n%2?"255,255,240":"232,120,60"},.16)`)}oo(e,120,130,34,"#e8404a"),oo(e,790,130,34,"#f2a42c")}});Fe.hoian=e=>{e.fillStyle=Nt(e,0,1e3,"#f4dcb4","#f8e8cc"),e.fillRect(0,0,1400,1e3),Pi=343;for(let t=0;t<80;t++){let n=14+ge()*50;Bt(e,ge()*1400,ge()*1e3,n,n,`rgba(${t%2?"255,255,255":"230,140,70"},.2)`)}for(let[t,n]of[[130,890],[1270,880]])si(e,t,n,120,60,80,18),fn(e,t,n,100,50,["#e83a8a","#f78ab8"],50,14)};var un=5,Uf=!1,Ht=()=>(un=un*16807%2147483647)/2147483647,$e=(e,t,n,i)=>{xs[e]=[t,n],_i[e]=s=>{un=17+e.length*53,s.lineJoin=s.lineCap="round",Uf=!0;try{i(s,t,n)}finally{Uf=!1}}},us="rgba(52,34,40,.72)",Qe=Math.PI*2;function w(e,t,n,i=1.8){e.beginPath(),t(e),e.fillStyle=n,e.fill(),i&&(e.strokeStyle=us,e.lineWidth=i,e.stroke())}var ut=(e,t,n,i,s=6)=>r=>r.roundRect(e,t,n,i,s),q=(e,t,n,i=n,s=0)=>r=>r.ellipse(e,t,n,i,s,0,Qe),Be=e=>t=>{t.moveTo(...e[0]);for(let n of e.slice(1))t.lineTo(...n);t.closePath()};function le(e,t,n,i,s,...r){let o=e.createLinearGradient(t,n,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function Lt(e,t,n,i=us){if(e.strokeStyle=i,e.lineWidth=n,e.beginPath(),e.moveTo(...t[0]),t.length===3)e.quadraticCurveTo(...t[1],...t[2]);else for(let s of t.slice(1))e.lineTo(...s);e.stroke()}function Ve(e,t,n,i,s){let r=e.createRadialGradient(t,n,0,t,n,i);r.addColorStop(0,s),r.addColorStop(1,"rgba(255,220,140,0)"),e.save(),Uf&&(e.globalCompositeOperation="source-atop"),e.fillStyle=r,e.fillRect(t-i,n-i,i*2,i*2),e.restore()}function Kg(e,t,n,i,s){w(e,r=>{r.moveTo(t-8,i+s*.3),r.quadraticCurveTo(t,i-s*.6,(t+n)/2,i-s*.7),r.quadraticCurveTo(n,i-s*.6,n+8,i+s*.3);for(let o=n;o>t;o-=34){let a=s*(.35+Ht()*.6);r.quadraticCurveTo(o-8,i+a+10,o-17,i+s*.2)}r.closePath()},"#fbfdff",1.4)}function Ii(e,t,n,i,s,r=5){w(e,o=>{for(let a=0;a<r*2;a++){let l=-Math.PI/2+a*Math.PI/r,c=a%2?i*.45:i;a?o.lineTo(t+Math.cos(l)*c,n+Math.sin(l)*c):o.moveTo(t+Math.cos(l)*c,n+Math.sin(l)*c)}o.closePath()},s,1.4)}function co(e,t,n,i,s){w(e,q(t-16*i,n,18*i,11*i,-.4),s,1.2),w(e,q(t+16*i,n,18*i,11*i,.4),s,1.2),w(e,q(t,n,7*i),s,1.2)}function Nl(e,t,n,i,s,r,o){w(e,ut(t,n,i,s,6),r),w(e,ut(t-6,n-4,i+12,s*.22,6),r),e.fillStyle=o,e.fillRect(t+i/2-i*.07,n-4,i*.14,s+4),co(e,t+i/2,n-10,Math.min(i,s)/90,o)}function Ns(e,t,n,i){e.save(),e.textAlign="center",e.fillStyle=n,e.shadowColor="rgba(0,0,0,.3)",e.shadowBlur=12,Yi(e,t,460,i,680,72,Ne,"italic 700"),e.restore()}function Os(e,t){w(e,ut(70,70,780,890,24),t,0)}function vd(e,t,n=80,i=80,s=760,r=860){for(let o=0;o<t;o++)w(e,q(n+Ht()*s,i+Ht()*r,2+Ht()*4),`rgba(255,255,255,${.5+Ht()*.5})`,0)}$e("snowCottage",900,720,e=>{w(e,ut(140,70,70,190,4),"#8a3a2e");for(let[t,n,i]of[[175,40,26],[205,10,20],[240,-10,16]])w(e,q(t,n+20,i),"rgba(240,244,250,.9)",1);w(e,ut(130,330,640,360,6),le(e,0,330,0,690,"#c0623c","#9a4428"));for(let t=360;t<680;t+=36)Lt(e,[[140,t],[760,t]],1.2,"rgba(70,30,20,.25)");w(e,Be([[60,360],[450,70],[840,360]]),le(e,0,70,0,360,"#4a6a8a","#2e4a66")),Kg(e,60,840,345,46),w(e,Be([[440,90],[450,80],[460,90],[652,232],[248,232]]),"#fbfdff",1.2);for(let[t,n]of[[220,"#ff6b6b"],[300,"#ffd24a"],[380,"#6bd0ff"],[520,"#9bff8a"],[600,"#ff6b6b"],[680,"#ffd24a"]]){let i=380-Math.abs(450-t)*.08;Ve(e,t,i,26,"rgba(255,230,150,.8)"),w(e,q(t,i,9,12),n,1)}for(let t of[190,590])Ve(e,t+60,470,120,"rgba(255,214,120,.75)"),w(e,ut(t,420,120,110,8),"#ffd877"),Lt(e,[[t+60,420],[t+60,530]],5,"#7a3a22"),Lt(e,[[t,475],[t+120,475]],5,"#7a3a22"),w(e,ut(t-10,528,140,16,4),"#fbfdff",1.2);w(e,t=>{t.moveTo(380,690),t.lineTo(380,520),t.arc(450,520,70,Math.PI,0),t.lineTo(520,690),t.closePath()},"#5e2a1a");for(let t=0;t<16;t++){let n=t/16*Qe;w(e,q(450+Math.cos(n)*34,540+Math.sin(n)*34,12,9,n),t%2?"#2f7a45":"#3f8f52",.8)}co(e,450,574,.9,"#d42a2a"),w(e,q(500,610,7),"#f0c050",1),w(e,t=>{t.moveTo(20,720),t.quadraticCurveTo(200,650,450,680),t.quadraticCurveTo(700,650,880,720),t.closePath()},"#fbfdff",1.4)});function jg(e,t,n,i){w(e,ut(t-i*.04,n-i*.12,i*.08,i*.12,3),"#6a4228");for(let s=0;s<5;s++){let r=n-i*(.1+s*.17),o=i*(.34-s*.055),a=r-i*.26;w(e,Be([[t,a],[t+o,r],[t-o,r]]),le(e,t-o,0,t+o,0,"#3f7d55","#255a3c","#163f2a"),1.4),w(e,l=>{l.moveTo(t-o*.95,r),l.quadraticCurveTo(t-o*.4,r-i*.06,t,r-i*.03),l.quadraticCurveTo(t+o*.4,r-i*.07,t+o*.95,r),l.quadraticCurveTo(t,r+i*.03,t-o*.95,r)},"#f6faff",1)}w(e,s=>{s.moveTo(t,n-i*.95),s.lineTo(t+i*.06,n-i*.84),s.lineTo(t-i*.06,n-i*.84),s.closePath()},"#f6faff",1)}$e("snowPine",380,640,e=>jg(e,190,630,620));$e("santa",440,560,e=>{w(e,Be([[300,150],[420,230],[400,400],[260,380]]),"#9a6a3a"),w(e,q(350,160,50,30),"#9a6a3a"),Lt(e,[[320,170],[350,185],[380,170]],3);for(let t of[-1,1])w(e,ut(220+t*40-26,470,52,80,14),"#2b2224");w(e,Be([[120,480],[160,250],[280,250],[320,480]]),le(e,0,250,0,480,"#e03a36","#b21f22")),w(e,ut(116,462,208,28,12),"#fbf7f0"),w(e,ut(212,250,16,220,4),"#fbf7f0",1.2),w(e,ut(140,380,160,26,4),"#2b2224"),w(e,ut(204,378,32,30,4),"#f0c050",1.4);for(let t of[-1,1])w(e,ut(220+t*92-22,270,44,130,20),"#c92a2a"),w(e,q(220+t*92,410,24,20),"#2f6b45");w(e,q(220,190,58,56),"#f8d2b8"),w(e,t=>{t.moveTo(150,190),t.quadraticCurveTo(150,330,220,345),t.quadraticCurveTo(290,330,290,190),t.quadraticCurveTo(220,230,150,190)},"#fbfbf8"),w(e,q(200,220,22,12,.3),"#fbfbf8",1),w(e,q(240,220,22,12,-.3),"#fbfbf8",1),w(e,q(220,200,11,9),"#e88a7a",1);for(let t of[-1,1])w(e,q(220+t*22,180,5,6),"#2b2224",0);for(let t of[-1,1])w(e,q(220+t*36,205,10,6),"rgba(240,120,110,.45)",0);w(e,t=>{t.moveTo(158,150),t.quadraticCurveTo(210,30,320,110),t.lineTo(290,150),t.closePath()},"#d42a2a"),w(e,ut(150,136,140,30,14),"#fbf7f0"),w(e,q(326,116,18),"#fbf7f0")});$e("reindeer",480,460,e=>{for(let[t,n]of[[150,140],[190,200],[320,310],[360,370]])w(e,ut(Math.min(t,n)-10,280,22,150,10),"#8a5a36");for(let t of[140,200,310,370])w(e,ut(t-13,420,26,22,6),"#3a2a22");w(e,q(260,270,140,70),le(e,0,200,0,340,"#b07a4a","#8a5a36")),w(e,q(260,300,90,34),"#e8cfae",0),w(e,q(118,250,18,26,-.5),"#fbf7f0",1.2),w(e,Be([[340,240],[380,140],[430,160],[400,260]]),"#a06c40"),w(e,q(410,130,48,40,.2),"#b07a4a"),w(e,q(445,150,24,18,.3),"#d8b48a",1.2),Ve(e,462,148,26,"rgba(255,80,80,.7)"),w(e,q(462,148,12),"#e0303a",1.2),w(e,q(400,118,7,8),"#2b2224",0),w(e,q(372,100,18,9,-.7),"#8a5a36",1.2);for(let t of[-1,1]){let n=400+t*16;Lt(e,[[n,92],[n+t*10,50],[n+t*30,10]],8,"#6a4228"),Lt(e,[[n+t*6,62],[n+t*34,52],[n+t*46,30]],6,"#6a4228"),Lt(e,[[n+t*14,36],[n-t*6,20],[n-t*10,4]],6,"#6a4228")}Lt(e,[[350,250],[380,230],[420,210]],10,"#c92a2a"),w(e,q(372,262,14),"#f0c050",1.4)});$e("candyCanes",300,420,e=>{for(let[t,n]of[[110,1],[210,.85]]){e.save(),e.translate(t,410),e.scale(n,n);let i=new Path2D("M0 0 L0 -300 C0 -380 -100 -380 -100 -300");e.lineWidth=40,e.strokeStyle=us,e.stroke(i),e.lineWidth=36,e.strokeStyle="#fbfbf8",e.stroke(i),e.setLineDash([22,22]),e.lineWidth=36,e.strokeStyle="#d42a2a",e.stroke(i),e.restore(),e.setLineDash([])}co(e,120,150,1,"#2f7a45")});$e("xmasGifts",540,380,e=>{Nl(e,40,170,200,200,"#d42a2a","#f0c050"),Nl(e,250,210,240,160,"#2f7a45","#fbf7f0"),Nl(e,150,60,150,112,"#f0c050","#d42a2a"),Nl(e,330,110,110,98,"#6aa8e4","#fbf7f0")});we.xmasVillage=(e,t)=>{Os(e,le(e,0,70,0,960,"#0d1838","#1d3566","#4a6aa0")),e.save(),e.globalAlpha=.5;for(let n=0;n<3;n++)w(e,i=>{i.moveTo(70,380+n*40),i.bezierCurveTo(300,250+n*30,600,470+n*20,850,330+n*40),i.lineTo(850,380+n*40),i.bezierCurveTo(600,520,300,300+n*30,70,430+n*40),i.closePath()},["#3fe0a8","#5ab8f0","#9a7ae8"][n],0);e.restore(),un=211;for(let n=0;n<160;n++)w(e,q(90+Ht()*740,90+Ht()*520,1+Ht()*2.5),"#fff",0);Ve(e,640,330,180,"rgba(255,240,190,.55)"),w(e,q(640,330,95),"#fdf3c4",0),e.fillStyle="rgba(20,24,50,.85)",e.save(),e.translate(510,300),e.scale(.9,.9);for(let n=0;n<3;n++){let i=60+n*70;e.beginPath(),e.ellipse(i,30,26,12,0,0,Qe),e.fill(),e.fillRect(i+14,6,6,20),e.beginPath(),e.moveTo(i+16,6),e.lineTo(i+6,-14),e.lineTo(i+24,-4),e.fill(),e.fillRect(i-20,36,4,22),e.fillRect(i+14,36,4,22)}e.beginPath(),e.moveTo(-60,20),e.quadraticCurveTo(-60,60,-10,60),e.lineTo(40,60),e.lineTo(40,30),e.lineTo(-20,30),e.lineTo(-30,0),e.closePath(),e.fill(),e.fillRect(-60,62,110,5),e.strokeStyle="rgba(20,24,50,.85)",e.lineWidth=2,e.beginPath(),e.moveTo(40,34),e.lineTo(200,30),e.stroke(),e.restore(),w(e,n=>{n.moveTo(70,760),n.quadraticCurveTo(260,640,470,740),n.quadraticCurveTo(680,650,850,720),n.lineTo(850,960),n.lineTo(70,960),n.closePath()},"#dce8f6",0),w(e,n=>{n.moveTo(70,840),n.quadraticCurveTo(330,740,560,830),n.quadraticCurveTo(720,780,850,810),n.lineTo(850,960),n.lineTo(70,960),n.closePath()},"#f4f8fd",0);for(let[n,i,s]of[[150,760,.6],[240,720,.45],[720,730,.55],[800,760,.4]])e.fillStyle="#28406a",e.fillRect(n-40*s,i-70*s,80*s,70*s),e.beginPath(),e.moveTo(n-52*s,i-70*s),e.lineTo(n,i-120*s),e.lineTo(n+52*s,i-70*s),e.fill(),e.fillStyle="#ffd877",e.fillRect(n-12*s,i-50*s,24*s,22*s);vd(e,90),Ns(e,t.cover,"#fff5d6",200)};Fe.xmasVillage=e=>{un=223;for(let t=0;t<40;t++){let n=200+t*26,i=760-t*12+Math.sin(t)*20;w(e,q(n+t%2*22,i,9,13,.6),"rgba(160,180,210,.35)",0)}for(let t=0;t<160;t++)w(e,q(Ht()*1400,Ht()*1e3,2+Ht()*3),"rgba(170,200,240,.45)",0)};$e("fireplace",900,660,e=>{w(e,ut(80,120,740,540,8),le(e,0,120,0,660,"#d8c2a8","#b89e80")),e.save(),e.beginPath(),e.rect(84,124,732,532),e.clip();for(let t=150;t<650;t+=44)for(let n=50+t/44%2*40;n<830;n+=80)w(e,ut(n,t,74,38,4),"rgba(160,100,70,.28)",0);e.restore(),w(e,ut(40,100,820,50,8),"#7a4a2e"),w(e,t=>{t.moveTo(250,660),t.lineTo(250,360),t.arc(450,360,200,Math.PI,0),t.lineTo(650,660),t.closePath()},"#2a1a16"),Ve(e,450,560,230,"rgba(255,170,60,.85)"),w(e,ut(320,590,260,34,14),"#6a3a1e"),w(e,ut(350,565,220,30,14),"#8a4a26");for(let[t,n,i]of[[390,170,"#f04a1a"],[450,230,"#ff7a1a"],[510,160,"#f04a1a"],[450,150,"#ffd24a"],[420,110,"#ffe68a"],[485,100,"#ffe68a"]])w(e,s=>{s.moveTo(t-40,575),s.quadraticCurveTo(t-46,575-n*.6,t,575-n),s.quadraticCurveTo(t+46,575-n*.6,t+40,575),s.closePath()},i,0);for(let t=70;t<840;t+=30)w(e,q(t,100+Math.sin(t/40)*8,22,14,t/50),t%60?"#2f7a45":"#3f8f52",.8);for(let t of[150,330,570,750])w(e,q(t,96,10),"#d42a2a",1);for(let[t,n]of[[170,"#d42a2a"],[320,"#2f7a45"],[580,"#d42a2a"],[730,"#2f7a45"]]){w(e,i=>{i.moveTo(t-30,150),i.lineTo(t+30,150),i.lineTo(t+30,260),i.quadraticCurveTo(t+30,300,t+70,300),i.quadraticCurveTo(t+96,330,t+60,340),i.lineTo(t-10,340),i.quadraticCurveTo(t-30,330,t-30,290),i.closePath()},n),w(e,ut(t-36,140,72,34,10),"#fbf7f0");for(let i=0;i<3;i++)w(e,q(t-10+i*14,220+i*24,5),"#fbf7f0",0)}for(let t of[200,700])w(e,ut(t-12,40,24,62,4),"#fbf3e0"),Ve(e,t,30,40,"rgba(255,210,120,.9)"),w(e,q(t,28,7,14),"#ffb030",0)});$e("xmasTreeBig",600,860,e=>{w(e,Be([[230,860],[370,860],[390,760],[210,760]]),"#c92a2a"),w(e,ut(200,748,200,26,8),"#e04a3a"),w(e,ut(285,700,30,60,4),"#6a4228");for(let n=0;n<5;n++){let i=720-n*125,s=260-n*46;w(e,r=>{r.moveTo(300,i-190);for(let o=0;o<=8;o++)r.lineTo(300+s-s*2*o/8,i+(o%2?-14:10));r.closePath()},le(e,300-s,0,300+s,0,"#3f8f58","#2a6a44","#184a30"))}for(let n=0;n<4;n++){let i=640-n*125,s=220-n*46;Lt(e,[[300-s,i],[300,i+40],[300+s*.9,i-20]],6,"#f0c050")}un=41;let t=["#e0303a","#f0c050","#6aa8e4","#fbf7f0","#c76ad8"];for(let n=0;n<34;n++){let i=Math.floor(Ht()*5),s=700-i*125-Ht()*120,r=(260-i*46)*((700-i*125-s+20)/210)*.85,o=300+(Ht()*2-1)*r;Ve(e,o,s,18,"rgba(255,230,160,.5)"),w(e,q(o,s,11),t[n%t.length],1.2)}Ve(e,300,70,90,"rgba(255,230,140,.9)"),Ii(e,300,72,52,"#ffd24a")});$e("armchair",480,460,e=>{for(let t of[110,370])w(e,ut(t-10,390,20,64,6),"#5a3220");w(e,ut(100,40,280,280,60),le(e,0,40,0,320,"#b8343c","#8a2028"));for(let t=150;t<360;t+=50)Lt(e,[[t,70],[t,290]],2,"rgba(60,10,20,.3)");w(e,ut(80,270,320,130,40),"#a02a32");for(let t of[40,360])w(e,ut(t,180,80,220,36),"#c03a42");e.save(),e.beginPath(),e.moveTo(230,150),e.lineTo(350,160),e.lineTo(366,330),e.lineTo(246,336),e.closePath(),e.fillStyle="#f4e6c8",e.fill(),e.clip();for(let t=0;t<6;t++)e.fillStyle="rgba(47,122,69,.45)",e.fillRect(230+t*26,140,9,210),e.fillRect(220,160+t*30,160,9);e.restore(),e.strokeStyle=us,e.lineWidth=1.6,e.beginPath(),e.moveTo(230,150),e.lineTo(350,160),e.lineTo(366,330),e.lineTo(246,336),e.closePath(),e.stroke();for(let t=250;t<366;t+=12)Lt(e,[[t,334],[t-2,352]],3,"#e8d4b0")});$e("catSleep",400,240,e=>{w(e,q(200,190,180,44),"#6a8ac0"),w(e,q(200,178,160,30),"#86a6d6",0),w(e,q(200,135,110,64),le(e,0,70,0,200,"#f6b46a","#e08a3a"));for(let t=0;t<4;t++)Lt(e,[[150+t*30,85],[145+t*30,105],[150+t*30,125]],4,"rgba(160,80,20,.5)");Lt(e,[[300,160],[330,110],[270,80]],22,us),Lt(e,[[300,160],[330,110],[270,80]],18,"#e89a4a"),w(e,q(110,140,52,44),"#f6b46a");for(let t of[-1,1])w(e,Be([[110+t*20,108],[110+t*44,80],[110+t*44,122]]),"#f0a050",1.4);for(let t of[-1,1])Lt(e,[[110+t*22,142],[110+t*14,148],[110+t*6,142]],3);w(e,q(110,156,5,4),"#e86a6a",0),e.fillStyle="rgba(80,100,160,.8)",e.font=`700 34px ${Ne}`,e.fillText("z",60,70),e.font=`700 24px ${Ne}`,e.fillText("z",40,40)});$e("cocoa",340,280,e=>{for(let[t,n]of[[90,"#d42a2a"],[230,"#2f7a45"]]){for(let i=0;i<2;i++)Lt(e,[[t-14+i*26,110],[t-30+i*26,70],[t-10+i*26,20]],6,"rgba(255,255,255,.7)");w(e,i=>{i.arc(t+64,190,30,-1.2,1.2)},"rgba(0,0,0,0)",10),Lt(e,[[t+58,165],[t+96,190],[t+58,220]],12,n),w(e,ut(t-64,120,128,150,22),n),w(e,q(t,124,62,14),"#6a3a1e");for(let i=0;i<4;i++)w(e,ut(t-40+i*20,108+i%2*6,18,16,4),"#fbf7f0",1);for(let i=0;i<6;i++)w(e,q(t-40+i*16,200,4),"#fbf7f0",0)}});we.xmasHearth=(e,t)=>{Os(e,le(e,0,70,0,960,"#2f5a46","#244a3a"));for(let n=90;n<850;n+=60)w(e,ut(n,70,24,890,0),"rgba(255,240,200,.06)",0);un=233;for(let n=120;n<940;n+=90)for(let i=120+n/90%2*30;i<830;i+=120)Ii(e,i,n,8,"rgba(255,214,120,.35)",4);w(e,ut(240,330,440,420,16),"#5a3a26",0),w(e,ut(262,352,396,376,6),le(e,0,352,0,728,"#0e1a3a","#2c4a7a")),un=241;for(let n=0;n<40;n++)w(e,q(270+Ht()*380,360+Ht()*360,2+Ht()*3),"#fff",0);w(e,q(560,450,40),"#fdf3c4",0),w(e,n=>{n.moveTo(262,640),n.quadraticCurveTo(420,590,658,650),n.lineTo(658,728),n.lineTo(262,728),n.closePath()},"#eef4fb",0),w(e,ut(452,352,16,376,0),"#5a3a26",0),w(e,ut(262,532,396,14,0),"#5a3a26",0),w(e,ut(226,738,468,26,6),"#6a4a30",0);for(let n=90;n<840;n+=28)w(e,q(n,120+Math.sin(n/50)*26,20,13,n/40),n%56?"#2f7a45":"#3f8f52",0);for(let n=120;n<840;n+=90)Ve(e,n,130+Math.sin(n/50)*26,26,"rgba(255,220,140,.7)"),w(e,q(n,130+Math.sin(n/50)*26,8,11),["#ff6b6b","#ffd24a","#6bd0ff"][n/90%3|0],0);Ns(e,t.cover,"#ffe9b0",250)};Fe.xmasHearth=e=>{for(let t=0;t<1e3;t+=90)for(let n=t/90%2?-100:0;n<1400;n+=260)w(e,ut(n,t,256,86,4),"rgba(140,90,50,.16)",0);w(e,q(700,620,420,230),"rgba(170,40,50,.55)",0),w(e,q(700,620,360,190),"rgba(240,220,180,.35)",0),w(e,q(700,620,290,150),"rgba(170,40,50,.45)",0)};function Nf(e,t,n,i,s,r){for(let o=0;o<14;o++){let a=o/14*Qe;w(e,q(t+Math.cos(a)*i*.55,n+Math.sin(a)*i*.55,i*.5,i*.36,a),s,.6)}w(e,q(t,n,i*.55),r,.8)}function Qg(e,t,n,i,s){w(e,Be([[t-i/2,n],[t+i/2,n],[t+i*.38,n+s],[t-i*.38,n+s]]),"#c8643a"),w(e,ut(t-i/2-6,n-8,i+12,22,6),"#d8784a")}function Ol(e,t,n,i,s,r){Lt(e,[[t,n],[(t+i)/2+20,(n+s)/2],[i,s]],8,"#5e3a24");for(let o=0;o<16;o++){let a=.3+o/16*.7,l=t+(i-t)*a+Ht()*50-25,c=n+(s-n)*a+Ht()*50-25;for(let h=0;h<5;h++)w(e,q(l+Math.cos(h*1.26)*9,c+Math.sin(h*1.26)*9,8),r[o%r.length],0);w(e,q(l,c,4),"#c2185b",0)}}$e("flowerBike",820,600,e=>{for(let t of[190,630]){w(e,q(t,480,108),"rgba(0,0,0,0)",0),e.strokeStyle=us,e.lineWidth=14,e.beginPath(),e.arc(t,480,104,0,Qe),e.stroke(),e.strokeStyle="#3a3a3a",e.lineWidth=10,e.beginPath(),e.arc(t,480,104,0,Qe),e.stroke();for(let n=0;n<12;n++){let i=n/12*Qe;Lt(e,[[t,480],[t+Math.cos(i)*100,480+Math.sin(i)*100]],1.5,"#888")}w(e,q(t,480,12),"#c8c8c8",1.2)}for(let[t,n]of[[[190,480],[380,470]],[[380,470],[330,320]],[[330,320],[190,480]],[[330,320],[560,330]],[[560,330],[380,470]],[[560,330],[630,480]],[[560,330],[585,260]]])Lt(e,[t,n],14,us),Lt(e,[t,n],10,"#2f6aa8");Lt(e,[[560,250],[600,250],[620,230]],8,"#3a3a3a"),w(e,q(326,306,34,12),"#3a2a22"),w(e,ut(80,280,200,20,4),"#7a4a2e"),Ol(e,170,290,40,60,["#f48fb1","#f8bbd0","#ec6f98"]),Ol(e,200,290,250,20,["#f48fb1","#f8bbd0","#ec6f98"]),Ol(e,230,290,360,70,["#ffd21f","#ffe45c","#f9b800"]),w(e,Be([[600,260],[780,260],[760,390],[620,390]]),"#c89a5a");for(let t=280;t<390;t+=22)Lt(e,[[606,t],[774,t]],2,"rgba(90,60,30,.4)");for(let[t,n,i]of[[630,230,34],[690,215,38],[750,230,34],[660,250,30],[725,250,30]])Nf(e,t,n,i,"#f9a51a","#e8780a");w(e,ut(680,140,60,40,6),"#d42a2a"),e.fillStyle="#ffe27a",e.font=`700 26px ${Ne}`,e.textAlign="center",e.fillText("Xuân",710,168)});$e("kumquat",480,660,e=>{w(e,Be([[150,540],[330,540],[310,650],[170,650]]),"#f6f2ea");for(let t=0;t<3;t++)Lt(e,[[160+t*6,560+t*30],[320-t*6,560+t*30]],4,"#2a5a9a");w(e,ut(140,528,200,24,8),"#2a5a9a"),Lt(e,[[240,530],[230,440],[240,360]],18,"#6a4228"),un=77;for(let t=0;t<130;t++){let n=Ht()*Qe,i=Math.sqrt(Ht());w(e,q(240+Math.cos(n)*190*i,250+Math.sin(n)*200*i,22,12,Ht()*3),["#2f7a45","#3f8f52","#245e38"][t%3],.6)}for(let t=0;t<46;t++){let n=Ht()*Qe,i=Math.sqrt(Ht())*.95,s=240+Math.cos(n)*180*i,r=250+Math.sin(n)*190*i;w(e,q(s,r,13),le(e,s-10,r-10,s+10,r+10,"#ffb84a","#f07a10"),1),w(e,q(s-4,r-4,3),"rgba(255,255,255,.6)",0)}for(let[t,n]of[[120,230],[330,180],[200,330],[360,320]])Lt(e,[[t+16,n-30],[t+16,n]],2,"#f0c050"),w(e,ut(t,n,32,46,4),"#d42a2a",1.4),w(e,q(t+16,n+20,7),"#f0c050",0)});$e("marigolds",560,320,e=>{for(let[t,n]of[[110,1],[280,1.15],[450,1]]){Qg(e,t,200,150*n,110);for(let[i,s,r]of[[-42,-6,34],[0,-30,40],[42,-6,34],[-20,10,30],[22,12,30]])Nf(e,t+i*n,190+s*n,r*n,t===280?"#ffcf1f":"#f9a51a",t===280?"#f0a000":"#e8780a")}});$e("aoDai",380,660,e=>{Ol(e,260,260,360,40,["#f48fb1","#f8bbd0","#ec6f98"]);for(let t of[-1,1])w(e,ut(180+t*22-14,500,28,150,10),"#fbf7f0");w(e,t=>{t.moveTo(150,250),t.lineTo(230,250),t.quadraticCurveTo(250,420,280,620),t.lineTo(200,600),t.closePath()},"#e0303a"),w(e,t=>{t.moveTo(150,250),t.lineTo(230,250),t.quadraticCurveTo(200,430,120,630),t.lineTo(110,590),t.quadraticCurveTo(140,420,150,250)},le(e,0,250,0,630,"#d42a2a","#a81e22")),w(e,ut(140,170,100,120,30),"#d42a2a");for(let t=0;t<6;t++)Nf(e,160+t%3*30,200+Math.floor(t/3)*40,9,"#f0c050","#e89a10");w(e,ut(240,180,30,110,14),"#d42a2a"),w(e,q(260,286,15),"#f6cdb2"),w(e,ut(120,180,30,110,14),"#d42a2a"),w(e,q(140,290,15),"#f6cdb2"),w(e,ut(176,140,28,34,8),"#f6cdb2"),w(e,q(190,100,48,54),"#f6cdb2"),w(e,t=>{t.moveTo(140,100),t.quadraticCurveTo(140,30,190,40),t.quadraticCurveTo(250,30,242,100),t.quadraticCurveTo(250,220,228,260),t.lineTo(212,120),t.quadraticCurveTo(190,70,160,110),t.lineTo(150,180),t.closePath()},"#2b2224");for(let t of[-1,1])Lt(e,[[190+t*18-6,104],[190+t*18,100],[190+t*18+6,104]],3);Lt(e,[[180,128],[190,134],[200,128]],3,"#c44a4a");for(let t of[-1,1])w(e,q(190+t*26,120,9,5),"rgba(240,120,110,.4)",0);w(e,q(232,66,10),"#ffd21f",1)});we.tetMarket=(e,t)=>{Os(e,le(e,0,70,0,960,"#ffe9c4","#fcd2a6","#f7b98a")),Ve(e,460,330,260,"rgba(255,240,200,.9)");let n=[["#f6d36a",90],["#9fd0c8",230],["#f4a48a",370],["#f6d36a",510],["#b8c8f0",650],["#f4a48a",790]];for(let[i,s]of n){let r=430+s/140%2*50;w(e,ut(s-66,r,132,960-r,2),i,1.2),w(e,Be([[s-76,r],[s,r-40],[s+76,r]]),"#a43a28",1.2);for(let o of[50,170])w(e,ut(s-44,r+o,34,60,3),"#4a6a5a",1),w(e,ut(s+10,r+o,34,60,3),"#4a6a5a",1);w(e,ut(s-56,r+128,112,10,2),"#7a4a2e",0),w(e,Be([[s+50,r+20],[s+50,r+70],[s+92,r+45]]),"#d42a2a",.8),Ii(e,s+64,r+45,7,"#ffd24a")}for(let i=0;i<2;i++){let s=380+i*40;Lt(e,[[70,s],[460,s+50],[850,s]],2,"#6a4a2a");for(let r=1;r<12;r++){let o=r/12,a=70+780*o,l=s+200*o*(1-o)*1;w(e,q(a,l+18,14,18),i?"#ffb020":"#d42a2a",1)}}un=251;for(let i=0;i<60;i++)w(e,q(90+Ht()*740,260+Ht()*600,6,4,Ht()*3),["#f48fb1","#ffd21f"][i%2],0);Ns(e,t.cover,"#b3201c",220)};Fe.tetMarket=e=>{for(let t=0;t<1e3;t+=100)for(let n=t/100%2?-60:0;n<1400;n+=120)w(e,ut(n+3,t+3,114,94,6),"rgba(160,90,60,.14)",0);un=263;for(let t=0;t<120;t++)w(e,q(Ht()*1400,Ht()*1e3,9,6,Ht()*3),["rgba(244,143,177,.8)","rgba(255,210,31,.8)"][t%2],0)};function ty(e,t,n,i,s,r){for(let o=n;o<s;o+=22)for(let a=t+(o-n)/22%2*14;a<i;a+=28)e.strokeStyle=r,e.lineWidth=3,e.beginPath(),e.arc(a,o,12,0,Math.PI),e.stroke()}$e("lionDance",900,600,e=>{for(let t of[520,600,760,840]){w(e,ut(t-26,420,52,150,20),"#ffd24a"),w(e,q(t,572,40,22),"#fbf7f0");for(let n=0;n<4;n++)w(e,q(t-26+n*17,560,12),"#fbf7f0",.8)}w(e,t=>{t.moveTo(330,200),t.quadraticCurveTo(560,150,880,280),t.quadraticCurveTo(900,380,860,440),t.lineTo(440,450),t.closePath()},le(e,0,150,0,450,"#ffcf3a","#f07a10")),ty(e,450,230,860,420,"rgba(200,40,30,.55)");for(let t=440;t<870;t+=22)w(e,q(t,450,14,22),t%44?"#fbf7f0":"#ff8ab0",.8);for(let[t,n]of[[880,300],[870,340],[884,380]])w(e,q(t,n,22,16,.6),"#fbf7f0",.8);w(e,q(250,270,230,210),le(e,0,60,0,480,"#e83a2a","#b81e1e")),w(e,t=>{t.moveTo(60,360),t.quadraticCurveTo(250,520,440,360),t.quadraticCurveTo(250,440,60,360)},"#fbf7f0");for(let t=0;t<7;t++)w(e,Be([[110+t*44,380+Math.sin(t/6*Math.PI)*30],[132+t*44,380+Math.sin(t/6*Math.PI)*30],[121+t*44,410+Math.sin(t/6*Math.PI)*30]]),"#fbf7f0",1);w(e,q(250,120,160,70),"#2f8f52");for(let t=0;t<18;t++){let n=Math.PI+t/17*Math.PI;w(e,q(250+Math.cos(n)*200,260+Math.sin(n)*190,26,18,n),t%2?"#fbf7f0":"#ff8ab0",1)}w(e,q(250,90,34),le(e,220,60,280,120,"#e8f4ff","#8ab0d8"),2),Ve(e,240,80,20,"rgba(255,255,255,.9)"),w(e,t=>{t.moveTo(240,58),t.quadraticCurveTo(246,16,272,6),t.quadraticCurveTo(262,34,262,58),t.closePath()},"#ffd24a");for(let t of[-1,1]){let n=250+t*90;w(e,q(n,220,58,52),"#fbf7f0",2),w(e,q(n+t*6,226,30,34),"#2b2224"),w(e,q(n+t*14,212,10),"#fff",0);for(let i=0;i<6;i++)Lt(e,[[n-50+i*20,172],[n-54+i*20,150]],5,"#2b2224");w(e,i=>{i.moveTo(n-64,168),i.quadraticCurveTo(n,130,n+64,168),i.quadraticCurveTo(n,150,n-64,168)},"#ffd24a")}for(let t=0;t<9;t++)w(e,q(130+t*30,452+Math.sin(t/8*Math.PI)*26,13,28),"#fbf7f0",1);w(e,t=>{t.moveTo(196,262),t.quadraticCurveTo(250,236,304,262),t.quadraticCurveTo(330,318,286,334),t.lineTo(214,334),t.quadraticCurveTo(170,318,196,262)},"#ffd24a"),w(e,ut(236,254,28,60,12),"#f07a10",0);for(let t of[-1,1])w(e,q(250+t*26,318,11,8),"#a81e1e",1);for(let t=0;t<6;t++)w(e,q(150+t*40,340,8),"#ffd24a",.8)});$e("ongDia",400,600,e=>{for(let t of[-1,1])w(e,ut(200+t*40-22,490,44,100,12),"#2b2224");w(e,q(200,400,150,130),le(e,0,270,0,530,"#f6c84a","#d89a1a")),w(e,q(200,420,90,90),"#f8d8b8"),Lt(e,[[200,380],[200,470]],2,"rgba(160,100,80,.4)"),w(e,ut(60,330,280,26,10),"#d42a2a"),w(e,Be([[330,230],[400,150],[400,320]]),"#e8d29a");for(let t=0;t<6;t++)Lt(e,[[330,240+t*4],[398,160+t*30]],2,"rgba(140,100,40,.6)");w(e,q(330,250,22,18),"#f8d8b8"),w(e,q(200,170,116,112),le(e,0,60,0,280,"#ffc0b0","#f49a8a"));for(let t of[-1,1])Lt(e,[[200+t*56-24,140],[200+t*56,124],[200+t*56+24,140]],7),w(e,q(200+t*66,190,22,14),"rgba(240,80,90,.4)",0);w(e,t=>{t.moveTo(130,200),t.quadraticCurveTo(200,300,270,200),t.quadraticCurveTo(200,230,130,200)},"#b8303a"),w(e,t=>{t.moveTo(150,210),t.quadraticCurveTo(200,240,250,210),t.lineTo(245,220),t.quadraticCurveTo(200,245,155,220),t.closePath()},"#fbf7f0",0),w(e,q(200,100,70,20),"rgba(255,255,255,.3)",0)});$e("lionDrum",440,420,e=>{for(let[t,n]of[[[100,400],[160,230]],[[340,400],[280,230]],[[220,410],[220,260]]])Lt(e,[t,n],18,us),Lt(e,[t,n],14,"#7a4a2e");w(e,ut(80,130,280,170,30),le(e,0,130,0,300,"#e03a2a","#a81e1e")),w(e,q(220,130,140,40),"#f4e2c0"),w(e,q(220,130,90,24),"rgba(200,160,100,.35)",0);for(let t=96;t<350;t+=22)w(e,q(t,150,5),"#f0c050",.8),w(e,q(t,282,5),"#f0c050",.8);w(e,q(220,215,36),"#f0c050",1.4),e.fillStyle="#b81e1e",e.font=`700 40px ${Ne}`,e.textAlign="center",e.fillText("福",220,230),Lt(e,[[300,40],[250,110]],10,"#7a4a2e"),Lt(e,[[150,30],[200,108]],10,"#7a4a2e"),w(e,q(300,36,12),"#d42a2a",1),w(e,q(150,26,12),"#d42a2a",1)});we.tetLion=(e,t)=>{Os(e,le(e,0,70,0,960,"#2a0e2e","#6a1430","#b8302a")),un=271;for(let[n,i,s,r]of[[200,330,110,"#ffd24a"],[650,280,130,"#ff7aa8"],[430,470,90,"#7ad8ff"],[760,520,80,"#ffd24a"],[140,560,70,"#ff9a4a"]]){Ve(e,n,i,s*.8,"rgba(255,230,180,.35)");for(let o=0;o<24;o++){let a=o/24*Qe,l=s*(.75+Ht()*.3);Lt(e,[[n+Math.cos(a)*s*.2,i+Math.sin(a)*s*.2],[n+Math.cos(a)*l,i+Math.sin(a)*l]],3,r),w(e,q(n+Math.cos(a)*(l+8),i+Math.sin(a)*(l+8),4),r,0)}}e.fillStyle="#3a0e1e";for(let[n,i,s]of[[160,220,170],[460,300,230],[760,220,160]]){let r=840-s;e.fillRect(n-i/2+20,r+40,i-40,s+120),e.beginPath(),e.moveTo(n-i/2-20,r+50),e.quadraticCurveTo(n-i/4,r+30,n,r),e.quadraticCurveTo(n+i/4,r+30,n+i/2+20,r+50),e.closePath(),e.fill(),e.fillStyle="#ffcf6a";for(let o=0;o<3;o++)e.fillRect(n-50+o*40,r+80,22,30);e.fillStyle="#3a0e1e"}for(let n=1;n<9;n++){let i=70+n*87,s=760+Math.sin(n)*10;Ve(e,i,s,34,"rgba(255,120,80,.6)"),w(e,q(i,s,18,22),"#e83a2a",1)}Ns(e,t.cover,"#ffe27a",200)};Fe.tetLion=e=>{un=281;for(let t=0;t<260;t++)w(e,ut(Ht()*1400,Ht()*1e3,14,7,2),["rgba(220,40,30,.55)","rgba(240,190,60,.55)"][t%2],0);for(let t=120;t<1400;t+=240)for(let n=120;n<1e3;n+=240)e.strokeStyle="rgba(180,60,30,.25)",e.lineWidth=6,e.beginPath(),e.arc(t,n,60,0,Qe),e.stroke()};var Tn=["#e8403a","#f0c040","#3a7ad8","#4ab870","#a858d0","#ff8a3a"];function Df(e,t,n,i,s,r){w(e,a=>{a.moveTo(t,n+s),a.lineTo(t,n+i/2),a.arc(t+i/2,n+i/2,i/2,Math.PI,0),a.lineTo(t+i,n+s),a.closePath()},le(e,0,n,0,n+s,...r),2.4),Lt(e,[[t+i/2,n+4],[t+i/2,n+s]],2,"rgba(60,40,40,.6)");for(let a=1;a<3;a++)Lt(e,[[t,n+i/2+(s-i/2)*a/3],[t+i,n+i/2+(s-i/2)*a/3]],2,"rgba(60,40,40,.6)")}function ey(e,t,n,i){Ve(e,t,n,i*1.8,"rgba(255,220,150,.7)"),w(e,q(t,n,i+10),"#e8dcc4",2);for(let s=0;s<12;s++){let r=s/12*Qe,o=(s+1)/12*Qe;w(e,a=>{a.moveTo(t,n),a.arc(t,n,i,r,o),a.closePath()},Tn[s%Tn.length],1.6)}for(let s=0;s<12;s++){let r=(s+.5)/12*Qe;w(e,q(t+Math.cos(r)*i*.62,n+Math.sin(r)*i*.62,i*.13),"rgba(255,255,255,.55)",0)}w(e,q(t,n,i*.3),"#f0c040",1.6),Ii(e,t,n,i*.2,"#fff6d0")}function ao(e,t,n=26){for(let i=0;i<t.length-1;i++){let[s,r]=t[i],[o,a]=t[i+1],l=Math.max(1,Math.round(Math.hypot(o-s,a-r)/n));for(let c=0;c<l;c++){let h=s+(o-s)*c/l,f=r+(a-r)*c/l;Ve(e,h,f,14,"rgba(255,230,150,.75)"),w(e,q(h,f,5,6),Tn[(i*7+c)%Tn.length],.8)}}}function yd(e,t,n,i,s="#f0c040"){w(e,ut(t-4*i,n,8*i,40*i,2),s,1.2),w(e,ut(t-14*i,n+10*i,28*i,8*i,2),s,1.2)}function lo(e,t,n,i,s="smile"){w(e,q(t,n,i),"#f8d2b8",1.4);for(let r of[-1,1])w(e,q(t+r*i*.36,n-i*.05,i*.09,i*.12),"#2b2224",0);for(let r of[-1,1])w(e,q(t+r*i*.55,n+i*.3,i*.18,i*.11),"rgba(240,120,110,.45)",0);s==="sing"?w(e,q(t,n+i*.42,i*.16,i*.2),"#a83a3a",0):Lt(e,[[t-i*.22,n+i*.35],[t,n+i*.5],[t+i*.22,n+i*.35]],2.4,"#a83a3a")}$e("church",900,900,e=>{w(e,ut(290,846,320,54,4),"#cfc8bc"),w(e,ut(320,820,260,30,4),"#ddd6ca");for(let t of[130,650])w(e,ut(t,330,120,530,4),le(e,0,330,0,860,"#f8f0e0","#e4d6bc")),w(e,Be([[t-12,340],[t+60,170],[t+132,340]]),le(e,t,0,t+120,0,"#5a7ac0","#2e4a8a")),yd(e,t+60,128,1,"#f0c040"),Df(e,t+34,390,52,130,["#3a7ad8","#a858d0","#e8403a"]),Df(e,t+34,580,52,130,["#f0c040","#4ab870","#3a7ad8"]),w(e,q(t+60,365,16),"#f0c040",1.4);w(e,ut(240,430,420,430,4),le(e,0,430,0,860,"#fbf4e6","#eadcc2")),w(e,Be([[226,440],[450,286],[674,440]]),le(e,0,286,0,440,"#d4605a","#a8383a")),w(e,ut(370,160,160,290,4),le(e,0,160,0,450,"#fbf4e6","#eadcc2")),w(e,Be([[356,172],[450,24],[544,172]]),le(e,356,0,544,0,"#6a8ad0","#2e4a8a")),yd(e,450,-12,1.1,"#ffd24a"),Ve(e,450,6,50,"rgba(255,230,140,.8)"),w(e,q(450,236,30),"#fbf4e6",1.6),w(e,q(450,236,24),"#f6e8c8",0),Lt(e,[[450,236],[450,218]],3,"#2b2224"),Lt(e,[[450,236],[464,240]],3,"#2b2224"),w(e,t=>{t.moveTo(418,440),t.lineTo(418,330),t.arc(450,330,32,Math.PI,0),t.lineTo(482,440),t.closePath()},"#2b3a5a"),w(e,q(450,360,20,24),"#f0c040",1.4),Lt(e,[[450,384],[450,398]],4,"#a8781a"),ey(e,450,560,74),Ve(e,450,760,140,"rgba(255,200,110,.8)"),w(e,t=>{t.moveTo(384,820),t.lineTo(384,720),t.arc(450,720,66,Math.PI,0),t.lineTo(516,820),t.closePath()},le(e,0,660,0,820,"#ffe6a0","#ffb84a"),3),Lt(e,[[450,660],[450,820]],3,"#a8681a");for(let t=0;t<14;t++){let n=t/14*Qe;w(e,q(450+Math.cos(n)*26,636+Math.sin(n)*26,10,7,n),t%2?"#2f7a45":"#3f8f52",.8)}co(e,450,660,.7,"#d42a2a");for(let t of[270,590])Df(e,t,640,50,120,["#e8403a","#f0c040","#4ab870"]);ao(e,[[226,440],[450,286],[674,440]]),ao(e,[[356,172],[450,24],[544,172]],24),ao(e,[[118,340],[190,170],[262,340]],24),ao(e,[[638,340],[710,170],[782,340]],24)});$e("starLanterns",380,540,e=>{for(let[t,n,i,s,r]of[[120,210,92,"#e8403a","#ffb0a0"],[270,360,78,"#f0c040","#fff0a0"],[110,440,50,"#3a7ad8","#a8d0ff"]]){Lt(e,[[t,0],[t,n-i]],2.4,"#6a4a2a"),Ve(e,t,n,i*1.5,"rgba(255,220,140,.6)"),Ii(e,t,n,i,s),Ii(e,t,n,i*.58,r),w(e,q(t,n,i*.16),"#fff6d0",1);for(let o=-2;o<=2;o++)Lt(e,[[t+o*5,n+i*.5],[t+o*7,n+i*.5+60]],2.5,s)}});$e("choirKids",560,500,e=>{let t=(n,i,s,r)=>{e.save(),e.translate(n,500),e.scale(i,i),w(e,Be([[-70,0],[-48,-230],[48,-230],[70,0]]),s),w(e,Be([[-58,-170],[-46,-240],[46,-240],[58,-170],[0,-140]]),"#fbf7f0"),w(e,ut(-46,-210,92,62,6),"#d42a2a"),w(e,ut(-42,-206,40,54,3),"#fbf7f0",1),w(e,ut(2,-206,40,54,3),"#fbf7f0",1);for(let o of[-1,1])w(e,q(o*50,-182,14,12),"#f8d2b8",1.2);w(e,q(0,-296,58,56),r),lo(e,0,-282,48,"sing"),w(e,o=>{o.moveTo(-52,-300),o.quadraticCurveTo(0,-360,52,-300),o.quadraticCurveTo(0,-318,-52,-300)},r,0),e.restore()};t(110,1,"#c92a2a","#3a2a22"),t(280,1.12,"#2a5aa8","#6a3a1e"),t(450,.96,"#2f7a45","#2b2224"),e.textAlign="center";for(let[n,i,s,r]of[[60,70,"#e8403a","♪"],[200,40,"#3a7ad8","♫"],[360,60,"#a858d0","♪"],[500,90,"#f0a020","♫"]])e.fillStyle=s,e.font=`700 54px ${Ne}`,e.fillText(r,n,i+40)});$e("poinsettia",320,340,e=>{w(e,Be([[90,240],[230,240],[214,336],[106,336]]),le(e,0,240,0,336,"#f0c040","#c8901a")),w(e,ut(80,230,160,24,8),"#d8a830"),co(e,160,282,.8,"#d42a2a");for(let[t,n,i,s]of[[110,7,"#2f7a45",.2],[92,7,"#d42a2a",0],[64,6,"#e8403a",.5]])for(let r=0;r<n;r++){let o=s+r/n*Qe;w(e,q(160+Math.cos(o)*t*.5,130+Math.sin(o)*t*.42,t*.52,t*.2,o),i,1.2)}for(let t=0;t<6;t++)w(e,q(150+t%3*10,124+Math.floor(t/3)*10,5),"#f0c040",.6)});we.xmasChurch=(e,t)=>{Os(e,le(e,0,70,0,960,"#120f3a","#2a2470","#5a3a8a")),un=301;for(let n=0;n<140;n++)w(e,q(90+Ht()*740,90+Ht()*600,1+Ht()*2.4),"#fff",0);for(let n=0;n<40;n++){let i=90+Ht()*740,s=500+Ht()*300;Ve(e,i,s,20+Ht()*30,["rgba(255,120,120,.45)","rgba(255,220,120,.45)","rgba(120,180,255,.45)","rgba(140,255,170,.4)"][n%4])}Ve(e,640,330,170,"rgba(255,240,190,.6)");for(let n=0;n<8;n++){let i=n/8*Qe;Lt(e,[[640,330],[640+Math.cos(i)*(n%2?70:140),330+Math.sin(i)*(n%2?70:140)]],3,"rgba(255,240,190,.8)")}Lt(e,[[640,330],[430,470],[180,520]],6,"rgba(255,240,200,.5)"),Ii(e,640,330,34,"#fff6d0",4),e.fillStyle="#1a1840";for(let n=0;n<14;n++){let i=70+n*58,s=60+n*37%90;e.fillRect(i,900-s,50,s+60),e.fillStyle="#ffd877";for(let r=0;r<3;r++)(n+r)%2&&e.fillRect(i+10+r*12,900-s+16,8,10);e.fillStyle="#1a1840"}w(e,ut(70,890,780,70,0),"#2a2458",0),ao(e,[[70,120],[250,170],[460,130],[670,175],[850,125]],30),Ns(e,t.cover,"#ffe9a8",250)};Fe.xmasChurch=e=>{for(let t=0;t<1e3;t+=60)for(let n=t/60%2?-40:0;n<1400;n+=80)w(e,ut(n+4,t+4,72,52,14),"rgba(110,100,140,.16)",0);w(e,Be([[600,0],[800,0],[900,1e3],[500,1e3]]),"rgba(180,40,50,.5)",0),w(e,Be([[620,0],[780,0],[870,1e3],[530,1e3]]),"rgba(200,60,60,.35)",0),un=311;for(let t=0;t<50;t++)Ve(e,Ht()*1400,Ht()*1e3,30,["rgba(255,200,120,.35)","rgba(150,180,255,.3)"][t%2])};$e("nativity",900,640,e=>{Ve(e,450,30,70,"rgba(255,240,180,.95)"),Ii(e,450,34,28,"#ffe27a"),w(e,ut(150,220,600,420,4),le(e,0,220,0,640,"#8a5a36","#5e3a22"));for(let t=170;t<740;t+=40)Lt(e,[[t,230],[t,630]],3,"rgba(50,30,20,.35)");Ve(e,450,500,300,"rgba(255,214,120,.85)");for(let t of[120,750])w(e,ut(t,190,32,450,6),"#6a4228");w(e,Be([[50,230],[450,70],[850,230],[820,262],[450,118],[80,262]]),le(e,0,70,0,262,"#e8c46a","#b8893a"));for(let t=0;t<30;t++){let n=70+t*26;Lt(e,[[n,240-Math.abs(450-n)*.38+12],[n+6,262-Math.abs(450-n)*.38+30]],3,"#a87a2a")}w(e,q(450,620,360,40),"#e8c46a",1.2);for(let t=0;t<40;t++)Lt(e,[[120+t*17,610],[126+t*17,586+t%3*6]],3,"#c89a3a");w(e,t=>{t.moveTo(230,610),t.quadraticCurveTo(200,430,280,330),t.quadraticCurveTo(350,420,340,610),t.closePath()},le(e,0,330,0,610,"#4a7ad8","#2a4a9a")),w(e,ut(262,440,40,60,16),"#fbf7f0",1.2),lo(e,282,368,32),w(e,t=>{t.moveTo(246,380),t.quadraticCurveTo(250,320,282,322),t.quadraticCurveTo(318,320,320,384),t.quadraticCurveTo(300,340,282,344),t.quadraticCurveTo(262,340,246,380)},"#4a7ad8"),Ve(e,282,340,50,"rgba(255,240,160,.6)"),Lt(e,[[690,300],[690,612]],8,"#6a4228"),w(e,t=>{t.moveTo(560,612),t.quadraticCurveTo(560,400,610,330),t.lineTo(670,330),t.quadraticCurveTo(700,420,680,612),t.closePath()},le(e,0,330,0,612,"#b8783a","#8a5226")),w(e,ut(590,420,90,20,6),"#5e8a4a",1),lo(e,640,290,36),w(e,t=>{t.moveTo(612,300),t.quadraticCurveTo(640,360,668,300),t.quadraticCurveTo(640,320,612,300)},"#7a5236"),w(e,t=>{t.moveTo(598,298),t.quadraticCurveTo(604,240,640,242),t.quadraticCurveTo(676,240,682,298),t.quadraticCurveTo(660,262,640,264),t.quadraticCurveTo(620,262,598,298)},"#e8d8b0"),w(e,q(682,400,14),"#f8d2b8",1),w(e,Be([[370,520],[530,520],[510,590],[390,590]]),"#8a5a36");for(let t of[390,500])Lt(e,[[t,580],[t-14,618]],8,"#6a4228");for(let t=0;t<18;t++)Lt(e,[[376+t*9,524],[372+t*9,500+t%3*6]],3,"#e8c46a");Ve(e,450,500,70,"rgba(255,250,210,.9)"),w(e,q(456,508,50,22),"#fbf7f0",1.4),lo(e,418,502,18),w(e,q(418,492,30,8),"rgba(255,220,100,.6)",0)});$e("sheep",420,280,e=>{let t=(n,i,s,r)=>{e.save(),e.translate(n,i),e.scale(s*r,s);for(let o of[-50,-20,30,56])w(e,ut(o-8,40,16,60,6),"#3a3434");for(let[o,a,l]of[[-60,0,40],[-20,-24,44],[26,-20,42],[60,4,38],[0,22,46],[-40,28,36],[44,28,36]])w(e,q(o,a,l),"#fbfbf8",1.2);w(e,q(-96,-10,30,36,.3),"#4a4444"),w(e,q(-112,-36,16,8,-.6),"#4a4444",1),w(e,q(-90,-40,22,14),"#fbfbf8",1),w(e,q(-104,-14,4),"#fff",0),e.restore()};t(150,160,1,1),t(310,200,.72,-1)});$e("angel",400,480,e=>{for(let t of[-1,1]){w(e,q(200+t*100,190,120,60,t*-.6),le(e,200,100,200+t*200,260,"#ffffff","#ffe6a8"),1.6);for(let n=0;n<4;n++)Lt(e,[[200+t*40,210-n*10],[200+t*(140+n*10),150-n*22]],2,"rgba(200,160,80,.5)")}w(e,Be([[120,470],[170,220],[230,220],[280,470]]),le(e,0,220,0,470,"#fbf7f0","#e8dcf8")),w(e,ut(160,300,80,16,6),"#f0c040",1),Lt(e,[[230,250],[300,200],[330,150]],10,"#e8b030"),w(e,Be([[320,160],[370,110],[352,176]]),"#f0c040"),w(e,q(250,260,14),"#f8d2b8",1),w(e,q(200,170,50,46),"#f6c84a"),lo(e,200,176,38),w(e,t=>{t.ellipse(200,106,46,12,0,0,Qe)},"rgba(0,0,0,0)",0),e.strokeStyle="#f0c040",e.lineWidth=9,e.beginPath(),e.ellipse(200,104,44,11,0,0,Qe),e.stroke(),Ve(e,200,104,60,"rgba(255,230,140,.6)");for(let[t,n]of[[60,80],[340,300],[90,380],[350,60]])Ii(e,t,n,12,"#ffe27a",4)});we.xmasNativity=(e,t)=>{Os(e,le(e,0,70,0,960,"#1a1650","#5a3a8a","#e8789a","#ffc08a")),un=321;for(let n=0;n<120;n++)w(e,q(90+Ht()*740,90+Ht()*420,1+Ht()*2.2),"#fff",0);Ve(e,460,330,230,"rgba(255,245,200,.75)");for(let n=0;n<16;n++){let i=n/16*Qe;Lt(e,[[460,330],[460+Math.cos(i)*(n%2?90:220),330+Math.sin(i)*(n%2?90:220)]],n%2?2:4,"rgba(255,245,210,.75)")}Ii(e,460,330,40,"#fffbe6",4),w(e,n=>{n.moveTo(70,760),n.quadraticCurveTo(300,640,520,730),n.quadraticCurveTo(700,680,850,720),n.lineTo(850,960),n.lineTo(70,960),n.closePath()},"#7a4a7a",0),w(e,n=>{n.moveTo(70,850),n.quadraticCurveTo(360,760,600,840),n.quadraticCurveTo(760,810,850,830),n.lineTo(850,960),n.lineTo(70,960),n.closePath()},"#4a2a5a",0),e.fillStyle="#3a2048",e.fillRect(640,600,90,100),e.beginPath(),e.moveTo(630,604),e.lineTo(685,560),e.lineTo(740,604),e.fill(),e.fillRect(670,520,30,60),e.beginPath(),e.moveTo(664,524),e.lineTo(685,476),e.lineTo(706,524),e.fill(),e.fillRect(682,452,6,26),e.fillRect(674,460,22,6),e.fillStyle="#ffd877",e.beginPath(),e.arc(685,630,12,0,Qe),e.fill(),e.fillRect(676,660,18,40);for(let[n,i]of[[150,160],[210,120],[800,140]]){e.fillStyle="#2a1a3a",e.fillRect(n-5,900-i,10,i);for(let s=0;s<6;s++)e.beginPath(),e.ellipse(n+Math.cos(s*1.05)*30,900-i+Math.sin(s*1.05)*12,40,10,s*1.05,0,Qe),e.fill()}Ns(e,t.cover,"#fff3d6",200)};Fe.xmasNativity=e=>{un=331;for(let t=0;t<420;t++){let n=Ht()*1400,i=Ht()*1e3,s=Ht()*3;Lt(e,[[n,i],[n+Math.cos(s)*30,i+Math.sin(s)*30]],3,["rgba(200,150,60,.45)","rgba(170,120,50,.4)"][t%2])}};function ny(e,t,n,i){w(e,q(t,n,i),"#fbfbf8",1.4);for(let s=0;s<8;s+=2)w(e,r=>{r.moveTo(t,n),r.arc(t,n,i,s/8*Qe,(s+1)/8*Qe),r.closePath()},"#e8403a",0)}$e("gingerHouse",640,660,e=>{w(e,ut(440,90,60,140,4),"#a85a28"),w(e,ut(430,80,80,20,8),"#fbfbf8",1.2),w(e,ut(100,320,440,330,8),le(e,0,320,0,650,"#c87a3a","#a85a28")),w(e,Be([[50,340],[320,110],[590,340]]),le(e,0,110,0,340,"#9a4e22","#7a3a18"));for(let t=0;t<=14;t++){let n=t/14;w(e,q(50+270*n,340-230*n,16),"#fbfbf8",1),w(e,q(320+270*n,110+230*n,16),"#fbfbf8",1)}un=351;for(let t=0;t<12;t++){let n=.15+Ht()*.7,i=t%2?1:-1,s=320+i*270*n*.85,r=110+230*n*.85+30;w(e,q(s,r,15,12),Tn[t%Tn.length],1.2)}for(let t=110;t<530;t+=30)Lt(e,[[t,336],[t+15,356],[t+30,336]],5,"#fbfbf8");w(e,t=>{t.moveTo(260,650),t.lineTo(260,520),t.arc(320,520,60,Math.PI,0),t.lineTo(380,650),t.closePath()},"#f48fb1",2),Lt(e,[[268,520],[320,468],[372,520]],8,"#fbfbf8"),w(e,q(358,590,8),"#f0c040",1);for(let t of[130,420]){w(e,ut(t,420,90,80,10),"#ffe08a",2),Lt(e,[[t+45,420],[t+45,500]],6,"#fbfbf8"),Lt(e,[[t,460],[t+90,460]],6,"#fbfbf8");for(let n=0;n<5;n++)w(e,q(t+9+n*18,506,9,7),"#fbfbf8",0)}for(let[t,n]of[[200,600],[440,600],[120,560],[520,560]])ny(e,t,n,24);for(let t=130;t<520;t+=46)w(e,q(t,400,8),Tn[(t/46|0)%Tn.length],.8)});$e("lollipops",320,560,e=>{for(let[t,n,i,s]of[[100,150,90,0],[230,270,70,2],[110,360,54,4]]){Lt(e,[[t,n],[t,560]],12,us),Lt(e,[[t,n],[t,560]],9,"#fbfbf8"),w(e,q(t,n,i),"#fbfbf8",1.6);for(let r=0;r<10;r++)w(e,o=>{o.moveTo(t,n),o.arc(t,n,i,r/10*Qe+r*.05,(r+.5)/10*Qe+r*.05+.3),o.closePath()},Tn[(r+s)%Tn.length],0);w(e,q(t,n,i*.25),"#fbfbf8",1),w(e,q(t-i*.35,n-i*.4,i*.18,i*.1,-.6),"rgba(255,255,255,.7)",0),co(e,t,n+i+16,.7,Tn[(s+3)%Tn.length])}});$e("toySoldier",280,640,e=>{w(e,q(140,620,110,18),"#4ab870",1.6);for(let t of[-1,1])w(e,ut(140+t*26-18,420,36,180,8),"#2a4a9a"),Lt(e,[[140+t*26,424],[140+t*26,596]],5,"#fbfbf8"),w(e,ut(140+t*26-22,586,44,30,8),"#2b2224");w(e,ut(84,250,112,190,20),le(e,0,250,0,440,"#e03a36","#b21f22")),Lt(e,[[92,260],[188,430]],10,"#fbfbf8"),Lt(e,[[188,260],[92,430]],10,"#fbfbf8");for(let t=0;t<4;t++)w(e,q(140,280+t*40,6),"#f0c040",1);for(let t of[-1,1])w(e,ut(140+t*66-16,260,32,150,14),"#d42a2a"),w(e,q(140+t*66,414,16),"#fbfbf8",1.2),w(e,ut(140+t*66-20,250,40,24,10),"#f0c040",1.2);lo(e,140,210,46),w(e,t=>{t.moveTo(110,226),t.quadraticCurveTo(140,216,170,226),t.quadraticCurveTo(140,240,110,226)},"#fbfbf8"),w(e,ut(92,40,96,136,30),"#2b2224"),w(e,ut(88,160,104,22,6),"#f0c040",1.2),w(e,q(176,70,14,30,.3),"#e8403a",1.2),Lt(e,[[96,180],[140,252],[184,180]],4,"#f0c040")});we.xmasCandy=(e,t)=>{Os(e,le(e,0,70,0,960,"#ffd6e8","#e8f4ff","#d8f6ea")),un=361;for(let n=0;n<9;n++){let i=80+n*92;e.save(),e.globalAlpha=.28,w(e,ut(i,70,30,890,0),Tn[n%Tn.length],0),e.restore()}for(let[n,i,s]of[[150,360,1],[620,300,1.3],[400,470,.8]])for(let[r,o,a]of[[0,0,40],[42,-18,46],[88,0,36],[44,12,48]])w(e,q(n+r*s,i+o*s,a*s,a*.72*s),"rgba(255,255,255,.95)",0);for(let n=0;n<7;n++){let i=130+n*110,s=560+n%2*60;Lt(e,[[i,s+50],[i+10,s+140]],2,"#6a4a6a"),w(e,q(i,s,34,42),Tn[n%Tn.length],1.4),w(e,q(i-10,s-14,8,12,-.4),"rgba(255,255,255,.6)",0)}for(let n=0;n<160;n++)w(e,ut(90+Ht()*740,90+Ht()*860,14,5,2),Tn[n%Tn.length],0);for(let n=0;n<40;n++)Ii(e,90+Ht()*740,90+Ht()*860,5+Ht()*6,"#ffffff",6);w(e,n=>{n.moveTo(70,860);for(let i=70;i<=850;i+=60)n.quadraticCurveTo(i+30,820,i+60,860);n.lineTo(850,960),n.lineTo(70,960),n.closePath()},"#fbfbf8",0),Ns(e,t.cover,"#c2386a",220)};Fe.xmasCandy=e=>{for(let t=0;t<1e3;t+=100)for(let n=0;n<1400;n+=100)(n+t)/100%2&&w(e,ut(n,t,100,100,0),"rgba(244,143,177,.28)",0);un=371;for(let t=0;t<220;t++)e.save(),e.translate(Ht()*1400,Ht()*1e3),e.rotate(Ht()*3),w(e,ut(-9,-3,18,6,3),Tn[t%Tn.length],0),e.restore()};we.christmas=(e,t)=>{Os(e,le(e,0,70,0,960,"#0b1e3a","#16365e","#2d5d7c")),e.save(),e.globalAlpha=.45;for(let n=0;n<2;n++)w(e,i=>{i.moveTo(70,330+n*50),i.bezierCurveTo(330,200+n*40,560,440,850,300+n*50),i.lineTo(850,350+n*50),i.bezierCurveTo(560,500,330,260+n*40,70,380+n*50),i.closePath()},["#3fe0a8","#7a9af0"][n],0);e.restore(),un=381;for(let n=0;n<200;n++)w(e,q(90+Ht()*740,90+Ht()*640,1+Ht()*2.6),"#fff",0);Ve(e,700,250,120,"rgba(255,240,190,.5)"),w(e,q(700,250,62),"#fdf3c4",0);for(let n=0;n<13;n++){let i=90+n*62,s=120+Ht()*140;w(e,Be([[i-48,900],[i,900-s],[i+48,900]]),n%2?"#12402e":"#1a5238",0),w(e,Be([[i-14,900-s*.72],[i,900-s],[i+14,900-s*.72]]),"#eef6ff",0)}w(e,ut(70,860,780,100,20),"#e8f3fa",0),ao(e,[[70,120],[270,175],[460,130],[660,180],[850,120]],28),vd(e,70),Ns(e,t.cover,"#fff5d6",330)};function ho(e,t,n,i){let s=e.createLinearGradient(0,0,0,1e3);t.forEach((r,o)=>s.addColorStop(o/(t.length-1),r)),e.fillStyle=s,e.fillRect(0,0,1400,1e3);for(let[r,o,a,l]of n)Ve(e,r,o,a,l);un=401;for(let r=0;r<i[0];r++)w(e,q(Ht()*1400,Ht()*1e3,1+Ht()*i[2]),i[1],0)}we.kiriChurch=e=>ho(e,["#ffe9a8","#ffc870","#ff9a5a"],[[700,600,420,"rgba(255,220,150,.55)"],[300,300,160,"rgba(160,200,255,.35)"]],[160,"rgba(255,255,255,.8)",2.2]);we.kiriVillage=e=>ho(e,["#fff4c8","#ffd98a","#ffb870"],[[1e3,300,260,"rgba(255,245,200,.6)"],[500,800,300,"rgba(255,200,120,.35)"]],[180,"rgba(255,255,255,.85)",2.4]);we.kiriTet=e=>ho(e,["#fff2a8","#ffd24a","#ffa82a"],[[700,650,480,"rgba(255,230,140,.6)"],[250,250,160,"rgba(255,200,90,.4)"]],[120,"rgba(255,226,122,.8)",2.6]);we.kiriLove=e=>ho(e,["#fff0e0","#ffd0d8","#ffb0c0"],[[700,620,420,"rgba(255,235,220,.55)"]],[140,"rgba(255,255,255,.8)",2.2]);for(let e of["kiriChurch","kiriVillage","kiriTet","kiriLove"])Fe[e]=t=>{let n=t.createLinearGradient(0,0,0,1e3);n.addColorStop(0,"rgba(255,255,255,.18)"),n.addColorStop(1,"rgba(0,0,0,.18)"),t.fillStyle=n,t.fillRect(0,0,1400,1e3)};we.kiriMarket=e=>ho(e,["#fff2c8","#ffd08a","#ff9a7a"],[[700,600,420,"rgba(255,235,170,.6)"]],[140,"rgba(255,255,255,.8)",2.2]);we.kiriHoian=e=>ho(e,["#ffe9a8","#ffb860","#ff7a4a"],[[700,620,460,"rgba(255,220,140,.6)"]],[120,"rgba(255,240,200,.8)",2.4]);for(let e of["kiriMarket","kiriHoian"])Fe[e]=Fe.kiriChurch;var Pt=(e,t=.8)=>new jt({color:e,roughness:t});function Sd(e){let t=new WeakMap;return(n,i=!1)=>{if(t.has(n))return t.get(n);let s=new Bn(n);return s.colorSpace=an,s.anisotropy=e,i&&(s.userData.keep=!0,t.set(n,s)),s}}var Md=.075,Of=6;function Bf(e,t,n,i=0,s=!1){let r=n*(e.width/e.height),o=new Vn(r,n,i?48:1,1).translate(0,n/2,0);if(i){let u=o.attributes.position;for(let p=0;p<u.count;p++)u.setZ(p,i*u.getX(p)**2);o.computeVertexNormals()}let a=new lt(o,new jt({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82}));a.position.z=Md,a.receiveShadow=!0;let l=new jt({map:t,alphaTest:.5,side:ve,roughness:1});l.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(0.9, 0.84, 0.74);`)};let c=new Sn(o,l,Of),h=new Me;for(let u=0;u<Of;u++)c.setMatrixAt(u,h.makeTranslation(0,0,Md*u/Of));c.castShadow=!0,c.receiveShadow=!0;let f=new ue;if(f.add(a,c),s){let u=new lt(o,new jt({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82,side:Mn}));u.position.z=-.004,f.add(u)}return f.userData={front:a,width:r,height:n,source:e},f}var[bd,Ff]=Jn(1,1);function kf(e,t){return Ff.clearRect(0,0,1,1),Ff.drawImage(e,Math.floor(t.x*(e.width-1)),Math.floor((1-t.y)*(e.height-1)),1,1,0,0,bd.width,bd.height),Ff.getImageData(0,0,1,1).data[3]>100}var Fl=null;function Bl(e){if(!Fl){let[n,i]=Jn(128,128),s=i.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(50,25,15,.55)"),s.addColorStop(1,"rgba(50,25,15,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),Fl=new Bn(n),Fl.userData.keep=!0}let t=new lt(new Vn(1,1),new bn({map:Fl,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.scale.set(e*.95,.75,1),t}function Ed(e,t,n){let i=l=>{let c=n(m0());return c.repeat.set(.5,.5),new jt({map:c,color:l,roughness:.5})},s=i("#c4743c"),r=i("#8a4a26"),o=new ue,a=(l,c,h,f,u,p,_)=>{let x=new lt(new Xe(l,c,h),f);return x.position.set(u,p,_),x.castShadow=x.receiveShadow=!0,o.add(x),x};a(e,.12,.95,s,0,t,0),a(e*.9,t*.72,.08,r,0,t*.6,.3),a(e*.72,t*.4,.03,s,0,t*.6,.35);for(let l of[-1,1])a(.1,t,.8,r,l*(e/2-.12),t/2,0);return a(.55,.025,.4,Pt("#fffaf0"),e*.18,t+.075,.1).rotation.y=.2,o}function Td(e){let t=new ue,n=new jt({color:"#d8ae55",metalness:.75,roughness:.3});for(let h of[3.9,3.62]){let f=new lt(new Xi(h,.055,12,96,Math.PI),n);f.castShadow=!0,t.add(f)}let i=new Hn(new En([new st(-.17,0),new st(.17,0),new st(0,-.4)]));for(let h=1;h<16;h++){let f=h/16*Math.PI,u=new lt(i,new jt({color:e[h%e.length],side:ve,roughness:.9}));u.position.set(Math.cos(f)*3.55,Math.sin(f)*3.55,.02),u.castShadow=!0,t.add(u)}let s=new Sn(new Cn(.075,12,10),new jt({color:"#fff6e4",metalness:.1,roughness:.15}),41),r=new Me;for(let h=0;h<=40;h++)s.setMatrixAt(h,r.makeTranslation(Math.cos(h/40*Math.PI)*3.76,Math.sin(h/40*Math.PI)*3.76,0));t.add(s);let o=new Cn(.16,10,8).scale(1,1,.55),a=new Cn(.06,8,6),l=Pt("#ffd45a"),c=e.map(h=>Pt(h,.7));for(let h=0;h<30;h++){let f=h/30*.6,u=h%2?f:Math.PI-f,p=3.76+Math.sin(h*2.4)*.2,_=new ue;for(let m=0;m<5;m++){let d=new lt(o,c[h%c.length]);d.position.set(Math.cos(m*1.256)*.13,Math.sin(m*1.256)*.13,0),d.castShadow=!0,_.add(d)}let x=new lt(a,l);x.position.z=.1,_.add(x),_.position.set(Math.cos(u)*p,Math.sin(u)*p+.1,.1+h%3*.05),_.scale.setScalar(.6+h%4*.12),t.add(_)}return t}function wd(){let[e,t]=Jn(64,128),n=t.createRadialGradient(32,84,2,32,74,46);n.addColorStop(0,"#fffbe0"),n.addColorStop(.35,"rgba(255,190,80,.95)"),n.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=n,t.beginPath(),t.moveTo(32,4),t.bezierCurveTo(70,70,56,120,32,122),t.bezierCurveTo(8,120,-6,70,32,4),t.fill();let i=new Gi({map:new Bn(e),blending:Ps,depthWrite:!1}),s=new jt({color:"#fff3dc",roughness:.5,emissive:"#ff9a40",emissiveIntensity:.22}),r=new jt({color:"#c89a48",metalness:.8,roughness:.3}),o=new ue;o.userData.flames=[],o.userData.wax=s;let a=[];for(let[h,f,u]of[[-6.4,4.6,1.5],[-7.2,5.6,1],[6.4,4,1.7],[7.1,5.2,1.1]]){let p=new lt(new mn(.3,.32,u,24),s);p.position.set(h,u/2,f),p.castShadow=!0;let _=new lt(new mn(.6,.5,.1,28),r);_.position.set(h,.05,f);let x=new cs(i);x.position.set(h,u+.36,f),x.scale.set(.42,.84,1),o.add(p,_,x),o.userData.flames.push(x),a.push([p,_,x])}let l=[[-6.4,4.6],[-7.2,5.6],[6.4,4],[7.1,5.2]],c=[[-3.5,8.3],[-2.1,8.9],[3.4,8.2],[2.2,8.9]];return o.userData.arrange=h=>(h?c:l).forEach(([f,u],p)=>{for(let _ of a[p])_.position.x=f,_.position.z=u}),o}function Ad(e){let[t,n]=Jn(e.width,e.height);n.drawImage(e,0,0);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r+=4){let o=s[r]>150&&s[r+1]>120&&s[r]-s[r+2]>45&&s[r]-s[r+1]<70;s[r]=0,s[r+1]=o?82:190,s[r+2]=o?215:0}return n.putImageData(i,0,0),t}function Zi(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}var xe=e=>(e.castShadow=e.receiveShadow=!0,e);function ds(e){return new En(e.map(([t,n])=>new st(t,n)))}function qi(e,t,n){let i=[],s=t*10;for(let r=0;r<s;r++){let o=r/s*Math.PI*2,a=e+n*Math.abs(Math.sin(o*t/2));i.push([Math.cos(o)*a,Math.sin(o)*a])}return ds(i)}function $i(e,t,n,i){let s=xe(new lt(new kn(e,{depth:t,bevelEnabled:!1,curveSegments:8}),n));return s.rotation.x=-Math.PI/2,s.position.y=i,s}function kl(e){let t=new En;return t.moveTo(0,-e),t.bezierCurveTo(-e*1.7,e*.1,-e*.9,e*1.15,0,e*.45),t.bezierCurveTo(e*.9,e*1.15,e*1.7,e*.1,0,-e),t}function uo(e,t=5){let n=[];for(let i=0;i<t*2;i++){let s=Math.PI/2+i*Math.PI/t,r=i%2?e*.46:e;n.push([Math.cos(s)*r,Math.sin(s)*r])}return ds(n)}function iy(e){let[t,n]=Jn(2048,160),i=Zi(9);n.fillStyle=e,n.beginPath(),n.moveTo(0,0),n.lineTo(0,60);for(let r=0;r<2048;r+=64){let o=78+i()*66;n.bezierCurveTo(r+6,o+8,r+12,o+14,r+24,o+14),n.bezierCurveTo(r+44,o+14,r+40,52,r+64,60)}n.lineTo(2048,0),n.fill(),n.globalCompositeOperation="source-atop",n.strokeStyle="rgba(255,255,255,.5)",n.lineWidth=5;for(let r=14;r<2048;r+=64)n.beginPath(),n.moveTo(r,24),n.lineTo(r,62),n.stroke();let s=new Bn(t);return s.colorSpace=an,s}function Rd(e){let t=new ue,n=Pt("#fffaf4",.95),i=Pt(e.main,.9),s=Pt(e.deep,.9),r=Pt(e.cream,.9);t.add($i(qi(2.62,26,.2),.03,n,.02)),t.add($i(qi(2.34,22,.1),.03,Pt(e.pale,.95),.05));let o=new Sn(new Kr(.06,14).rotateX(-Math.PI/2),i,26),a=new Sn(new Hn(kl(.12)).rotateX(-Math.PI/2),s,22),l=new Je;for(let R=0;R<26;R++){let E=(R+.5)/26*Math.PI*2;l.position.set(Math.cos(E)*2.64,.056,Math.sin(E)*2.64),l.rotation.set(0,0,0),l.updateMatrix(),o.setMatrixAt(R,l.matrix)}for(let R=0;R<22;R++){let E=(R+.5)/22*Math.PI*2;l.position.set(Math.cos(E)*2.2,.085,Math.sin(E)*2.2),l.rotation.set(0,-E+Math.PI/2,0),l.updateMatrix(),a.setMatrixAt(R,l.matrix)}t.add(o,a);function c(R,E,A,I){let S=new lt(new mn(E-.2,E-.2,A,48),Pt(e.core,1));S.position.y=R+A/2,S.receiveShadow=!0,t.add(S);let M=xe(new Sn(new Xe(.26,A,.036),Pt("#ffffff",.95),I)),D=new Vt;for(let V=0;V<I;V++){let $=V/I*Math.PI*2;l.position.set(Math.cos($)*(E-.1),R+A/2,Math.sin($)*(E-.1)),l.rotation.set(0,-$,0),l.updateMatrix(),M.setMatrixAt(V,l.matrix),M.setColorAt(V,D.set(V%2?"#fffaf4":e.pale))}t.add(M),t.add($i(qi(E+.07,Math.round(E*15),.05),.07,i,R+A)),t.add($i(qi(E-.2,Math.round(E*13),.06),.03,r,R+A+.07));let F=xe(new lt(new mn(E+.09,E+.09,.46,72,1,!0),new jt({map:iy(e.main),alphaTest:.5,side:ve,roughness:.75})));F.position.y=R+A-.17,t.add(F);let k=xe(new Sn(new Cn(.07,12,9),Pt("#fffdf8",.35),Math.round(E*24)));for(let V=0;V<k.count;V++){let $=V/k.count*Math.PI*2;l.position.set(Math.cos($)*(E+.06),R+.06,Math.sin($)*(E+.06)),l.rotation.set(0,0,0),l.updateMatrix(),k.setMatrixAt(V,l.matrix)}t.add(k)}c(.08,1.95,1.15,92),c(1.33,1.36,.95,66),c(2.38,.74,.62,40);let h=xe(new Sn(new Cn(.15,16,12).scale(1,1.15,1),Pt(e.berry,.35),18)),f=new Sn(new Hn(uo(.13,6)).rotateX(-Math.PI/2),Pt(e.leaf,.9),18),u=0;for(let[R,E,A]of[[1.64,1.46,11],[1.05,2.5,7]])for(let I=0;I<A;I++,u++){let S=I/A*Math.PI*2+.3;l.rotation.set(0,I,0),l.position.set(Math.cos(S)*R,E,Math.sin(S)*R),l.updateMatrix(),h.setMatrixAt(u,l.matrix),l.position.y+=.165,l.updateMatrix(),f.setMatrixAt(u,l.matrix)}t.add(h,f);let p=xe(new lt(new mn(2.03,2.03,.22,72,1,!0),new jt({color:e.ribbon,side:ve,roughness:.5})));p.position.y=.46,t.add(p);let _=new jt({color:e.ribbon,side:ve,roughness:.5}),x=new En;x.moveTo(0,0),x.bezierCurveTo(.2,.42,.75,.46,.78,.06),x.bezierCurveTo(.75,-.36,.2,-.32,0,0);let m=ds([[0,0],[.34,-.66],[.5,-.5],[.66,-.6],[.14,0]]),d=new ue;for(let R of[1,-1])for(let[E,A]of[[m,0],[x,.05]]){let I=xe(new lt(new kn(E,{depth:.04,bevelEnabled:!1}),_));I.scale.x=R,I.position.z=A,d.add(I)}let v=xe(new lt(new Cn(.15,18,14),_));v.position.z=.1,d.add(v),d.position.set(0,.5,2.06),t.add(d);for(let[R,E]of[[-.32,.12],[.32,.12]]){let A=xe(new lt(new mn(.05,.05,.5,12),Pt(e.deep,.6)));A.position.set(R,3.34,E);let I=new lt(new Cn(.075,10,10).scale(1,1.9,1),new bn({color:"#ffc24a"}));I.position.set(R,3.72,E),t.add(A,I)}let y=xe(new lt(new kn(uo(.36),{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}),Pt("#ffd45e",.4)));y.position.set(0,3.62,-.04);let g=new lt(new mn(.025,.025,.4,8),Pt("#fff6e0"));return g.position.set(0,3.2,0),t.add(y,g),t}var fo=.075;function Hf(e,t,n){let i=xe(new lt(new kn(ds(e),{depth:fo*.82,bevelEnabled:!1}),Pt(n,1)));return i.position.z=t,i}function sy(e,t){let n=Zi(31+t*17),i=s=>{let r=[];for(let o=0;o<=1.75;o+=.125){let a=.52+.95*Math.exp(-o*3.1)+.1*Math.sin(o*5+s),l=a*a-e*e,c=o<.4?.2*Math.sin(e*8+s*2)*(.4-o)*2.5:0;r.push([s*Math.max(.05,Math.sqrt(Math.max(0,l))+c+(n()-.5)*.07),o])}return r};return[...i(-1),...i(1).reverse()]}function ry(){let e=new ue,t=["#c9a36a","#b98f58","#d4b27c","#a97f4c"];for(let d=0,v=-1.05;v<1.1;v+=fo,d++)e.add(Hf(sy(v,d),v,t[d%4]));for(let d=0;d<7;d++){let v=-.2+d*fo,y=.16-Math.abs(d-3)*.025;e.add(Hf([[.3,1.25],[.8,1.42+y],[1.5,1.36+y],[2.15,1.7+y],[2.2,1.6],[1.6,1.2-y],[.8,1.15-y],[.3,.95]],v,t[(d+1)%4]))}for(let[d,v]of[[1.5,.02],[1.78,.02]]){let y=new lt(new mn(.014,.014,.72,6),Pt("#7a5a38"));y.position.set(d,.98,v),e.add(y)}let n=xe(new lt(new Xe(.46,.05,.22),Pt("#a86a3c")));n.position.set(1.64,.62,.02),e.add(n);let i=["#e6cf9c","#dcc08a","#efdcb0"];for(let d=0;d<24;d++){let v=-.75+d*fo;e.add(Hf([[-1.05,1.62],[1.05,1.62],[1.12,1.76],[-1.12,1.76]],v,i[d%3]))}for(let d=0;d<18;d++){let v=-.62+d*fo,y=d===17,g=ds([[-.72,1.76],[.72,1.76],[.72,2.6],[0,3.1],[-.72,2.6]]);if(y){let E=A=>g.holes.push(new Wi(A.map(([I,S])=>new st(I,S))));E([[-.52,1.8],[-.12,1.8],[-.12,2.42],[-.52,2.42]]),E([[.16,2.08],[.52,2.08],[.52,2.44],[.16,2.44]])}let R=xe(new lt(new kn(g,{depth:fo*.82,bevelEnabled:!1}),Pt(i[d%3],1)));R.position.z=v,e.add(R)}let s=new lt(new Vn(1.3,.8),new jt({color:"#ffd98a",emissive:"#ffb648",emissiveIntensity:.55}));s.position.set(0,2.14,.652),e.add(s);for(let[d,v,y,g]of[[.34,2.26,.04,.36],[.34,2.26,.36,.04]]){let R=new lt(new Xe(y,g,.03),Pt("#7a4f30"));R.position.set(d,v,.7),e.add(R)}let r=["#3f6f94","#4c80a6","#34607f"];for(let d of[-1,1])for(let v=0;v<9;v++){let y=v/8,g=xe(new lt(new Xe(.2,.055,1.72),Pt(r[v%3],.9)));g.position.set(d*(.06+y*.92),3.16-y*.64,.05),g.rotation.z=-d*.3,e.add(g)}let o=xe(new lt(new Xe(.2,.46,.22),Pt("#b86a54")));o.position.set(.5,3.12,-.3),e.add(o);for(let d=0;d<11;d++){let v=xe(new lt(new Xe(.05,.32,.05),Pt("#c79d62")));v.position.set(-1+d*.2,1.92,1),!(d===2||d===3)&&e.add(v)}for(let[d,v]of[[.32,1.4],[-.9,.3]]){let y=xe(new lt(new Xe(v,.05,.06),Pt("#b88a50")));y.position.set(d,2.08,1),e.add(y)}for(let d of[-.62,-.28]){let v=xe(new lt(new Xe(.05,1.85,.06),Pt("#b88a50")));v.position.set(d,.88,1.28),v.rotation.x=-.24,e.add(v)}for(let d=0;d<8;d++){let v=new lt(new Xe(.36,.045,.06),Pt("#d2ab70"));v.position.set(-.45,.14+d*.21,1.46-d*.05),e.add(v)}let a=new En;for(let d=0;d<5;d++){let v=d/5*Math.PI*2+Math.PI/2,y=(g,R)=>[Math.cos(v+R)*g,Math.sin(v+R)*g];d||a.moveTo(...y(.045,-.62)),a.lineTo(...y(.12,-.42)),a.lineTo(...y(.155,-.14)),a.lineTo(...y(.125,0)),a.lineTo(...y(.155,.14)),a.lineTo(...y(.12,.42)),a.lineTo(...y(.045,.62))}let l=new Hn(a),c=[[0,4.35,-.35,1.5,.85,.9],[-1.25,3.65,-.2,1.15,.72,.85],[1.3,3.7,-.25,1.2,.72,.85],[-1.95,2.85,0,.85,.6,.7],[1.95,2.75,.1,.85,.62,.7],[0,3.75,-.75,1.7,.8,.5],[-.95,4.1,.25,.8,.5,.5],[.95,4.1,.2,.8,.5,.5],[2.1,2.1,.15,.5,.4,.45]],h=Zi(77),f=[];for(;f.length<1500;){let[d,v,y,g,R,E]=c[Math.floor(h()*c.length)],A=h()*Math.PI*2,I=h()*2-1,S=.62+.38*h(),M=Math.sqrt(1-I*I),D=d+Math.cos(A)*M*g*S,F=v+Math.sin(A)*M*R*S,k=Math.round((y+I*E*S)/.09)*.09;Math.abs(D)<.95&&F<3.05&&k>-.5||f.push([D,F,k])}let u=xe(new Sn(l,new jt({color:"#ffffff",roughness:.95,side:ve}),f.length)),p=["#f7b7c8","#f29cb4","#fbd2dc","#ea86a4","#ffe6ea"],_=new Je,x=new Vt;f.forEach(([d,v,y],g)=>{_.position.set(d,v,y),_.rotation.set((h()-.5)*.5,(h()-.5)*.7,h()*6),_.scale.setScalar(.9+h()*.75),_.updateMatrix(),u.setMatrixAt(g,_.matrix),u.setColorAt(g,x.set(p[Math.floor(h()*5)]))}),e.add(u);let m=Pt("#a97f4c",1);for(let[d,v,y,g,R]of[[-.6,1.7,-1.5,3.4,-.4],[.6,1.7,1.5,3.4,-.4],[0,1.8,0,4.1,-.72],[-1.2,2.8,-1.95,2.9,-.2],[1.2,2.8,1.95,2.8,-.2]]){let E=Math.hypot(y-d,g-v),A=xe(new lt(new mn(.06,.15,E,8),m));A.position.set((d+y)/2,(v+g)/2,R),A.rotation.z=Math.atan2(g-v,y-d)-Math.PI/2,e.add(A)}return e}function zf(){let e=new ue,t=new jt({color:"#ffffff",roughness:.6,transparent:!0,opacity:.82});for(let[n,i,s,r]of[[1.62,1.04,.02,17],[1.5,.94,.06,15]]){let o=$i(qi(2.7,r,.22),.03,t,s);o.scale.set(n,i,1),e.add(o)}return e}var Hl={cakePink:{make:()=>Rd({main:"#f48fa8",deep:"#dc5878",pale:"#ffd9e2",cream:"#fff1f0",core:"#f7b4c4",berry:"#d8283e",leaf:"#5f9c50",ribbon:"#b83252"}),x:-1.3,z:3.1,height:4},cakeBlue:{make:()=>Rd({main:"#7db8ea",deep:"#3f7fc4",pale:"#d6eafc",cream:"#f4faff",core:"#a8d0f2",berry:"#4a68c8",leaf:"#6aa889",ribbon:"#58a8e4"}),x:-1.3,z:3.1,height:4},sakura:{make:ry,x:-1.5,z:3.3,height:5},dalat:{make:zf,x:0,z:3.4,height:.2}};var Li=(e,t,n,i,s,r,o)=>{let a=xe(new lt(new Xe(e,t,n),i));return a.position.set(s,r,o),a},Di=(e,t,n,i,s,r,o,a=24)=>{let l=xe(new lt(new mn(e,t,n,a),i));return l.position.set(s,r,o),l},zl=e=>new bn({color:e}),Fs=()=>new jt({color:"#f0c468",metalness:.35,roughness:.35});function Gn(e,t,n){let i=xe(new Sn(e,t,n.length)),s=new Je,r=new Vt;return n.forEach(([o,a,l,c=0,h=0,f=0,u=1,p],_)=>{s.position.set(o,a,l),s.rotation.set(c,h,f,"YXZ"),s.scale.setScalar(u),s.updateMatrix(),i.setMatrixAt(_,s.matrix),p&&i.setColorAt(_,r.set(p))}),i}var ps=(e,t,n,i)=>Array.from({length:e},(s,r)=>{let o=r/e*Math.PI*2;return i(Math.cos(o)*t,n,Math.sin(o)*t,o,r)});function Vf(e,t,n,i=.035){let s=[...e,...e.slice().reverse().map(([o,a])=>[-o,a])],r=new kn(ds(s),{depth:i,bevelEnabled:!1}).translate(0,0,-i/2);return Gn(r,Pt("#ffffff",.9),Array.from({length:t},(o,a)=>[0,0,0,0,a/t*Math.PI,0,1,n[a%n.length]]))}function oy({piece:e}){let t=new ue,n=Pt("#f3a3b8"),i=Pt("#fff6e6"),s=Pt("#9fd8cc"),r=Fs();t.add($i(qi(2.35,24,.14),.1,i,.02),$i(qi(2.15,20,.06),.12,n,.12),$i(qi(1.98,8,0),.06,Pt("#fbe3d0"),.24)),t.add(Gn(new Cn(.055,10,8),r,ps(40,2.2,.28,(f,u,p)=>[f,u,p])));let o=new ue,a=new ue;a.position.y=.45,o.add(Di(.34,.4,3,i,0,1.75,0,12));for(let[f,,u,p]of ps(12,.4,0,(_,x,m,d)=>[_,x,m,d])){let _=Li(.17,2.7,.03,f>0?n:s,f,1.72,u);_.rotation.y=-p+Math.PI/2,o.add(_)}for(let[f,u]of[[n,0],[i,1]]){let p=[];for(let m=0;m<16;m++){if(m%2!==u)continue;let d=m/16*Math.PI*2,v=(m+1)/16*Math.PI*2;for(let[y,g,R,E]of[[2.25,2.78,1.1,3.35],[1.1,3.35,.06,4.25]]){let A=(I,S,M)=>[Math.cos(M)*I,S,Math.sin(M)*I];p.push(...A(y,g,d),...A(R,E,d),...A(R,E,v),...A(y,g,d),...A(R,E,v),...A(y,g,v))}}let _=new Ke().setAttribute("position",new cn(new Float32Array(p),3));_.computeVertexNormals();let x=f.clone();x.side=ve,a.add(xe(new lt(_,x)))}let l=new En;l.moveTo(-.21,.14),l.lineTo(.21,.14),l.lineTo(.21,-.1),l.quadraticCurveTo(0,-.36,-.21,-.1),a.add(Gn(new kn(l,{depth:.04,bevelEnabled:!1}),Pt("#ffffff"),ps(34,2.24,2.72,(f,u,p,_,x)=>[f,u,p,0,-_+Math.PI/2,0,1,["#f3a3b8","#fff6e6","#9fd8cc"][x%3]]))),a.add(Gn(new Cn(.06,10,8),zl("#ffe08a"),[...ps(34,2.3,2.84,(f,u,p)=>[f,u,p]),...ps(18,1.15,3.4,(f,u,p)=>[f,u,p])]));let c=xe(new lt(new kn(uo(.3),{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),r));c.position.set(0,4.55,-.03),a.add(c,Di(.02,.02,.4,r,0,4.3,0,8)),o.add(a);let h=ps(6,1.55,0,(f,u,p,_,x)=>{let m=e(["horsePink","horseBlue"][x%2],1.5,!0),d=new ue;return d.position.set(f,.75,p),d.rotation.y=-_,m.position.y=-.2,d.add(m,Di(.028,.028,2.9,r,0,.92,.03,8)),o.add(d),{h:m,phase:x*1.6}});return t.add(o),t.userData.animate=f=>{o.rotation.y=f*.32;for(let{h:u,phase:p}of h)u.position.y=-.2+Math.sin(f*1.7+p)*.17},t}function Cd(e,t,n){let i=new ue,s=[];for(let o=0;o<=26;o++){let a=o/26,l=-1.25+a*2.3,c=l>0?Math.sqrt(Math.max(0,1-(l/1.05)**2)):1-.72*(l/-1.25)**1.7;s.push([Math.max(.01,c)*e,l*e])}i.add(Vf(s,n,t));let r=xe(new lt(new Xi(e*.3,e*.035,8,30),Fs()));return r.rotation.x=Math.PI/2,r.position.y=-1.24*e,i.add(r),i}function ay({piece:e}){let t=new ue,n=new ue,i=Cd(1.75,["#f58a8a","#ffd28a","#fff3d6","#8fd0d8","#f7a8c4"],20);i.position.y=3.55,n.add(i);let s=["#c98f52","#b57d42","#d8a468"];for(let l=0;l<8;l++){let c=xe(new lt(new Xi(.5-.012*(7-l),.055,6,28).rotateX(Math.PI/2),Pt(s[l%3])));c.position.y=.18+l*.085,n.add(c)}n.add(Di(.5,.42,.66,Pt("#a87038"),0,.5,0));for(let[l,,c]of ps(8,.5,0,(h,f,u)=>[h,f,u])){let h=new lt(new mn(.013,.013,.66,5),Pt("#8a5a34"));h.position.set(l,1.12,c),n.add(h)}for(let[l,c]of[[-.26,.14],[.26,.14]]){let h=e(l<0?"bunnyCake":"bearGift",.86);h.position.set(l,.46,c),n.add(h)}n.add(Gn(new Hn(kl(.13)),new jt({color:"#e05a78",side:ve}),ps(7,.57,.48,(l,c,h,f)=>[l,c,h,0,-f+Math.PI/2,0]))),n.position.y=.55,t.add(n);let r=[[-2.6,3,-1.3,.5,["#9fc6f2","#ffffff"]],[2.7,2.55,-1.4,.55,["#f9c0d0","#fff0c8","#c8e6c0"]]].map(([l,c,h,f,u],p)=>{let _=Cd(f,u,12);_.position.set(l,c,h);let x=Li(f*.5,f*.36,f*.5,Pt("#b57d42"),0,-1.72*f,0);return _.add(x),t.add(_),{b:_,y:c,i:p}}),o=[],a=Zi(21);for(let l=0;l<46;l++){let c=a()*6.28,h=.9+a()*1.6;o.push([Math.cos(c)*h,.12+a()*.22+(h<1.4?.12:0),Math.sin(c)*h,0,0,0,.7+a()*.9])}return t.add(Gn(new Cn(.34,18,12).scale(1.25,.72,1),Pt("#ffffff",1),o)),t.add(Di(.03,.03,.9,Fs(),0,.4,0,8)),t.userData.animate=l=>{n.position.y=.6+Math.sin(l*.8)*.12,i.rotation.y=l*.18;for(let{b:c,y:h,i:f}of r)c.position.y=h+Math.sin(l*.9+f*2)*.16,c.rotation.y=-l*.25},t}function ly(){let e=new ue,t=(R,E,A,I,S)=>{let F=[],k=[];for(let $=0;$<=6;$++)for(let G=0;G<=8;G++){let et=$/6,W=G/8*2-1,ht=1-.16*W*W*et,_t=R+E*et**1.6+S*Math.max(0,et-.75)*4*.25,Dt=A*et*ht-S*Math.max(0,et-.78)*1.6;F.push(Math.sin(W*I)*_t,Dt,Math.cos(W*I)*_t)}for(let $=0;$<6;$++)for(let G=0;G<8;G++){let et=$*9+G;k.push(et,et+1,et+8+1,et+1,et+8+2,et+8+1)}let V=new Ke().setAttribute("position",new cn(new Float32Array(F),3));return V.setIndex(k),V.computeVertexNormals(),V},n=[[t(.03,.03,.4,1.5,0),3],[t(.07,.07,.4,1.05,.06),4],[t(.1,.16,.36,.85,.14),5],[t(.12,.28,.3,.72,.2),6],[t(.13,.4,.2,.62,.24),7]],i=Zi(45),s=[],r=[],o=[["#c8213c","#dc3c54","#ee5a70"],["#f48fa8","#f8aebf","#fcccd6"],["#fff0e4","#ffe0d0","#fff8f0"],["#e86a7c","#f28a98","#f9aab2"]],a=[[0,.62,0]];for(let R=0;R<6;R++){let E=R/6*6.283;a.push([Math.cos(E)*.62,.42,Math.sin(E)*.62])}for(let R=0;R<11;R++){let E=R/11*6.283+.2;a.push([Math.cos(E)*1.18,.1,Math.sin(E)*1.18])}a.forEach(([R,E,A],I)=>r.push([R*1.02,2.7+E,A*1.02,o[I%4]]));let l=new Me,c=new Je,h=new Je,f=n.map(()=>[]);for(let[R,E,A,I]of r)h.position.set(R,E-.1,A),h.rotation.set(A*.46,i()*6,-R*.46),h.scale.set(.7+i()*.1,1.15,.7+i()*.1),h.updateMatrix(),n.forEach(([,S],M)=>{for(let D=0;D<S;D++)c.position.set(0,0,0),c.rotation.set(0,D/S*6.283+M*.8,0),c.updateMatrix(),f[M].push([l.multiplyMatrices(h.matrix,c.matrix).clone(),I[[0,0,1,1,2][M]]])});let u=new Vt;n.forEach(([R],E)=>{let A=xe(new Sn(R,new jt({side:ve,roughness:.85}),f[E].length));f[E].forEach(([I,S],M)=>{A.setMatrixAt(M,I),A.setColorAt(M,u.set(S))}),e.add(A)});let p=new En;p.moveTo(0,0),p.quadraticCurveTo(-.3,.42,0,.95),p.quadraticCurveTo(.3,.42,0,0);for(let R=0;R<22;R++){let E=R/22*6.283,A=1+i()*.28;s.push([Math.cos(E)*A,2.15+i()*.2,Math.sin(E)*A,.75+i()*.4,-E+Math.PI/2,0,.9+i()*.5,["#4f8a4a","#6aa85a","#3c7040"][R%3]])}e.add(Gn(new Hn(p),new jt({side:ve,roughness:.9}),s));let _=[];for(let R=0;R<90;R++){let E=i()*6.283,A=.35+i()*1.35;_.push([Math.cos(E)*A,3.25-A*.42+i()*.3,Math.sin(E)*A,0,0,0,.6+i()*.7])}e.add(Gn(new Cn(.055,8,6),Pt("#fffdf6"),_));let x=(R,E,A,I,S,M)=>{let D=[],F=[],k=M*4;for(let $=0;$<=k;$++){let G=$/k*Math.PI*2,et=1+I*Math.cos(G*M);for(let W=0;W<=5;W++){let ht=W/5,_t=(E+(R-E)*ht**.85)*(1+(et-1)*ht);D.push(Math.cos(G)*_t,.1+(A+(W===5?.16*Math.cos(G*M):0))*ht,Math.sin(G)*_t)}}for(let $=0;$<k;$++)for(let G=0;G<5;G++){let et=$*6+G;F.push(et,et+1,et+6,et+1,et+7,et+6)}let V=new Ke().setAttribute("position",new cn(new Float32Array(D),3));return V.setIndex(F),V.computeVertexNormals(),xe(new lt(V,new jt({color:S,side:ve,roughness:.9})))};e.add(x(1.62,.4,2.45,.1,"#fff4ea",14),x(1.78,.46,2.05,.12,"#f3b8c6",11));let m=Di(.8,.72,.2,Pt("#b3203e",.5),0,.82,0,40);e.add(m);let d=new jt({color:"#b3203e",side:ve,roughness:.5}),v=new En;v.moveTo(0,0),v.bezierCurveTo(.2,.45,.8,.5,.85,.06),v.bezierCurveTo(.8,-.36,.2,-.32,0,0);let y=ds([[0,0],[.4,-.78],[.56,-.6],[.74,-.7],[.14,0]]);for(let R of[1,-1])for(let[E,A]of[[y,0],[v,.05]]){let I=xe(new lt(new kn(E,{depth:.04,bevelEnabled:!1}),d));I.scale.x=R,I.position.set(0,.84,.9+A),e.add(I)}let g=xe(new lt(new Cn(.17,16,12),d));return g.position.set(0,.84,1),e.add(g,$i(qi(1.5,18,.14),.03,Pt("#fff8f2"),.02)),e}function cy({piece:e}){let t=new ue,n=["#fff8f2","#f7ece8","#fdf2ee"],i=["#c9a0dc","#b88ad0","#d8b4e8"],s=[],r=(d,v,y,g)=>{for(let R=.05,E=0;R<g;R+=.085,E++)s.push([d,R,v,0,0,0,y*(E%2?1:.965),n[E%3]])},o=[],a=(d,v,y,g,R)=>{for(let E=0;E<18;E++){let A=E/18;o.push([d,g+A*R,v,0,0,0,y*1.28*(1-A)**1.1+.015,i[E%3]])}};for(let[d,v,y,g,R]of[[-1.75,.5,.44,2,1.1],[1.75,.5,.44,2,1.1],[-1,-.45,.42,2.9,1.25],[1,-.45,.42,2.9,1.25],[0,-.75,.62,3.5,1.6]])r(d,v,y,g),a(d,v,y,g,R);t.add(Gn(new mn(1,1,.075,36),Pt("#ffffff",.95),s),Gn(new mn(.92,1,.08,32),Pt("#ffffff",.85),o));let l=ds([[-1.5,0],[1.5,0],[1.5,1.45],[-1.5,1.45]]),c=new Wi;c.moveTo(-.42,0),c.lineTo(-.42,.62),c.absarc(0,.62,.42,Math.PI,0,!0),c.lineTo(.42,0),l.holes.push(c);for(let[d,v]of[[.5,"#fff4ee"],[.62,"#f6e6e6"]]){let y=xe(new lt(new kn(l,{depth:.09,bevelEnabled:!1,curveSegments:20}),Pt(v,.95)));y.position.set(0,.05,d),t.add(y)}let h=[];for(let d=0;d<12;d++)h.push([-1.4+d*.255,1.6,.6]);t.add(Gn(new Xe(.15,.2,.2),Pt("#fff8f2"),h)),t.add(Li(.9,1.1,.03,zl("#ffd98a"),0,.6,.44));let f=new En;f.moveTo(-.1,-.18),f.lineTo(-.1,.08),f.absarc(0,.08,.1,Math.PI,0,!0),f.lineTo(.1,-.18);let u=[];for(let[d,v,y,g]of[[-1.75,.5,.45,[.9,1.5]],[1.75,.5,.45,[.9,1.5]],[-1,-.45,.43,[2.1,2.55]],[1,-.45,.43,[2.1,2.55]],[0,-.75,.64,[2.1,2.6,3.1]]])for(let R of g)u.push([d,R,v+y+.005]);for(let d of[-1,1])u.push([d*.95,.85,.72]);t.add(Gn(new Hn(f),zl("#ffd070"),u));let p=Fs();for(let[d,v,y]of[[-1.75,.5,3.1],[1.75,.5,3.1],[-1,-.45,4.15],[1,-.45,4.15],[0,-.75,5.1]]){let g=xe(new lt(new kn(kl(.12),{depth:.03,bevelEnabled:!1}),Pt("#e2607c",.5)));g.position.set(d,y+.34,v),t.add(Di(.016,.016,.4,p,d,y+.1,v,6),g)}for(let d=0;d<4;d++)t.add(Li(1.5-d*.14,.07,.24,Pt(["#f6dfe4","#fff4f2"][d%2]),0,.2-d*.05,.82+d*.22));t.add(Li(.7,.02,1.7,Pt("#e8a0b4"),0,.035,2.2));let _=e("weddingPair",1.5);_.position.set(0,.06,2),t.add(_);let x=Zi(61),m=[];for(let d=0;d<150;d++){let v=d/150*Math.PI*2,y=16*Math.sin(v)**3,g=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v);m.push([y*.068+(x()-.5)*.12,1.28+g*.068+(x()-.5)*.12,1.62+(x()-.5)*.14,x(),x(),x()*6,.7+x()*.7,["#f7a8bc","#fff4f0","#f3c6d4","#e8809c","#cfe4c4"][d%5]])}return t.add(Gn(new ul(.1,0),Pt("#ffffff",.9),m)),t}function hy(){let e=new ue,t=[[.02,4.25]];for(let[p,_,x]of[[.5,3.5,.24],[.85,2.75,.45],[1.18,2,.66],[1.5,1.2,.86],[1.78,.45,.2]])t.push([p,_],[p*.93,_-.06],[x,_+.02]);t.push([.2,.06]),e.add(Vf(t,14,["#2f7a4c","#3f9460","#256440","#4ea86e"],.04));let n=t.map(([p,_])=>[p*1.015+.015,_+.03]),i=Vf(n,14,["#ffffff","#eef6ff"],.018);i.rotation.y=Math.PI/28,i.scale.setScalar(.96),e.add(i);let s=Zi(83),r=[],o=[];for(let p=0;p<70;p++){let _=.5+s()*3.2,x=[[3.5,.5],[2.75,.85],[2,1.18],[1.2,1.5],[.45,1.78]].find(([v])=>_>=v)||[.45,1.78],m=x[1]*(1-Math.min(.85,(_-x[0])*.9)),d=s()*6.283;r.push([Math.cos(d)*m,_,Math.sin(d)*m,0,0,0,.7+s()*.7,["#d8283c","#f2c14a","#4a8ad8","#ffffff","#e86a9a"][p%5]])}for(let p=0;p<120;p++){let _=p/120,x=_*34,m=1.82*(1-_)+.1;o.push([Math.cos(x)*m,.5+_*3.4,Math.sin(x)*m])}e.add(Gn(new Cn(.1,16,12),new jt({roughness:.22,metalness:.25}),r));let a=Gn(new Cn(.035,8,6),zl("#ffe9a0"),o);a.castShadow=!1,e.add(a,Di(.2,.26,.4,Pt("#7a4a2c"),0,.2,0,14));let l=xe(new lt(new kn(uo(.38),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}).translate(0,0,-.05),Fs()));l.position.y=4.55,e.add(l);let c=2.35,h=Fs();for(let p of[c-.12,c+.12]){let _=new lt(new Xi(p,.022,6,90).rotateX(Math.PI/2),h);_.position.y=.09,e.add(_)}e.add(Gn(new Xe(.4,.04,.09),Pt("#8a5a38"),ps(56,c,.05,(p,_,x,m)=>[p,_,x,0,-m,0])));let f=[],u=p=>{let _=new ue;p(_);for(let[x,m]of[[-.16,.17],[-.16,-.17],[.16,.17],[.16,-.17]]){let d=Di(.085,.085,.05,Pt("#3a2c2c"),x,.1,m,14);d.rotation.x=Math.PI/2,_.add(d)}e.add(_),f.push(_)};u(p=>{let _=Di(.16,.16,.42,Pt("#c82a38",.45),.1,.33,0);_.rotation.z=Math.PI/2,p.add(_,Li(.62,.1,.32,Pt("#2f5a44"),0,.17,0),Li(.22,.34,.32,Pt("#d83a44"),-.2,.38,0),Li(.3,.05,.4,Pt("#f2c14a"),-.2,.57,0),Di(.07,.045,.18,Pt("#3a2c2c"),.22,.56,0,12))});for(let[p,_]of[["#2f7a4c","#e8b84a"],["#3a6ab0","#e86a8a"],["#e0a03a","#c8303c"]])u(x=>{x.add(Li(.52,.2,.32,Pt(p),0,.25,0),Li(.22,.2,.22,Pt(_),-.1,.44,0),Li(.16,.14,.18,Pt("#fff4dc"),.13,.42,.02))});return e.userData.animate=p=>{f.forEach((_,x)=>{let m=-p*.42+x*.275;_.position.set(Math.cos(m)*c,.06,Math.sin(m)*c),_.rotation.y=-m+Math.PI/2}),l.rotation.y=p*.9,a.material.color.setHSL(.12,1,.74+Math.sin(p*3)*.1)},e.userData.animate(0),e}function fy(){let[e,t]=Jn(512,512),n=t.createRadialGradient(200,190,40,256,256,270);n.addColorStop(0,"#fffbe4"),n.addColorStop(.7,"#ffe79a"),n.addColorStop(1,"#f6c65a"),t.fillStyle=n,t.fillRect(0,0,512,512);let i=Zi(17);for(let r=0;r<26;r++){let o=10+i()*38;t.fillStyle=`rgba(214,160,60,${.06+i()*.12})`,t.beginPath(),t.arc(i()*512,i()*512,o,0,7),t.fill()}let s=new Bn(e);return s.colorSpace=an,s}function uy(e,t,n,i){let s=new En;s.moveTo(-e/2,0);let r=6;for(let o=0;o<r;o++){let a=-e/2+e*o/r,l=a+e/r,c=t*(.5+.5*Math.sin((o+.5)/r*Math.PI));s.bezierCurveTo(a-e*.02,c,l+e*.02,c,l,o===r-1?0:c*.55)}return s.lineTo(-e/2,0),xe(new lt(new kn(s,{depth:n,bevelEnabled:!1}),Pt(i,.95)))}function dy(e){let t=new ue,n=new jt({color:"#e8303c",emissive:"#ff4a20",emissiveIntensity:.35,roughness:.6});t.add(xe(new lt(new kn(uo(e),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05}).translate(0,0,-.05),n)));let i=xe(new lt(new Xi(e*1.02,.03,8,48),Fs()));t.add(i);for(let s=0;s<5;s++){let r=Math.PI/2+s/5*6.283,o=new lt(new fl(.05,.2,8),Pt("#ffd45e"));o.position.set(Math.cos(r)*e*1.08,Math.sin(r)*e*1.08-.08,0),t.add(o)}return t}function py({piece:e}){let t=new ue,n=fy(),i=xe(new lt(new mn(1.85,1.85,.16,72).rotateX(Math.PI/2),[Pt("#e8b44a"),new jt({map:n,emissive:"#ffd070",emissiveMap:n,emissiveIntensity:.4,roughness:.9}),Pt("#e8b44a")]));i.position.set(0,2.75,-1.2),t.add(i);let s=new lt(new Xi(2.02,.05,8,80),Fs());s.position.copy(i.position),t.add(s);for(let[u,p,_,x,m,d]of[[-1.5,.9,-.75,3,1,"#5a78b8"],[1.5,.7,-.6,3.2,1.1,"#4a68a8"],[.1,.35,-.3,4.6,1,"#7c98d0"],[-1.7,.1,.2,2.8,.8,"#a4bce8"],[1.8,.05,.35,2.8,.75,"#b8ccf0"],[1.9,3.8,-.95,1.7,.5,"#c8d8f6"],[-1.95,3.2,-.95,1.6,.5,"#d8e4fa"]]){let v=uy(x,m,.08,d);v.position.set(u,p,_),t.add(v)}let r=Pt("#6a4630"),o=new er([[-2.9,1,-.9],[-2.5,2.4,-.85],[-1.6,3.6,-.8],[-.3,4.25,-.8],[.9,4.3,-.8]].map(u=>new L(...u)));t.add(xe(new lt(new jr(o,50,.09,8),r)));let a=Zi(29),l=[];for(let u=0;u<150;u++){let p=o.getPoint(.35+a()*.65);l.push([p.x+(a()-.5)*.9,p.y+(a()-.4)*.5,p.z+(a()-.5)*.3,a(),a()*6,a()*6,.7+a()*.7,["#f0a030","#e8c04a","#d87a2c","#f4d070"][u%4]])}let c=new En;c.moveTo(0,0),c.quadraticCurveTo(-.1,.12,0,.3),c.quadraticCurveTo(.1,.12,0,0),t.add(Gn(new Hn(c),new jt({side:ve,roughness:.9}),l));let h=e("moonRabbit",1.5);h.position.set(.25,1.28,-.2),t.add(h);let f=[[-1.3,3.1,.3,.42],[1.45,2.9,.4,.36],[.35,3.6,.1,.3]].map(([u,p,_,x],m)=>{let d=new ue;d.position.set(u,4.2,_*.4-.5);let v=4.2-p,y=new lt(new mn(.01,.01,v,5),Pt("#e8d8a0"));y.position.y=-v/2;let g=dy(x);return g.position.y=-v-x,d.add(y,g),t.add(d),{holder:d,i:m}});return t.userData.animate=u=>{for(let{holder:p,i:_}of f)p.rotation.z=Math.sin(u*1.2+_*2)*.09,p.rotation.y=Math.sin(u*.7+_)*.4;h.position.y=1.28+Math.abs(Math.sin(u*1.6))*.09},t}Object.assign(Hl,{carousel:{make:oy,x:-1.2,z:3.4,height:4.8},airBalloon:{make:ay,x:-1,z:3.6,height:5},bouquet:{make:ly,x:-1.5,z:3.5,height:4},castle:{make:cy,x:-.9,z:2.7,height:5},trainTree:{make:hy,x:-1.3,z:3.4,height:4.8},midAutumn:{make:py,x:-1,z:3,height:4.6},hoian:{make:zf,x:0,z:3.4,height:.2}});var ur=4.3,Gl=24,Pd=3,Vl=3.6;function my(e,t){let n=document.createElement("canvas");n.width=700,n.height=840;let i=n.getContext("2d");i.fillStyle="#fffcf4",i.fillRect(0,0,700,840);let[s,r,o,a]=[38,38,624,640],l=Math.max(o/e.width,a/e.height),c=o/l,h=a/l;if(i.drawImage(e,(e.width-c)/2,(e.height-h)*.35,c,h,s,r,o,a),i.strokeStyle="rgba(60, 40, 20, .18)",i.lineWidth=2,i.strokeRect(s,r,o,a),t){i.fillStyle="#4a3322",i.textAlign="center",i.textBaseline="middle";let u=50;do i.font=`italic 700 ${u}px ${Ne}`,u-=2;while(i.measureText(t).width>620&&u>22);i.fillText(t,350,758)}let f=new Bn(n);return f.colorSpace=an,f.anisotropy=8,f}function _y(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255, 246, 214, 1)"),n.addColorStop(.25,"rgba(255, 214, 140, .55)"),n.addColorStop(1,"rgba(255, 190, 100, 0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new Bn(e)}var Gf=e=>Gl+.16*Math.cos(e/ur*Math.PI*2)+.12;function Id(e){let t=new ue,n=[],i=R=>(n.push(R),R),s=-ur*1.5,r=(e.length+.5)*ur,o=new er(Array.from({length:60},(R,E)=>{let A=s+(r-s)*E/59;return new L(A,Gf(A),-.14)}));t.add(new lt(i(new jr(o,160,.025,6)),i(new bn({color:"#c9a56a",fog:!1}))));let a=document.createElement("canvas");a.width=256,a.height=256;let l=a.getContext("2d"),c=l.createRadialGradient(128,118,8,128,118,150);c.addColorStop(0,"#6b3d2c"),c.addColorStop(.5,"#3d211b"),c.addColorStop(1,"#1d0f10"),l.fillStyle=c,l.fillRect(0,0,256,256),l.globalCompositeOperation="destination-out";let h=l.createLinearGradient(0,190,0,256);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"#000"),l.fillStyle=h,l.fillRect(0,190,256,66);let f=i(new Bn(a));f.colorSpace=an;let u=new lt(i(new Vn(r-s+60,46)),i(new bn({map:f,transparent:!0,fog:!1,depthWrite:!1})));u.position.set((s+r)/2,Gl-2,-13),u.renderOrder=-1,t.add(u);let p=i(_y()),_=(R,E,A,I,S,M)=>{let D=new cs(i(new Gi({map:p,color:M,transparent:!0,opacity:S,depthWrite:!1,fog:!1,blending:Ps})));return D.position.set(R,E,A),D.scale.setScalar(I),t.add(D),{s:D,opacity:S,phase:Math.random()*6}},x=[];for(let R=s;R<r;R+=ur/4)x.push(_(R+.4,Gf(R+.4)-.08,-.1,.5,.95,"#ffe2a6"));for(let R=0;R<34;R++)x.push(_(s+Math.random()*(r-s),Gl-6+Math.random()*9,-3-Math.random()*7,.5+Math.random()*1.6,.1+Math.random()*.16,R%3?"#ffc27a":"#ff9d8a"));let m=i(new Vn(Pd,Vl)),d=i(new bn({color:"#e9dfcc",side:Mn,fog:!1})),v=i(new Xe(.13,.46,.12)),y=i(new bn({color:"#b98b52",fog:!1})),g=e.map(({img:R,caption:E},A)=>{let I=new ue;I.position.set(A*ur,Gf(A*ur),.06);let S=i(my(R,E)),M=new lt(m,i(new bn({map:S,fog:!1})));M.position.y=-Vl/2+.06;let D=new lt(m,d);D.position.copy(M.position);let F=new lt(v,y);return F.position.set(0,0,.06),I.add(M,D,F),t.add(I),{hang:I,front:M,tilt:(A%2?1:-1)*.025}});return{group:t,count:e.length,spot(R,E){let A=Math.tan(Ci.degToRad(E.fov/2)),I=Math.max(5.6,Vl/.6/(2*A),Pd/.8/(2*A*E.aspect)),S=new L(R*ur,Gl-Vl/2-(E.aspect<.85?.3:.25),0);return{target:S,pos:S.clone().add(new L(I*.07,I*.12,I))}},update(R,E){g.forEach(({hang:A,front:I,tilt:S},M)=>{A.rotation.z=S+Math.sin(R/1500+M*1.9)*.018,A.rotation.y=Math.sin(R/2300+M)*.05;let D=M===E?1:.42,F=I.material.color.r+(D-I.material.color.r)*.05;I.material.color.setScalar(F)});for(let A of x)A.s.material.opacity=A.opacity*(.82+Math.sin(R/700+A.phase)*.18)},dispose(){t.removeFromParent();for(let R of n)R.dispose()}}}var di=10,xn=7,xy={wide:{pos:[0,10.5,21],target:[0,2.9,1.8]},full:{pos:[0,9.2,18.6],target:[0,2.6,1.8]},close:{pos:[4.5,4.8,11.5],target:[.4,2,2.4]},read:{pos:[3,6.3,6.2],target:[3,4.5,-1.1]},note:{pos:[2,8.2,11.5],target:[2,3.9,-.6]},top:{pos:[0,20,8],target:[0,0,2.4]},thumb:{pos:[2.6,8.6,15.6],target:[-.1,2.5,2.2]}},gy={wide:{pos:[0,17,15.5],target:[0,2,2.2]},full:{pos:[0,15,13.6],target:[0,2,2.2]}},yy={wide:{pos:[0,11.4,19.2],target:[0,2.3,2]},full:{pos:[0,10,17],target:[0,2.3,2]}},Wf=e=>e*e*e*(e*(e*6-15)+10),Xf=e=>1+2.1*(e-1)**3+1.1*(e-1)**2,ti=Ci.clamp;function vy(e){return new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>n(new Error("Không tải được ảnh")),i.src=e})}var Wl=e=>vy(e).catch(()=>null);function _v(){let e=document.createElement("canvas").getContext("webgl2");return e?.getExtension("WEBGL_lose_context")?.loseContext(),!!e}function xv(e,{onAngle:t=()=>{},onSelect:n=()=>{},onMove:i=()=>{},onPoke:s=()=>{},onFrame:r=null,editable:o=!1,embed:a=!1,film:l=!1}={}){let c=()=>!l&&Yl(),h=new el({antialias:!0});h.setPixelRatio(l?1:Math.min(devicePixelRatio,2)),h.shadowMap.enabled=!0,h.shadowMap.type=yl,h.toneMapping=af,e.appendChild(h.domElement);let f=h.domElement,u=new Yr;function p(){let C=new Zr(h);u.environment=C.fromScene(new wl,.04).texture,C.dispose()}p();let _=null;f.addEventListener("webglcontextrestored",()=>setTimeout(()=>{p(),_&&ft(_)},0));let x=new Yn(36,1,.5,120),m=new Tl(x,f);m.enableDamping=!0,m.enablePan=!1,a&&(m.enableZoom=!1,f.style.touchAction="pan-y"),m.minDistance=5,m.maxDistance=60,m.maxPolarAngle=Math.PI*.47;let d=new ml,v=new xl;v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-6e-4,v.shadow.normalBias=.04,v.shadow.radius=5,Object.assign(v.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),v.target.position.set(0,1,3);let y=new to("#ffa850",0,26,1.5);y.position.set(0,4.5,6.5),y.userData.base=0;let g=wd();g.visible=!1,u.add(d,v,v.target,y,g);let R=Sd(h.capabilities.getMaxAnisotropy()),E=new lt(new Vn(130,130),new jt({map:R(_0(),!0),roughness:.95}));E.material.map.wrapS=E.material.map.wrapT=Oo,E.material.map.repeat.set(26,26),E.rotation.x=-Math.PI/2,E.position.set(0,-.1,3),E.receiveShadow=!0,u.add(E);let A=new lt(new dl(.9,1,56),new bn({color:"#ffc93c",transparent:!0,opacity:.9,depthTest:!1}));A.rotation.x=-Math.PI/2,A.visible=!1,A.renderOrder=5,u.add(A);let I=new ue,S=new ue,M=null,D=null,F=null,k=[],V=[],$=[],G=null,et=[],W=0,ht=null,_t=null,Dt=104,re=0,gt=oa.teacher,Q=null,mt=null,Ot=new Map,xt=new Map;u.add(I);function Yt(C){C.traverse(U=>{U.geometry?.dispose();for(let O of[U.material].flat())if(O){for(let j of[O.map,O.metalnessMap])j&&!j.userData.keep&&j.dispose();O.dispose()}U.isInstancedMesh&&U.dispose()}),C.removeFromParent()}function ee(C){return xt.has(C)?xt.get(C):(Ot.has(C)||Ot.set(C,g0(C)),Ot.get(C))}function Jt(C,U,O,j="fold",it=null){let Ct=U+O<=xn||U+O-xn<O-U;I.add(C),it&&I.add(it);let kt={object:C,shadow:it,mode:j,dir:Ct?1:-1,delay:ti(U/xn,0,1)};return k.push(kt),kt}function ye(C,U,O,j){let{x:it,z:Ct,h:kt,lift:fe=0,role:Se,bend:Dn=0,name:wn=""}=O,Ae=Bf(U,R(U,j),kt,Dn),ke=new ue;ke.add(Ae),ke.position.set(it,fe+.03,Ct);let en=fe>.6||Se==="float"?null:Bl(Ae.userData.width);en?.position.set(it,fe+.025,Ct+.05);let Un=Jt(ke,Ct,kt,"fold",en),oe={key:C,name:wn,pivot:ke,card:Ae,popup:Un,lift:fe,baseHeight:kt,spec:{x:it,z:Ct,h:kt},aspect:Ae.userData.width/kt};Un.mode="kin",Un.item=oe,Ae.userData.front.userData.item=oe,V.push(oe),Se&&Se!=="figure"&&$.push({card:Ae,type:Se,phase:$.length*1.7})}function ot(C){let U=Math.round(Math.max(C.width,C.height)*.05),[O,j]=Jn(C.width+U*2,C.height+U*3);return j.fillStyle="#fffaf0",j.fillRect(0,0,O.width,O.height),j.drawImage(C,U,U),j.strokeStyle="#d4b26a",j.lineWidth=U/4,j.strokeRect(U/2,U/2,O.width-U,O.height-U),O}let pt=null;function N(C){pt=C,ne&&gt.kiri&&(ne.material.map?.dispose(),ne.material.map=Tt(aa(C,gt,te)),ne.material.needsUpdate=!0),M.map?.dispose(),M.map=R(Ql(C,gt,F||xt.get(`backdrop-${gt.id}`)));let U=x0(C,gt);D.map?.dispose(),D.metalnessMap?.dispose(),D.map=R(U),D.metalnessMap=D.roughnessMap=new Bn(Ad(U)),M.needsUpdate=D.needsUpdate=!0}async function Xt(C){let U=await Promise.all(Object.entries(C).map(async([O,j])=>[O,await Wl(j)]));xt=new Map(U.filter(([,O])=>O))}async function ft(C){_=C;let U=++re,[O,j]=await Promise.all([Promise.all(C.layers.map(oe=>Wl(oe.src))),C.backdrop?Wl(C.backdrop):null]);if(U!==re)return;F=j,gt=oa[C.theme]||oa.teacher,Dt=C.angle,mo();let it=Q?.key;if(Yt(I),mt!==gt.id){for(let oe of Ot.values())R(oe,!0).dispose();Ot=new Map,mt=gt.id}I=new ue,u.add(I),k=[],V=[],$=[],G=null;let Ct=Pt("#efe3cc",1),kt=new jt({map:R(tc(gt)),roughness:.92}),fe=new lt(new Xe(di,.1,xn),[Ct,Ct,kt,Ct,Ct,Ct]);fe.position.set(0,-.04,xn/2),fe.receiveShadow=fe.castShadow=!0,I.add(fe),M=new jt({roughness:.92}),D=new jt({roughness:1,metalness:1,envMapIntensity:1.6}),N(C);let Se=gt.pad?.6:.08,Dn=Ct;if(gt.pad){let[oe,Oe]=Jn(512,256);If(Oe,512,256);let dn=new jt({map:R(oe),roughness:1}),gn=Pt("#2b2224",.7);Dn=[dn,dn,gn,dn,gn,gn]}let wn=new lt(new Xe(di,Se,xn),Dn);wn.position.set(0,.04+Se/2,xn/2),wn.castShadow=wn.receiveShadow=!0;let Ae=new lt(new Vn(di,xn),M);Ae.rotation.x=Math.PI/2,Ae.position.set(0,.037,xn/2),Ae.receiveShadow=!0;let ke=new lt(new Vn(di,xn),D);if(ke.rotation.x=-Math.PI/2,ke.position.set(0,.043+Se,xn/2),ke.receiveShadow=!0,S=new ue,S.add(wn,Ae,ke),I.add(S),et=[Ae,ke,wn],gt.arch){let oe=Td(gt.petals);oe.position.set(-.4,.02,1.2),Jt(oe,1.2,3.9)}if(gt.desks)for(let[oe,Oe,dn,gn]of[[-1.1,2.1,3,1.1],[-1.9,4.2,1.8,.75],[.6,4.6,1.8,.75]]){let nn=Ed(dn,gn,R);nn.position.set(oe,0,Oe);let pn=Bl(dn*1.15);pn.scale.y=1.6,pn.position.set(oe,.02,Oe),Jt(nn,Oe,gn,"grow",pn)}ne=null,Mt=[],K=[],At=$t=null;let en=gt.kiri?C.layers.findIndex((oe,Oe)=>oe.kind==="frame"&&O[Oe]):-1;te=en>=0?O[en]:null,Pe=[],B=new Set,gt.kiri&&(C.layers.forEach((oe,Oe)=>{let dn=O[Oe];if(!dn||oe.kind==="frame"||oe.loose)return;let gn=fd(dn);if(!gn)return;let nn=u0([...gt.kiri.steps,...Pe],{x:oe.x??0,height:oe.h??1.8,aspect:gn.aspect});if(!nn)return;let pn={parent:nn.parent,x0:nn.x0,x1:nn.x1,at:nn.at,D:nn.D,holes:[],crown:[gn.crown(nn.u0,nn.at,nn.height)],paint:{style:"pastel",body:"#fffaf2",crown:"#ffffff",top:"#ffffff",deco:[{t:"image",img:dn,...gn.imageRect(nn.u0,nn.at,nn.height)}]}};f0([...gt.kiri.steps,...Pe,pn]).length||(Pe.push(pn),B.add(dn))}),Rt(C)),dt=new jt({color:new Vt(gt.paper).lerp(new Vt(gt.floor),.45),roughness:.9,side:ve}),Qt=new jt({color:"#8a6a42",roughness:.8,side:ve}),Ut=[],de=[];for(let[oe,Oe,dn,gn,nn,pn]of gt.tiers||[]){let _s=new Ke;_s.setAttribute("position",new cn(new Float32Array(48),3));let _r=[new Vt(pn),new Vt(pn).lerp(new Vt("#ffffff"),.12),new Vt(pn).multiplyScalar(.72),new Vt(pn).multiplyScalar(.72)];_s.setAttribute("color",new cn(new Float32Array(_r.flatMap(zn=>[zn.r,zn.g,zn.b,zn.r,zn.g,zn.b,zn.r,zn.g,zn.b,zn.r,zn.g,zn.b])),3)),_s.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15]);let mi=new lt(_s,new jt({vertexColors:!0,roughness:.86,side:ve}));mi.castShadow=mi.receiveShadow=!0,mi.frustumCulled=!1,I.add(mi),de.push({x:oe,zf:Oe+nn/2,w:dn,h:gn,color:pn,mesh:mi})}if(gt.structure){let{make:oe,x:Oe,z:dn,height:gn}=Hl[gt.structure],nn=oe({piece:(_s,_r,mi)=>{let zn=ee(_s);return Bf(zn,R(zn,!0),_r,0,mi)}});G=nn.userData.animate||null,nn.position.set(Oe,.02,dn),Jt(nn,dn,gn,"grow",gn>1?Bl(4.6):null);let{shadow:pn}=k.at(-1);pn&&(pn.position.set(Oe,.024,dn),pn.scale.y=3.6)}let Un=C.tweaks||{};gt.props.forEach(([oe,Oe,dn,gn,nn=0,pn,_s],_r)=>{let mi=Un[_r]||{};mi.off||pn==="figure"&&(C.hideFigure||C.layers.some(zn=>zn.kind==="person"))||ye(`prop:${_r}`,ee(oe),{x:mi.x??Oe,z:mi.z??dn,h:mi.h??gn,lift:nn,role:pn,bend:_s,name:oe},!0)}),C.layers.forEach((oe,Oe)=>{O[Oe]&&!(gt.kiri&&(O[Oe]===te||B.has(O[Oe])))&&ye(`layer:${Oe}`,oe.kind==="frame"?ot(O[Oe]):O[Oe],oe,!1)}),Ft(),Q=null,It(it||null),ms(W)}function It(C){let U=V.find(O=>O.key===C)||null;U?.key===Q?.key&&U===Q||(Q?.card.userData.front.material.emissive.set("#000"),Q=U,Q?.card.userData.front.material.emissive.set("#3a2600"),n(Q?.key||null))}function yt(C,{x:U,z:O,h:j}){let it=V.find(Ct=>Ct.key===C);it&&(it.spec={x:U,z:O,h:j},Ft(),ms(W))}let Kt=new Vn(1,1).translate(.5,.5,0),Et=new L,P=new L,b=new L;function X(C){let U=new lt(Kt,C);return U.matrixAutoUpdate=!1,U.castShadow=U.receiveShadow=!0,I.add(U),U}let tt=new Me;function at(C,U,O,j,it){Et.set(...j),P.set(...it),b.crossVectors(Et,P),b.lengthSq()<1e-8&&b.set(0,1,0),b.normalize(),tt.makeBasis(Et,P,b).setPosition(C,U,O)}function nt(C,U,O,j,it,Ct){Et.set(...it),P.set(...Ct),b.crossVectors(Et,P),b.lengthSq()<1e-8&&b.set(0,1,0),b.normalize(),C.matrix.makeBasis(Et,P,b).setPosition(U,O,j),C.matrixWorldNeedsUpdate=!0}let wt=[],vt=[],Ut=[],de=[],dt=null,At=null,$t=null,Qt=null;function Ft(){wt=V.filter(U=>U.popup.mode==="kin");for(let U of wt){let O=r0({z:U.spec.z,h:U.spec.h,lift:U.lift});U.D=O.D,U.H=O.h,U.pivot.position.x=U.spec.x,U.card.scale.setScalar(O.h/U.baseHeight),U.popup.delay=ti(O.D/xn,0,1);let j=U.popup.shadow;j&&(j.position.x=U.spec.x,j.position.z=O.D+.05,j.scale.x=U.aspect*O.h*.95)}let C=wt.map(U=>({x:U.spec.x,D:U.D,h:U.H,w:U.aspect*U.H,lift:U.lift}));if(vt=o0(C),wt.forEach((U,O)=>{U.plan=vt[O]}),!At&&wt.length){At=new Sn(Kt,dt,wt.length),$t=new Sn(Kt,Qt,wt.length*2);for(let U of[At,$t])U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,U.count=0,I.add(U)}wt.list=C}let ne=null,te=null,Pe=[],B=new Set,Mt=[],K=[],rt=(C,U=[])=>{let O=new En(C.map(([j,it])=>new st(j,it)));for(let j of U)O.holes.push(new Wi(j.map(([it,Ct])=>new st(it,Ct))));return O};function Tt(C){let U=R(C);return U.repeat.set(1/di,1/xn),U.offset.set(.5,0),U}function Rt(C){let U=gt.kiri;K=l0([...U.steps,...Pe]);let O=()=>new jt({color:U.paper,roughness:.95,side:ve});ne=new lt(new Hn(rt(c0(K),Kl(gt,!!te)),4),new jt({roughness:.95,side:ve,map:Tt(aa(C,gt,te))})),ne.rotation.x=Math.PI/2,ne.position.y=.031,ne.receiveShadow=!0,S.add(ne);let j=new lt(new Hn(rt(h0(K)),4),new jt({map:Tt(jl(gt)),roughness:.95,side:ve}));j.rotation.x=Math.PI/2,j.position.y=.018,j.receiveShadow=!0,I.add(j);let it=O(),Ct=new jt({color:new Vt(U.paper).lerp(new Vt(U.ground),.16),roughness:.95,side:ve});Mt=K.map((kt,fe)=>{let Se=kt.x1-kt.x0,Dn=(Un,oe)=>{let Oe=R(Un);return Oe.repeat.set(1/Se,1/oe),Oe.offset.set(-kt.x0/Se,0),Oe},wn=new jt({map:Dn(Ef(K,fe),kt.top),roughness:.9,side:ve}),Ae=new lt(new Hn(rt(sa(K,fe),kt.holes),6),wn);Ae.castShadow=Ae.receiveShadow=!0;let ke=new ue;ke.add(Ae),I.add(ke);let en=new lt(new Hn(rt(ra(K,fe)),6),new jt({map:Dn(Tf(K,fe),kt.L),roughness:.92,side:ve}));return en.matrixAutoUpdate=!1,en.castShadow=en.receiveShadow=!0,I.add(en),{pivot:ke,tread:en}})}let ce=new L(1,0,0),rn=new L(0,0,-1),Ln=new L(0,1,0);function De(C){if(!Mt.length)return;let U=Jl(C),O=C>.5;K.forEach((j,it)=>{let{pivot:Ct,tread:kt}=Mt[it];Ct.visible=kt.visible=O,Ct.position.set(0,.02,j.D),Ct.rotation.x=Math.PI/2-Ci.degToRad(C),kt.matrix.makeBasis(ce,rn,Ln).setPosition(0,.02+j.H*U.y,j.D+j.H*U.z),kt.matrixWorldNeedsUpdate=!0})}function ri(){let C=Ql(pt,gt,F||xt.get(`backdrop-${gt.id}`)),U=tc(gt);return{wall:C,floor:U,theme:gt.id,solid:!!(gt.structure||gt.arch||gt.desks),kiri:gt.kiri?{...gt.kiri,all:K,wallHoles:Kl(gt,!!te),sheet:aa(pt,gt,te),ground:jl(gt),paints:K.map((O,j)=>({riser:Ef(K,j),tread:Tf(K,j)}))}:null,items:wt.map((O,j)=>({key:O.key,name:O.name,source:O.card.userData.source,...wt.list[j],plan:O.plan})),platforms:de.map(({x:O,zf:j,w:it,h:Ct,color:kt})=>({x:O,zf:j,w:it,h:Ct,color:kt}))}}function yi(C){let U=Jl(C),O=Math.PI/2-Ci.degToRad(C),j=C>.5,it=0,Ct=0;wt.forEach((kt,fe)=>{let Se=kt.plan;kt.pivot.visible=j,kt.pivot.rotation.x=O,kt.pivot.position.y=.03+kt.lift*U.y,kt.pivot.position.z=kt.D+kt.lift*U.z;let{A:Dn,B:wn,C:Ae}=a0(wt.list,vt,fe,C),ke=Se.sx-Se.sw/2;at(ke,Dn.y+.02,Dn.z,[Se.sw,0,0],[0,Ae.y-Dn.y,Ae.z-Dn.z]),Se.thin?$t.setMatrixAt(Ct++,tt):At.setMatrixAt(it++,tt),Se.thin&&(at(ke,wn.y+.03-.025*U.z,wn.z-.025*U.y,[Se.sw,0,0],[0,Ae.y-wn.y,Ae.z-wn.z]),$t.setMatrixAt(Ct++,tt)),kt.popup.shadow&&(kt.popup.shadow.visible=C>25,kt.popup.shadow.material.opacity=ti((C-25)/50,0,1))}),At&&(At.count=j?it:0,$t.count=j?Ct:0,At.instanceMatrix.needsUpdate=$t.instanceMatrix.needsUpdate=!0);for(let kt of de){let{x:fe,zf:Se,w:Dn,h:wn,mesh:Ae}=kt,ke=fe-Dn/2,en=fe+Dn/2,Un=wn*U.y,oe=wn*U.z,Oe=Ae.geometry.attributes.position;[[ke,.02,Se],[en,.02,Se],[en,.02+Un,Se+oe],[ke,.02+Un,Se+oe],[ke,Un,oe+Se],[en,Un,oe+Se],[en,Un,oe],[ke,Un,oe],[ke,.02,0],[ke,.02,Se],[ke,Un,Se+oe],[ke,Un,oe],[en,.02,Se],[en,.02,0],[en,Un,oe],[en,Un,Se+oe]].forEach(([dn,gn,nn],pn)=>Oe.setXYZ(pn,dn,gn,nn)),Oe.needsUpdate=!0,Ae.geometry.computeVertexNormals(),Ae.visible=j}}function ms(C){W=C,S.rotation.x=-Ci.degToRad(C),yi(C),De(C);for(let{object:U,shadow:O,mode:j,dir:it,delay:Ct}of k){if(j==="kin")continue;let kt=ti((C-20-Ct*30)/48,0,1);U.visible=kt>.01;let fe=Xf(kt);j==="grow"?U.scale.y=Math.max(.01,fe):U.rotation.x=it*(1-fe)*(Math.PI/2),O&&(O.visible=kt>.3,O.material.opacity=kt)}t(Math.round(C))}function Bs(C,U=0){if(!U){ht=null,ms(C);return}ht={from:W,to:C,start:performance.now(),duration:U}}let Ui="sunset";u.background=new Vt,u.fog=new nl("#efe4d2",30,58);let dr=C=>{let U=d0(gt);return{back:new Vt(U.back).lerp(new Vt(C.bg),C.mix),table:new Vt(U.table).lerp(new Vt(C.table),C.mix),sky:new Vt(C.sky),ground:new Vt(C.ground),hemi:C.hemi,sunColor:new Vt(C.sunColor),sun:C.sun,pos:new L(...C.pos),env:C.env,exposure:C.exposure,candle:C.candle}};function po(C){u.background.copy(C.back),u.fog.color.copy(C.back),E.material.color.copy(C.table),d.color.copy(C.sky),d.groundColor.copy(C.ground),d.intensity=C.hemi,v.color.copy(C.sunColor),v.intensity=C.sun,v.position.copy(C.pos),u.environmentIntensity=C.env,h.toneMappingExposure=C.exposure,y.userData.base=C.candle,g.visible=C.candle>.5,pr=C}let pr=null,oi=null;function mo(){oi=null,po(dr(go[Ui]||go.sunset))}function mr(C,U=0){if(Ui=C,vi=1,!U||!pr)return mo();oi={from:pr,to:dr(go[C]||go.sunset),start:performance.now(),duration:U}}function jo(C,U,O){let j={};for(let it of Object.keys(C))j[it]=typeof C[it]=="number"?C[it]+(U[it]-C[it])*O:C[it].clone().lerp(U[it],O);return j}let vi=1,Qo=Object.assign(document.createElement("canvas"),{width:64,height:64});{let C=Qo.getContext("2d"),U=C.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,255,255,.55)"),U.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=U,C.fillRect(0,0,64,64)}let _o=[];function Xl(C){if(C===0&&vi>0&&!c())for(let U of g.userData.flames)for(let O=0;O<5;O++){let j=new cs(new Gi({map:new Bn(Qo),color:"#d8d2cc",transparent:!0,opacity:0,depthWrite:!1}));U.getWorldPosition(j.position),j.userData={age:-O*.16,sway:Math.random()*6,x:j.position.x},j.scale.setScalar(.2),u.add(j),_o.push(j)}vi=C}function T(C){_o=_o.filter(U=>{let O=U.userData;return O.age+=C,O.age<0||(U.position.y+=C*.75,U.position.x=O.x+Math.sin(O.age*2.4+O.sway)*.16*O.age,U.scale.setScalar(.2+O.age*.32),U.material.opacity=Math.max(0,.5*Math.min(1,O.age*4)*(1-O.age/2.4)),O.age<2.4)?!0:(U.material.map.dispose(),U.material.dispose(),U.removeFromParent(),!1)})}function H(C){let U=_?.layers?.length?yy:gy,O=x.aspect<.85&&U[C]||xy[C],j=new L(...O.target),it=Math.max(1,(x.aspect<.85?1.12:1.3)/x.aspect*Math.tan(Math.PI/10)/Math.tan(Ci.degToRad(x.fov/2)));return{pos:new L(...O.pos).sub(j).multiplyScalar(it).add(j),target:j}}let Z="wide";function Y(C,U=1500){Z=C;let O=H(C);if(!U){_t=null,x.position.copy(O.pos),m.target.copy(O.target);return}z(O,U)}function z(C,U){let O=new hs().setFromVector3(x.position.clone().sub(m.target)),j=new hs().setFromVector3(C.pos.clone().sub(C.target)),it=Math.atan2(Math.sin(j.theta-O.theta),Math.cos(j.theta-O.theta));_t={from:O,end:j,turn:it,fromTarget:m.target.clone(),to:C,start:performance.now(),duration:c()?Math.min(U,500):U}}let ct=null,bt=0;function zt(C,U=2400){ct&&(bt=ti(C,0,ct.count-1),Z=null,z(ct.spot(bt,x),Math.max(1,U)))}async function Gt(C){let U=(await Promise.all(C.map(async O=>({img:await Wl(O.src),caption:O.caption})))).filter(O=>O.img);return U.length?(ct?.dispose(),ct=Id(U),u.add(ct.group),m.enabled=!1,zt(0,4200),U.map(O=>O.caption||"")):[]}function ie(){let C=ct;if(!C)return;ct=null,m.enabled=!0,Y("full",3600);let U=setInterval(()=>{_t||(clearInterval(U),C.dispose())},200)}m.addEventListener("start",()=>{_t=null,Z=null});let se=600,Wt=new jt({side:ve,roughness:.55}),he=new Sn(new Kr(.13,8).scale(1,.65,1),Wt,se);he.frustumCulled=!1,he.count=0,u.add(he);let me=[],Ue=new Je,Wn=new Vt;function be(){for(let C=0;C<220;C++){let U=C%2===0;me.push({x:(Math.random()-.5)*12,y:6+Math.random()*7,z:Math.random()*8-1,size:U?.34:.8+Math.random()*.5,color:U?"#ffd66b":gt.petals[C%gt.petals.length],speed:.9+Math.random()*1.4,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0})}me=me.slice(-se)}function qt({x:C,y:U,z:O},j){for(let it=0;it<16;it++)me.push({x:C+(Math.random()-.5)*1.1,y:U+j*.75+Math.random()*.8,z:O+(Math.random()-.5)*.9,size:.3+Math.random()*.3,color:it%2?"#ffd66b":gt.petals[it%gt.petals.length],speed:.7+Math.random()*.7,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0});me=me.slice(-se)}let ai=0;function Ie(C){if(!(!gt?.snow||c()||me.length>se-240))for(ai+=Math.min(C,.1)*11;ai>1;ai--)me.push({x:(Math.random()-.5)*13,y:7+Math.random()*2,z:Math.random()*9-2,size:.16+Math.random()*.18,color:"#ffffff",speed:.32+Math.random()*.3,spin:Math.random()*2-1,phase:Math.random()*6,rx:0,ry:0})}function li(C,U){Ie(U),!(!me.length&&!he.count)&&(me=me.filter(O=>O.y>.05),me.forEach((O,j)=>{O.y-=O.speed*U,O.x+=Math.sin(C/600+O.phase)*U*.6,O.rx+=O.spin*U,O.ry+=O.spin*U*.7,Ue.position.set(O.x,O.y,O.z),Ue.rotation.set(O.rx,O.ry,0),Ue.scale.setScalar(O.size),Ue.updateMatrix(),he.setMatrixAt(j,Ue.matrix),he.setColorAt(j,Wn.set(O.color))}),he.count=me.length,he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0))}let Mi=[],Xn=130,ks=Array.from({length:Xn},()=>new L().randomDirection().multiplyScalar(.55+Math.random()*.45));function Ze(){let C=new Float32Array(Xn*3),U=new zo(new Ke().setAttribute("position",new cn(C,3)),new Jr({color:gt.petals[Math.floor(Math.random()*gt.petals.length)],size:.17,transparent:!0,blending:Ps,depthWrite:!1,fog:!1,toneMapped:!1}));U.frustumCulled=!1;let O=new L((Math.random()-.5)*15,6.5+Math.random()*3.5,-3-Math.random()*4);u.add(U),Mi.push({points:U,pos:C,at:O,age:0,power:2.6+Math.random()*1.6})}let qn=[];function Hs(C){let[U,O]=Jn(256,320),j=O.createRadialGradient(128,230,10,128,170,170);j.addColorStop(0,"#fff3b8"),j.addColorStop(.45,"#ffb84d"),j.addColorStop(1,"#d9541e"),O.fillStyle=j,O.beginPath(),O.moveTo(56,40),O.quadraticCurveTo(128,2,200,40),O.quadraticCurveTo(246,170,196,292),O.quadraticCurveTo(128,312,60,292),O.quadraticCurveTo(10,170,56,40),O.fill(),O.strokeStyle="rgba(140, 50, 10, .35)",O.lineWidth=3;for(let fe of[92,164])O.beginPath(),O.moveTo(fe,22),O.quadraticCurveTo(fe+(fe-128)*.5,170,fe,302),O.stroke();O.fillStyle="#6b1d08",O.textAlign="center",O.textBaseline="middle";let it=C.length>11&&C.includes(" ")?[C.slice(0,C.lastIndexOf(" ",Math.ceil(C.length*.6))),C.slice(C.lastIndexOf(" ",Math.ceil(C.length*.6))+1)].filter(Boolean):[C],Ct=46;do O.font=`italic 700 ${Ct}px "Playfair Display", Georgia, serif`,Ct-=2;while(Math.max(...it.map(fe=>O.measureText(fe).width))>178&&Ct>14);it.forEach((fe,Se)=>O.fillText(fe,128,172+(Se-(it.length-1)/2)*(Ct+8)));let kt=new Bn(U);return kt.colorSpace=an,kt}function ei(C){let U=Math.min(24,C.length);for(let O=0;O<U;O++){let j=new cs(new Gi({map:Hs(C[O]),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),it=(x.aspect<.85?2.5:1.8)*(.9+Math.random()*.2);j.scale.set(it*.8,it,1);let kt=((U>1?(O*.618+.13)%1:.5)-.5)*Math.min(9,3+U);j.position.set(kt,1,2.6-Math.random()*2),u.add(j),qn.push({sprite:j,x:kt,age:-O*Math.min(.7,7/U),speed:.62+Math.random()*.22,phase:Math.random()*6})}}function Ni(C){for(let U=qn.length-1;U>=0;U--){let O=qn[U];if(O.age+=C,O.age<0)continue;let{sprite:j}=O;j.position.y=1+O.age*O.speed,j.position.x=O.x+Math.sin(O.age*.7+O.phase)*.35,j.material.rotation=Math.sin(O.age*.9+O.phase)*.06,j.material.opacity=Math.min(1,O.age/1.2)*Math.min(1,Math.max(0,(17-O.age)/3)),O.age>17&&Oi(U)}}function Oi(C){let[{sprite:U}]=qn.splice(C,1);u.remove(U),U.material.map.dispose(),U.material.dispose()}function ta(C){Ni(C);for(let U=Mi.length-1;U>=0;U--){let O=Mi[U];O.age+=C;let j=O.power*(1-Math.exp(-2.4*O.age));ks.forEach((it,Ct)=>{O.pos[Ct*3]=O.at.x+it.x*j,O.pos[Ct*3+1]=O.at.y+it.y*j-.55*O.age*O.age,O.pos[Ct*3+2]=O.at.z+it.z*j}),O.points.geometry.attributes.position.needsUpdate=!0,O.points.material.opacity=Math.max(0,1-O.age/2.4),O.age>2.4&&(O.points.geometry.dispose(),O.points.material.dispose(),u.remove(O.points),Mi.splice(U,1))}}let Ld=new Float32Array(330).map((C,U)=>U%3===1?Math.random()*8:(Math.random()-.5)*18),Dd=new Ke().setAttribute("position",new cn(Ld,3)),qf=new zo(Dd,new Jr({color:"#fff3cc",size:.06,transparent:!0,opacity:.7,depthWrite:!1}));u.add(qf);let ea=new $o,$f=new st,Zf=new fi(new L(0,1,0),0),tn=null;function ql(C){let U=f.getBoundingClientRect();$f.set((C.clientX-U.left)/U.width*2-1,-((C.clientY-U.top)/U.height)*2+1),ea.setFromCamera($f,x)}function Yf(C){return Zf.constant=-C,ea.ray.intersectPlane(Zf,new L)}function Jf(){if(W<60)return null;let C=ea.intersectObjects(V.map(U=>U.card.userData.front)).find(U=>kf(U.object.userData.item.card.userData.source,U.uv));return C?C.object.userData.item:null}e.addEventListener("pointerdown",C=>{if(C.button||ct)return;ql(C);let U=Jf();if(U){let Ct=o&&U===Q,kt=Yf(U.lift);tn={type:"item",item:U,moving:Ct,moved:!1,sx:C.clientX,sy:C.clientY,offset:kt?U.pivot.position.clone().sub(kt):null},Ct&&(m.enabled=!1);return}let O=ea.intersectObjects(et)[0],j=W<5,it=O&&S.worldToLocal(O.point.clone()).z>xn*.78;if(O&&(j||it)){m.enabled=!1,tn={type:"lid",y:C.clientY,from:W,moved:!1,closed:j},ht=null;return}tn={type:"empty",moved:!1,sx:C.clientX,sy:C.clientY}},!0),window.addEventListener("pointermove",C=>{if(tn){if(tn.type==="lid"){let U=tn.y-C.clientY;Math.abs(U)>4&&(tn.moved=!0),tn.moved&&ms(ti(tn.from+U*.45,0,125));return}if(Math.hypot(C.clientX-tn.sx,C.clientY-tn.sy)>5&&(tn.moved=!0),tn.type==="item"&&tn.moving&&tn.moved&&tn.offset){ql(C);let U=Yf(tn.item.lift);if(!U)return;let O=Math.round(ti(U.x+tn.offset.x,-4.5,4.5)*20)/20,j=Math.round(ti(U.z+tn.offset.z,.5,6.5)*20)/20;i(tn.item.key,{x:O,z:j},!1)}}});let na=new Set;function Ud(C){c()||(C.hop=performance.now(),qt(C.pivot.position,C.baseHeight*C.card.scale.y)),na.add(C.key);let U=na.size===V.length;s(na.size,V.length,C.name),U&&(na.clear(),be())}let Kf=()=>{if(!tn)return;let C=tn;tn=null,m.enabled=!ct,C.type==="lid"&&!C.moved&&C.closed&&(Bs(Dt,2400),be()),C.type==="empty"&&!C.moved&&o&&It(null),C.type==="item"&&(!C.moved&&!o?Ud(C.item):C.moved?C.moving&&i(C.item.key,{},!0):It(C.item.key))};window.addEventListener("pointerup",Kf),window.addEventListener("pointercancel",Kf),e.addEventListener("pointermove",C=>{if(tn||C.pointerType!=="mouse")return;ql(C);let U=Jf();f.style.cursor=U?o&&U===Q?"move":"pointer":""});function jf(){if(!f.isConnected)return;let{clientWidth:C,clientHeight:U}=e;!C||!U||(h.setSize(C,U),x.aspect=C/U,x.fov=x.aspect<.85?52:36,x.updateProjectionMatrix(),g.userData.arrange(x.aspect<.85),ct?zt(bt,1):Z&&Y(Z,0))}new ResizeObserver(jf).observe(e),jf();let xo=Math.min(devicePixelRatio,2),$l=0,Zl=0;function Nd(C){l||(Zl++,C>1/32&&$l++,!(Zl<90)&&($l>55&&xo>1&&(xo=Math.max(1,xo-.35),h.setPixelRatio(xo)),Zl=$l=0))}let Qf=new hs,t0=new L,e0=new L,pi={x:0,y:0,tx:0,ty:0},ia=0;o||e.addEventListener("pointermove",C=>{C.pointerType==="mouse"&&(pi.tx=(C.clientX/innerWidth-.5)*2,pi.ty=(C.clientY/innerHeight-.5)*2)});let zs=null;function n0(C){if(C.beta===null||C.gamma===null||Yl())return;let U=screen.orientation?.angle||0,[O,j]=U===90?[C.beta,-C.gamma]:U===270?[-C.beta,C.gamma]:[C.gamma,C.beta];Math.abs(O)>80||(zs??={x:O,y:j},zs.x+=(O-zs.x)*.006,zs.y+=(j-zs.y)*.006,pi.tx=ti((O-zs.x)/16,-1.4,1.4),pi.ty=ti((j-zs.y)/16,-1.4,1.4))}function Od(){o||l||!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission||window.addEventListener("deviceorientation",n0)}function Fd(C,U){let O=1-Math.exp(-U*2.6);pi.x+=(pi.tx-pi.x)*O,pi.y+=(pi.ty-pi.y)*O;let j=x.position.distanceTo(m.target)/18;t0.set((Math.sin(C/3900)*.14+pi.x*.55)*j,(Math.sin(C/5100)*.09-pi.y*.3)*j,0).applyQuaternion(x.quaternion),x.position.add(t0),x.lookAt(m.target)}function Bd(C){let U=(C-ia)/1e3,O=U>2.4||W<60;for(let{object:j,mode:it,dir:Ct,delay:kt}of k){let fe=O?0:Math.sin(U*8.5-kt*2)*Math.exp(-U*2.3)*Math.min(1,U*5);if(it==="kin"){j.rotation.x=Math.PI/2-Ci.degToRad(W)+fe*.03;continue}let Se=ti((W-20-kt*30)/48,0,1);it==="grow"?j.scale.y=Math.max(.01,Xf(Se)+fe*.018):j.rotation.x=Ct*(1-Xf(Se))*(Math.PI/2)+fe*.055}O&&(ia=0)}let i0=!1,s0=performance.now();return h.setAnimationLoop(C=>{let U=Math.min(.05,(C-s0)/1e3);if(s0=C,i0||document.hidden)return;if(ht){let it=ti((C-ht.start)/ht.duration,0,1);ms(ht.from+(ht.to-ht.from)*Wf(it)),it===1&&(ht.to>60&&ht.from<60&&!c()&&(ia=C),ht=null)}if(_t){let it=Wf(ti((C-_t.start)/_t.duration,0,1));m.target.lerpVectors(_t.fromTarget,_t.to.target,it);let{from:Ct,end:kt,turn:fe}=_t;Qf.set(Ct.radius+(kt.radius-Ct.radius)*it,Ct.phi+(kt.phi-Ct.phi)*it,Ct.theta+fe*it),x.position.setFromSpherical(Qf).add(m.target),it===1&&(_t=null)}let O=x.position.distanceTo(m.target);if(u.fog.near=Math.max(30,O+11),u.fog.far=u.fog.near+28,oi){let it=ti((C-oi.start)/oi.duration,0,1);po(jo(oi.from,oi.to,Wf(it))),it===1&&(oi=null)}ct?.update(C,bt),ia&&Bd(C),T(U),li(C,U),ta(U),Nd(U),qf.rotation.y=C/6e4,G?.(C/1e3);for(let it of $){let Ct=Math.sin(C/900+it.phase);it.type==="sway"&&(it.card.rotation.z=Ct*.016),it.type==="float"&&(it.card.position.y=Ct*.14),it.type==="bob"&&(it.card.position.x=Ct*.28),it.type==="bobBack"&&(it.card.position.x=-Ct*.28)}for(let it of V){if(!it.hop)continue;let Ct=ti((C-it.hop)/760,0,1);it.card.rotation.x=-Math.sin(Ct*Math.PI*2)*.16*(1-Ct);let kt=$.some(fe=>fe.card===it.card&&fe.type==="sway");it.card.rotation.z=(kt?it.card.rotation.z:0)+Math.sin(Ct*Math.PI*3)*.13*(1-Ct),Ct===1&&(it.hop=0)}if(g.visible?(y.intensity=y.userData.base*vi*(1+Math.sin(C/90)*.05+Math.sin(C/37)*.04),g.userData.wax.emissiveIntensity=.04+.18*vi,g.userData.flames.forEach((it,Ct)=>{let kt=(1-vi)*.22;it.visible=vi>.02,it.scale.y=(.84+Math.sin(C/80+Ct*2)*.07+Math.sin(C/29+Ct)*kt)*(.25+.75*vi)})):y.intensity=0,A.visible=!!Q&&W>60,A.visible){let it=Q.pivot.position;A.position.set(it.x,it.y+.02,it.z),A.scale.setScalar(Math.max(.5,Q.card.userData.width*Q.card.scale.x/2))}m.update();let j=!o&&!c()&&!_t&&!tn;j&&(e0.copy(x.position),Fd(C,U)),h.render(u,x),r?.(f,C),j&&(x.position.copy(e0),x.lookAt(m.target))}),{build:ft,setCustomArt:Xt,refreshText:N,followTilt:Od,updateItem:yt,paperPrint:ri,select:It,setAngle:Bs,setLight:mr,enterMemories:Gt,showMemory:zt,leaveMemories:ie,setFlame:Xl,setView:Y,burst:be,hopping:()=>V.filter(C=>C.hop).length,itemSpots(){return x.updateMatrixWorld(),V.map(C=>{let U=C.card.localToWorld(new L(0,C.baseHeight*.45,0)).project(x);return{x:(U.x+1)/2*e.clientWidth,y:(1-U.y)/2*e.clientHeight}})},lanterns:ei,get lanternCount(){return qn.length},fireworks(C=12){for(let U=0;U<C;U++)setTimeout(Ze,U*420)},noteVisibility(){u.updateMatrixWorld(!0);let C=new $o,U=[];I.traverse(it=>{it.isMesh&&!et.includes(it)&&it!==ne&&it.visible&&U.push(it)});let O=0,j=0;for(let it=0;it<=12;it++)for(let Ct=0;Ct<=12;Ct++){let kt=gt.kiri?200+1e3*it/12:905+430*it/12,fe=gt.kiri?1e3*(1-6.8/xn)+1e3*(6.8-gt.kiri.text-.2)/xn*(Ct/12):100+480*Ct/12,Dn=S.localToWorld(new L(kt/1400*di-di/2,.04,xn-fe/1e3*xn)).clone().sub(x.position);C.set(x.position,Dn.clone().normalize()),C.far=Dn.length()-.05;let wn=C.intersectObjects(U,!1).find(Ae=>{for(let en=Ae.object;en;en=en.parent)if(!en.visible)return!1;if(Ae.object.material?.map===void 0||!Ae.object.material.alphaTest||!Ae.uv)return!Ae.object.material.transparent;let ke=Ae.object.parent?.userData.source;return ke?kf(ke,Ae.uv):!0});j++,wn||O++}return O/j},cardOnScreen(){x.updateMatrixWorld(),u.updateMatrixWorld(!0);let C=[[-di/2,0,xn],[di/2,0,xn],[-di/2,0,0],[di/2,0,0]].map(j=>new L(...j));for(let j of[-di/2,di/2])C.push(S.localToWorld(new L(j,0,xn)));let U=C.map(j=>j.project(x)),O=j=>(Math.max(...U.map(it=>it[j]))-Math.min(...U.map(it=>it[j])))/2;return{width:+O("x").toFixed(2),height:+O("y").toFixed(2)}},stats:()=>({calls:h.info.render.calls,triangles:h.info.render.triangles,textures:h.info.memory.textures,geometries:h.info.memory.geometries,ratio:xo,clear:x.position.distanceTo(m.target)+8<u.fog.near}),getAngle:()=>W,setPaused:C=>{i0=C},setOpenAngle:C=>{Dt=C},cinematic(){Bs(0),Y("top",0),Y("full",5600),setTimeout(()=>Bs(Dt,4e3),900),setTimeout(be,3700)},snapshot(){m.update();let C=A.visible;A.visible=!1,Q?.card.userData.front.material.emissive.set("#000"),h.render(u,x);let U=f.toDataURL("image/png");return A.visible=C,Q?.card.userData.front.material.emissive.set("#3a2600"),U},destroy(){ct?.dispose(),h.setAnimationLoop(null),Yt(u);for(let C of Ot.values())R(C,!0).dispose();u.environment?.dispose(),window.removeEventListener("deviceorientation",n0),h.dispose(),h.forceContextLoss(),f.remove()},stream:C=>f.captureStream(C)}}export{xy as a,vy as b,_v as c,xv as d};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
