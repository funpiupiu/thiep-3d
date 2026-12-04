import{a as El}from"./chunk-JKBVLRYS.js";import{a as Ho,b as Jr,c as ff}from"./chunk-SAEVB6GJ.js";import{a as Mn,b as Kn,c as Ce,d as uf,e as ve,f as cn,g as Wt,h as Fi,i as df,j as pf,k as Ge,l as os,m as Oe,n as mf,o as _f,p as gf,q as ai,r as xf}from"./chunk-WO3NO56Z.js";var qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Au=0,yf=1,Cu=2;var Ka=1,Ru=2,Gi=3,xs=0,fn=1,We=2,ms=0,Sr=1,ys=2,vf=3,Mf=4,Pu=5,Os=100,Iu=101,Lu=102,Du=103,Uu=104,Nu=200,Ou=201,Fu=202,Bu=203,rc=204,oc=205,Hu=206,ku=207,zu=208,Vu=209,Gu=210,Wu=211,Xu=212,qu=213,$u=214,ac=0,lc=1,cc=2,Ar=3,hc=4,fc=5,uc=6,dc=7,D0=0,Zu=1,Yu=2,_s=0,Ju=1,Ku=2,ju=3,Qu=4,td=5,ed=6,Ph=7;var U0=300,Cr=301,Rr=302,pc=303,mc=304,ja=306,mo=1e3,Bs=1001,_c=1002,ei=1003,nd=1004;var ko=1005;var Ti=1006,Tl=1007;var Hs=1008;var qi=1009,N0=1010,O0=1011,_o=1012,Ih=1013,ks=1014,wi=1015,Ao=1016,Lh=1017,Dh=1018,Pr=1020,F0=35902,B0=1021,H0=1022,mi=1023,k0=1024,z0=1025,Er=1026,Ir=1027,Uh=1028,Nh=1029,V0=1030,Oh=1031;var Fh=1033,ga=33776,xa=33777,ya=33778,va=33779,gc=35840,xc=35841,yc=35842,vc=35843,Mc=36196,bc=37492,Sc=37496,Ec=37808,Tc=37809,wc=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Oc=37820,Fc=37821,Ma=36492,Bc=36494,Hc=36495,G0=36283,kc=36284,zc=36285,Vc=36286;var ba=2300,Gc=2301,wl=2302,bf=2400,Sf=2401,Ef=2402;var id=3200,sd=3201;var W0=0,rd=1,ds="",Qe="srgb",kr="srgb-linear",Qa="linear",Fe="srgb";var nr=7680;var Tf=519,od=512,ad=513,ld=514,X0=515,cd=516,hd=517,fd=518,ud=519,Wc=35044;var wf="300 es",Wi=2e3,Sa=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,co=Math.PI/180,go=180/Math.PI;function Ai(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Sn(n,t,e){return Math.max(t,Math.min(e,n))}function Bh(n,t){return(n%t+t)%t}function dd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function pd(n,t,e){return n!==t?(e-n)/(t-n):0}function ho(n,t,e){return(1-e)*n+e*t}function md(n,t,e,i){return ho(n,t,1-Math.exp(-e*i))}function _d(n,t=1){return t-Math.abs(Bh(n,t*2)-t)}function gd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function yd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vd(n,t){return n+Math.random()*(t-n)}function Md(n){return n*(.5-Math.random())}function bd(n){n!==void 0&&(Af=n);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(n){return n*co}function Ed(n){return n*go}function Td(n){return(n&n-1)===0&&n!==0}function wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ad(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cd(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*_,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*_,a*c);break;case"ZYZ":n.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bs={DEG2RAD:co,RAD2DEG:go,generateUUID:Ai,clamp:Sn,euclideanModulo:Bh,mapLinear:dd,inverseLerp:pd,lerp:ho,damp:md,pingpong:_d,smoothstep:gd,smootherstep:xd,randInt:yd,randFloat:vd,randFloatSpread:Md,seededRandom:bd,degToRad:Sd,radToDeg:Ed,isPowerOfTwo:Td,ceilPowerOfTwo:wd,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:Cd,normalize:Le,denormalize:pi},it=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],_=i[8],g=s[0],m=s[3],d=s[6],v=s[1],y=s[4],x=s[7],C=s[2],E=s[5],A=s[8];return r[0]=o*g+a*v+l*C,r[3]=o*m+a*y+l*E,r[6]=o*d+a*x+l*A,r[1]=c*g+h*v+f*C,r[4]=c*m+h*y+f*E,r[7]=c*d+h*x+f*A,r[2]=u*g+p*v+_*C,r[5]=u*m+p*y+_*E,r[8]=u*d+p*x+_*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,_=e*f+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=f*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new le;function q0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rd(){let n=Ea("canvas");return n.style.display="block",n}var Cf={};function ao(n){n in Cf||(Cf[n]=!0,console.warn(n))}function Pd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Id(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ld(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Fe&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Fe&&(n.r=Tr(n.r),n.g=Tr(n.g),n.b=Tr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ds?Qa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rf=[.64,.33,.3,.6,.15,.06],Pf=[.2126,.7152,.0722],If=[.3127,.329],Lf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[kr]:{primaries:Rf,whitePoint:If,transfer:Qa,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:Pf,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Rf,whitePoint:If,transfer:Fe,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:Pf,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var ir,Xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ir===void 0&&(ir=Ea("canvas")),ir.width=t.width,ir.height=t.height;let i=ir.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ir}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dd=0,Ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cl(s[o].image)):r.push(Cl(s[o]))}else r=Cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ud=0,Wn=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bs,s=Bs,r=Ti,o=Hs,a=mi,l=qi,c=n.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ai(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==U0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=U0;Wn.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,C=(d+1)/2,E=(h+u)/4,A=(f+g)/4,I=(_+m)/4;return y>x&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=A/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=I/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=I/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-_)*(m-_)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends $i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(f!==g||l!==u||c!==p||h!==_){let m=1-a,d=l*u+c*p+h*_+f*g,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let C=Math.sqrt(y),E=Math.atan2(C,d*v);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let x=a*v;if(l=l*m+u*x,c=c*m+p*x,h=h*m+_*x,f=f*m+g*x,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*f+l*p-c*u,t[e+1]=l*_+h*u+c*f-a*p,t[e+2]=c*_+h*p+a*u-l*f,t[e+3]=h*_-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new D,Uf=new _i,Yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Vo.subVectors(this.max,Kr),sr.subVectors(t.a,Kr),rr.subVectors(t.b,Kr),or.subVectors(t.c,Kr),as.subVectors(rr,sr),ls.subVectors(or,rr),Rs.subVectors(sr,or);let e=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,as.z,0,-as.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-as.y,as.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return!Pl(e,sr,rr,or,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,sr,rr,or,Vo))?!1:(Go.crossVectors(as,ls),e=[Go.x,Go.y,Go.z],Pl(e,sr,rr,or,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bi=[new D,new D,new D,new D,new D,new D,new D,new D],fi=new D,zo=new Yi,sr=new D,rr=new D,or=new D,as=new D,ls=new D,Rs=new D,Kr=new D,Vo=new D,Go=new D,Ps=new D;function Pl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ps.fromArray(n,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nd=new Yi,jr=new D,Il=new D,vs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Il)),this.expandByPoint(jr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new D,Ll=new D,Wo=new D,cs=new D,Dl=new D,Xo=new D,Ul=new D,zs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=cs.dot(this.direction),l=-cs.dot(Wo),c=cs.lengthSq(),h=Math.abs(1-o*o),f,u,p,_;if(h>0)if(f=o*l-a,u=o*a-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let g=1/h;f*=g,u*=g,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ll).addScaledVector(Wo,u),p}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){Dl.subVectors(e,t),Xo.subVectors(i,t),Ul.crossVectors(Dl,Xo);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);let l=a*this.direction.dot(Xo.crossVectors(cs,Xo));if(l<0)return null;let c=a*this.direction.dot(Dl.cross(cs));if(c<0||l+c>o)return null;let h=-a*cs.dot(Ul);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,_,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,_,g,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,_,g,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=_,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,_=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,_=c*h,g=c*f;e[0]=u+g*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,_=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,_=a*h,g=a*f;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=_*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+_,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Fd)}lookAt(t,e,i){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),hs.crossVectors(i,jn),hs.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),hs.crossVectors(i,jn)),hs.normalize(),qo.crossVectors(jn,hs),s[0]=hs.x,s[4]=qo.x,s[8]=jn.x,s[1]=hs.y,s[5]=qo.y,s[9]=jn.y,s[2]=hs.z,s[6]=qo.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],_=i[2],g=i[6],m=i[10],d=i[14],v=i[3],y=i[7],x=i[11],C=i[15],E=s[0],A=s[4],I=s[8],S=s[12],M=s[1],L=s[5],G=s[9],k=s[13],z=s[2],J=s[6],W=s[10],et=s[14],X=s[3],ht=s[7],_t=s[11],At=s[15];return r[0]=o*E+a*M+l*z+c*X,r[4]=o*A+a*L+l*J+c*ht,r[8]=o*I+a*G+l*W+c*_t,r[12]=o*S+a*k+l*et+c*At,r[1]=h*E+f*M+u*z+p*X,r[5]=h*A+f*L+u*J+p*ht,r[9]=h*I+f*G+u*W+p*_t,r[13]=h*S+f*k+u*et+p*At,r[2]=_*E+g*M+m*z+d*X,r[6]=_*A+g*L+m*J+d*ht,r[10]=_*I+g*G+m*W+d*_t,r[14]=_*S+g*k+m*et+d*At,r[3]=v*E+y*M+x*z+C*X,r[7]=v*A+y*L+x*J+C*ht,r[11]=v*I+y*G+x*W+C*_t,r[15]=v*S+y*k+x*et+C*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],_=t[3],g=t[7],m=t[11],d=t[15];return _*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+g*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],_=t[12],g=t[13],m=t[14],d=t[15],v=f*m*c-g*u*c+g*l*p-a*m*p-f*l*d+a*u*d,y=_*u*c-h*m*c-_*l*p+o*m*p+h*l*d-o*u*d,x=h*g*c-_*f*c+_*a*p-o*g*p-h*a*d+o*f*d,C=_*f*l-h*g*l-_*a*u+o*g*u+h*a*m-o*f*m,E=e*v+i*y+s*x+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(g*u*r-f*m*r-g*s*p+i*m*p+f*s*d-i*u*d)*A,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*d+i*l*d)*A,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*A,t[4]=y*A,t[5]=(h*m*r-_*u*r+_*s*p-e*m*p-h*s*d+e*u*d)*A,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*d-e*l*d)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*A,t[8]=x*A,t[9]=(_*f*r-h*g*r-_*i*p+e*g*p+h*i*d-e*f*d)*A,t[10]=(o*g*r-_*a*r+_*i*c-e*g*c-o*i*d+e*a*d)*A,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*p-e*a*p)*A,t[12]=C*A,t[13]=(h*g*s-_*f*s+_*i*u-e*g*u-h*i*m+e*f*m)*A,t[14]=(_*a*s-o*g*s-_*i*l+e*g*l+o*i*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,_=r*f,g=o*h,m=o*f,d=a*f,v=l*c,y=l*h,x=l*f,C=i.x,E=i.y,A=i.z;return s[0]=(1-(g+d))*C,s[1]=(p+x)*C,s[2]=(_-y)*C,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(u+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(_+y)*A,s[9]=(m-v)*A,s[10]=(1-(u+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),a=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let c=1/r,h=1/o,f=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=f,ui.elements[9]*=f,ui.elements[10]*=f,e.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(a===Wi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wi){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*c,p=(i+s)*h,_,g;if(a===Wi)_=(o+r)*f,g=-2*f;else if(a===Sa)_=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ar=new D,ui=new Me,Od=new D(0,0,0),Fd=new D(1,1,1),hs=new D,qo=new D,jn=new D,Nf=new Me,Of=new _i,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bd=0,Ff=new D,lr=new _i,ki=new Me,$o=new D,Qr=new D,Hd=new D,kd=new _i,Bf=new D(1,0,0),Hf=new D(0,1,0),kf=new D(0,0,1),zf={type:"added"},zd={type:"removed"},cr={type:"childadded",child:null},Nl={type:"childremoved",child:null},qe=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ci,i=new _i,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new le}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$o.copy(t):$o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Qr,$o,this.up):ki.lookAt($o,Qr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(ki),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qe.DEFAULT_UP=new D(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new D,zi=new D,Ol=new D,Vi=new D,hr=new D,fr=new D,Vf=new D,Fl=new D,Bl=new D,Hl=new D,kl=new Be,zl=new Be,Vl=new Be,ps=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),zi.subVectors(i,e),Ol.subVectors(t,e);let o=di.dot(di),a=di.dot(zi),l=di.dot(Ol),c=zi.dot(zi),h=zi.dot(Ol),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,_=(o*h-a*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return kl.setScalar(0),zl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,i),Vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,i),fr.subVectors(r,i),Fl.subVectors(t,i);let l=hr.dot(Fl),c=fr.dot(Fl);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,s);let h=hr.dot(Bl),f=fr.dot(Bl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(hr,o);Hl.subVectors(t,r);let p=hr.dot(Hl),_=fr.dot(Hl);if(_>=0&&p<=_)return e.copy(r);let g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(fr,a);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return Vf.subVectors(r,s),a=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(Vf,a);let d=1/(m+g+u);return o=g*d,a=u*d,e.copy(i).addScaledVector(hr,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Bh(t,1),e=Sn(e,0,1),i=Sn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=$0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Se.fromWorkingColorSpace(Dn.copy(this),t),Math.round(Sn(Dn.r*255,0,255))*65536+Math.round(Sn(Dn.g*255,0,255))*256+Math.round(Sn(Dn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Qe){Se.fromWorkingColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Zo);let i=ho(fs.h,Zo.h,e),s=ho(fs.s,Zo.s,e),r=ho(fs.l,Zo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Kt;Kt.NAMES=$0;var Vd=0,Ji=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ai(),this.name="",this.blending=Sr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},un=class extends Ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=D0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new D,Yo=new it,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var Aa=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ca=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gd=0,li=new Me,Wl=new qe,ur=new D,Qn=new Yi,to=new Yi,bn=new D,Ye=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q0(t)?Ca:Aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Qn.min,to.min),Qn.expandByPoint(bn),bn.addVectors(Qn.max,to.max),Qn.expandByPoint(bn)):(Qn.expandByPoint(to.min),Qn.expandByPoint(to.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(t,c),bn.add(ur)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,f=new D,u=new it,p=new it,_=new it,g=new D,m=new D;function d(I,S,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),_.sub(u);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(L),a[I].add(g),a[S].add(g),a[M].add(g),l[I].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],L=M.start,G=M.count;for(let k=L,z=L+G;k<z;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new D,x=new D,C=new D,E=new D;function A(I){C.fromBufferAttribute(s,I),E.copy(C);let S=a[I];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(E,S);let L=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,S=v.length;I<S;++I){let M=v[I],L=M.start,G=M.count;for(let k=L,z=L+G;k<z;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let d=0;d<h;d++)u[_++]=c[p++]}return new rn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new Me,Is=new zs,Jo=new vs,Wf=new D,Ko=new D,jo=new D,Qo=new D,Xl=new D,ta=new D,Xf=new D,ea=new D,at=class extends qe{constructor(t=new Ye,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Xl.fromBufferAttribute(f,t),o?ta.addScaledVector(Xl,h):ta.addScaledVector(Xl.sub(e),h))}e.add(ta)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(Jo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Jo,Wf)===null||Is.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){let m=u[_],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,C=y;x<C;x+=3){let E=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=na(this,d,t,i,c,h,f,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=_,d=g;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=na(this,o,t,i,c,h,f,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){let m=u[_],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,C=y;x<C;x+=3){let E=x,A=x+1,I=x+2;s=na(this,d,t,i,c,h,f,E,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=_,d=g;m<d;m+=3){let v=m,y=m+1,x=m+2;s=na(this,o,t,i,c,h,f,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wd(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;ea.copy(a),ea.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:n}}function na(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ko),n.getVertexPosition(l,jo),n.getVertexPosition(c,Qo);let h=Wd(n,t,e,i,Ko,jo,Qo,Xf);if(h){let f=new D;ps.getBarycoord(Xf,Ko,jo,Qo,f),s&&(h.uv=ps.getInterpolatedAttribute(s,a,l,c,f,new it)),r&&(h.uv1=ps.getInterpolatedAttribute(r,a,l,c,f,new it)),o&&(h.normal=ps.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};ps.getNormal(Ko,jo,Qo,u.normal),h.face=u,h.barycoord=f}return h}var De=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function _(g,m,d,v,y,x,C,E,A,I,S){let M=x/A,L=C/I,G=x/2,k=C/2,z=E/2,J=A+1,W=I+1,et=0,X=0,ht=new D;for(let _t=0;_t<W;_t++){let At=_t*L-k;for(let ne=0;ne<J;ne++){let Xt=ne*M-G;ht[g]=Xt*v,ht[m]=At*y,ht[d]=z,c.push(ht.x,ht.y,ht.z),ht[g]=0,ht[m]=0,ht[d]=E>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(ne/A),f.push(1-_t/I),et+=1}}for(let _t=0;_t<I;_t++)for(let At=0;At<A;At++){let ne=u+At+J*_t,Xt=u+At+J*(_t+1),K=u+(At+1)+J*(_t+1),mt=u+(At+1)+J*_t;l.push(ne,Xt,mt),l.push(Xt,K,mt),X+=6}a.addGroup(p,X,S),p+=X,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Hn(n){let t={};for(let e=0;e<n.length;e++){let i=Lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Xd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Z0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var qd={clone:Lr,merge:Hn},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ra=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new D,qf=new it,$f=new it,Un=class extends Ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,qf,$f),e.subVectors($f,qf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,pr=1,Zc=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new Un(dr,pr,t,e);r.layers=this.layers,this.add(r);let o=new Un(dr,pr,t,e);o.layers=this.layers,this.add(o);let a=new Un(dr,pr,t,e);a.layers=this.layers,this.add(a);let l=new Un(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Un(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Pa=class extends Wn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ms});r.uniforms.tEquirect.value=e;let o=new at(s,r),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=Ti),new Zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ql=new D,Yd=new D,Jd=new le,ti=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ql.subVectors(i,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new vs,ia=new D,yo=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],_=s[9],g=s[10],m=s[11],d=s[12],v=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,m-p,x-d).normalize(),i[1].setComponents(l+r,u+c,m+p,x+d).normalize(),i[2].setComponents(l+o,u+h,m+_,x+v).normalize(),i[3].setComponents(l-o,u-h,m-_,x-v).normalize(),i[4].setComponents(l-a,u-f,m-g,x-y).normalize(),e===Wi)i[5].setComponents(l+a,u+f,m+g,x+y).normalize();else if(e===Sa)i[5].setComponents(a,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Y0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Kd(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nn=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],_=[],g=[],m=[];for(let d=0;d<h;d++){let v=d*u-o;for(let y=0;y<c;y++){let x=y*f-r;_.push(x,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,x=v+c*(d+1),C=v+1+c*(d+1),E=v+1+c*d;p.push(y,x,E),p.push(x,C,E)}this.setIndex(p),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:jd,alphahash_pars_fragment:Qd,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:fp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:_p,color_fragment:gp,color_pars_fragment:xp,color_pars_vertex:yp,color_vertex:vp,common:Mp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Pp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Op,fog_fragment:Fp,fog_pars_fragment:Bp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:kp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:$p,lights_phong_pars_fragment:Zp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Kp,lights_fragment_maps:jp,lights_fragment_end:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:fm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:_m,normal_pars_fragment:gm,normal_pars_vertex:xm,normal_vertex:ym,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Em,opaque_fragment:Tm,packing:wm,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Om,skinbase_vertex:Fm,skinning_pars_vertex:Bm,skinning_vertex:Hm,skinnormal_vertex:km,specularmap_fragment:zm,specularmap_pars_fragment:Vm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:$m,uv_pars_vertex:Zm,uv_vertex:Ym,worldpos_vertex:Jm,background_vert:Km,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:f1,meshbasic_frag:u1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:_1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:y1,meshphong_frag:v1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:S1,meshtoon_frag:E1,points_vert:T1,points_frag:w1,shadow_vert:A1,shadow_frag:C1,sprite_vert:R1,sprite_frag:P1},Mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ei={basic:{uniforms:Hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Hn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Hn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Hn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Hn([Mt.points,Mt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Hn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Hn([Mt.common,Mt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Hn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Hn([Mt.sprite,Mt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Hn([Mt.common,Mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Hn([Mt.lights,Mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Ei.physical={uniforms:Hn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var sa={r:0,b:0,g:0},Ds=new Ci,I1=new Me;function L1(n,t,e,i,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,x=_(v);x===null?d(a,l):x&&x.isColor&&(d(x,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let x=_(y);x&&(x.isCubeTexture||x.mapping===ja)?(h===void 0&&(h=new at(new De(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Lr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ds.copy(y.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(Ds)),h.material.toneMapped=Se.getTransfer(x.colorSpace)!==Fe,(f!==x||u!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new at(new Nn(2,2),new Ri({name:"BackgroundMaterial",uniforms:Lr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(sa,Z0(n)),i.buffers.color.setClear(sa.r,sa.g,sa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:g,addToRenderList:m}}function D1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,L,G,k,z){let J=!1,W=f(k,G,L);r!==W&&(r=W,c(r.object)),J=p(M,k,G,z),J&&_(M,k,G,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,x(M,L,G,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,L,G){let k=G.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let J=z[L.id];J===void 0&&(J={},z[L.id]=J);let W=J[k];return W===void 0&&(W=u(l()),J[k]=W),W}function u(M){let L=[],G=[],k=[];for(let z=0;z<e;z++)L[z]=0,G[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,L,G,k){let z=r.attributes,J=L.attributes,W=0,et=G.getAttributes();for(let X in et)if(et[X].location>=0){let _t=z[X],At=J[X];if(At===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),_t===void 0||_t.attribute!==At||At&&_t.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function _(M,L,G,k){let z={},J=L.attributes,W=0,et=G.getAttributes();for(let X in et)if(et[X].location>=0){let _t=J[X];_t===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let At={};At.attribute=_t,_t&&_t.data&&(At.data=_t.data),z[X]=At,W++}r.attributes=z,r.attributesNum=W,r.index=k}function g(){let M=r.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function m(M){d(M,0)}function d(M,L){let G=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;G[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),z[M]!==L&&(n.vertexAttribDivisor(M,L),z[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let G=0,k=L.length;G<k;G++)L[G]!==M[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function y(M,L,G,k,z,J,W){W===!0?n.vertexAttribIPointer(M,L,G,z,J):n.vertexAttribPointer(M,L,G,k,z,J)}function x(M,L,G,k){g();let z=k.attributes,J=G.getAttributes(),W=L.defaultAttributeValues;for(let et in J){let X=J[et];if(X.location>=0){let ht=z[et];if(ht===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let _t=ht.normalized,At=ht.itemSize,ne=t.get(ht);if(ne===void 0)continue;let Xt=ne.buffer,K=ne.type,mt=ne.bytesPerElement,Lt=K===n.INT||K===n.UNSIGNED_INT||ht.gpuType===Ih;if(ht.isInterleavedBufferAttribute){let gt=ht.data,qt=gt.stride,te=ht.offset;if(gt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<X.locationSize;Yt++)d(X.location+Yt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)m(X.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Yt=0;Yt<X.locationSize;Yt++)y(X.location+Yt,At/X.locationSize,K,_t,qt*mt,(te+At/X.locationSize*Yt)*mt,Lt)}else{if(ht.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)d(X.location+gt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let gt=0;gt<X.locationSize;gt++)y(X.location+gt,At/X.locationSize,K,_t,At*mt,At/X.locationSize*gt*mt,Lt)}}else if(W!==void 0){let _t=W[et];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(X.location,_t);break;case 3:n.vertexAttrib3fv(X.location,_t);break;case 4:n.vertexAttrib4fv(X.location,_t);break;default:n.vertexAttrib1fv(X.location,_t)}}}}v()}function C(){I();for(let M in i){let L=i[M];for(let G in L){let k=L[G];for(let z in k)h(k[z].object),delete k[z];delete L[G]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let G in L){let k=L[G];for(let z in k)h(k[z].object),delete k[z];delete L[G]}delete i[M.id]}function A(M){for(let L in i){let G=i[L];if(G[M.id]===void 0)continue;let k=G[M.id];for(let z in k)h(k[z].object),delete k[z];delete G[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function U1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g]*u[g];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==mi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:E}}function O1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ti,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,x=d.clippingState||null;l.value=x,x=h(_,u,y,p);for(let C=0;C!==y;++C)x[C]=e[C];d.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,_){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let d=p+g*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==g;++y,x+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function F1(n){let t=new WeakMap;function e(o,a){return a===pc?o.mapping=Cr:a===mc&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pc||a===mc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ia=class extends Ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mr=4,Zf=[.125,.215,.35,.446,.526,.582],Fs=20,$l=new Ia,Yf=new Kt,Zl=null,Yl=0,Jl=0,Kl=!1,Ns=(1+Math.sqrt(5))/2,mr=1/Ns,Jf=[new D(-Ns,mr,0),new D(Ns,mr,0),new D(-mr,0,Ns),new D(mr,0,Ns),new D(0,Ns,-mr),new D(0,Ns,mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Zl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,Yl,Jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),Yl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Ao,format:mi,colorSpace:kr,depthBuffer:!1},s=Kf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(r)),this._blurMaterial=H1(r,t,e)}return s}_compileMaterial(t){let e=new at(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,i,s){let a=new Un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Yf),h.toneMapping=_s,h.autoClear=!1;let p=new un({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),_=new at(new De,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Yf),g=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):v===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let y=this._cubeSize;ra(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Cr||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ra(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,$l)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new at(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fs-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let d=[],v=0;for(let A=0;A<Fs;++A){let I=A/g,S=Math.exp(-I*I/2);d.push(S),A===0?v+=S:A<m&&(v+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=_,u.mipInt.value=y-i;let x=this._sizeLods[s],C=3*x*(s>y-Mr?s-y+Mr:0),E=4*(this._cubeSize-x);ra(e,C,E,3*x,2*x),l.setRenderTarget(e),l.render(f,$l)}};function B1(n){let t=[],e=[],i=[],s=n,r=n-Mr+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Mr?l=Zf[o-n+Mr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,g=3,m=2,d=1,v=new Float32Array(g*_*p),y=new Float32Array(m*_*p),x=new Float32Array(d*_*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,I=E>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(S,g*_*E),y.set(u,m*_*E);let M=[E,E,E,E,E,E];x.set(M,d*_*E)}let C=new Ye;C.setAttribute("position",new rn(v,g)),C.setAttribute("uv",new rn(y,m)),C.setAttribute("faceIndex",new rn(x,d)),t.push(C),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Kf(n,t,e){let i=new Zi(n,t,e);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ra(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function H1(n,t,e){let i=new Float32Array(Fs),s=new D(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function jf(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Qf(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function k1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pc||l===mc,h=l===Cr||l===Rr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Dr(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Dr(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function z1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function V1(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);for(let _ in u.morphAttributes){let g=u.morphAttributes[_];for(let m=0,d=g.length;m<d;m++)t.remove(g[m])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let _ in u)t.update(u[_],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let _ in p){let g=p[_];for(let m=0,d=g.length;m<d;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,_=f.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let y=0,x=v.length;y<x;y+=3){let C=v[y+0],E=v[y+1],A=v[y+2];u.push(C,E,E,A,A,C)}}else if(_!==void 0){let v=_.array;g=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let C=y+0,E=y+1,A=y+2;u.push(C,E,E,A,A,C)}}else return;let m=new(q0(u)?Ca:Aa)(u,1);m.version=g;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function G1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function c(u,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,u*o,_),e.update(p,i,_))}function h(u,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];e.update(m,i,1)}function f(u,p,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,g,0,_);let d=0;for(let v=0;v<_;v++)d+=p[v]*g[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function W1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function X1(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*C*4*f),A=new wa(E,x,C,f);A.type=wi,A.needsUpdate=!0;let I=y*4;for(let M=0;M<f;M++){let L=m[M],G=d[M],k=v[M],z=x*C*4*M;for(let J=0;J<L.count;J++){let W=J*I;p===!0&&(s.fromBufferAttribute(L,J),E[z+W+0]=s.x,E[z+W+1]=s.y,E[z+W+2]=s.z,E[z+W+3]=0),_===!0&&(s.fromBufferAttribute(G,J),E[z+W+4]=s.x,E[z+W+5]=s.y,E[z+W+6]=s.z,E[z+W+7]=0),g===!0&&(s.fromBufferAttribute(k,J),E[z+W+8]=s.x,E[z+W+9]=s.y,E[z+W+10]=s.z,E[z+W+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new it(x,C)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function q1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var La=class extends Wn{constructor(t,e,i,s,r,o,a,l,c,h=Er){if(h!==Er&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Er&&(i=ks),i===void 0&&h===Ir&&(i=Pr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},J0=new Wn,t0=new La(1,1),K0=new wa,j0=new $c,Q0=new Pa,e0=[],n0=[],i0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tl(n,t){let e=n0[t];e===void 0&&(e=new Int32Array(t),n0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(_n(e,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),gn(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(_n(e,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),gn(e,i)}}function Q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(_n(e,i))return;i0.set(i),n.uniformMatrix4fv(this.addr,!1,i0),gn(e,i)}}function t2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function e2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function n2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function i2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function s2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function r2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function o2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function a2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function l2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(t0.compareFunction=X0,r=t0):r=J0,e.setTexture2D(t||r,s)}function c2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||j0,s)}function h2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Q0,s)}function f2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||K0,s)}function u2(n){switch(n){case 5126:return $1;case 35664:return Z1;case 35665:return Y1;case 35666:return J1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return t2;case 35667:case 35671:return e2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return f2}}function d2(n,t){n.uniform1fv(this.addr,t)}function p2(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function m2(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function _2(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function g2(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function x2(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y2(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v2(n,t){n.uniform1iv(this.addr,t)}function M2(n,t){n.uniform2iv(this.addr,t)}function b2(n,t){n.uniform3iv(this.addr,t)}function S2(n,t){n.uniform4iv(this.addr,t)}function E2(n,t){n.uniform1uiv(this.addr,t)}function T2(n,t){n.uniform2uiv(this.addr,t)}function w2(n,t){n.uniform3uiv(this.addr,t)}function A2(n,t){n.uniform4uiv(this.addr,t)}function C2(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||J0,r[o])}function R2(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||j0,r[o])}function P2(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Q0,r[o])}function I2(n,t,e){let i=this.cache,s=t.length,r=tl(e,s);_n(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||K0,r[o])}function L2(n){switch(n){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return _2;case 35674:return g2;case 35675:return x2;case 35676:return y2;case 5124:case 35670:return v2;case 35667:case 35671:return M2;case 35668:case 35672:return b2;case 35669:case 35673:return S2;case 5125:return E2;case 36294:return T2;case 36295:return w2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return I2}}var Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u2(e.type)}},Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L2(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function o0(n,t){n.seq.push(t),n.map[t.id]=t}function D2(n,t,e){let i=n.name,s=i.length;for(jl.lastIndex=0;;){let r=jl.exec(i),o=jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){o0(e,c===void 0?new Jc(a,n,t):new Kc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new jc(a),o0(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);D2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function a0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var U2=37297,N2=0;function O2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var l0=new le;function F2(n){Se._getMatrix(l0,Se.workingColorSpace,n);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Qa:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function c0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O2(n.getShaderSource(t),o)}else return s}function B2(n,t){let e=F2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H2(n,t){let e;switch(t){case Ju:e="Linear";break;case Ku:e="Reinhard";break;case ju:e="Cineon";break;case Qu:e="ACESFilmic";break;case ed:e="AgX";break;case Ph:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oa=new D;function k2(){Se.getLuminanceCoefficients(oa);let n=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function V2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function lo(n){return n!==""}function h0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function f0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(n){return n.replace(W2,q2)}var X2=new Map;function q2(n,t){let e=fe[t];if(e===void 0){let i=X2.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace($2,Z2)}function Z2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Y2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ka?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function J2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Rr&&(t="ENVMAP_MODE_REFRACTION"),t}function j2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case D0:t="ENVMAP_BLENDING_MULTIPLY";break;case Zu:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function Q2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function t_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Y2(e),c=J2(e),h=K2(e),f=j2(e),u=Q2(e),p=z2(e),_=V2(r),g=s.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(lo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(lo).join(`
`),d.length>0&&(d+=`
`)):(m=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),d=[d0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?fe.tonemapping_pars_fragment:"",e.toneMapping!==_s?H2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,B2("linearToOutputTexel",e.outputColorSpace),k2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=Qc(o),o=h0(o,e),o=f0(o,e),a=Qc(a),a=h0(a,e),a=f0(a,e),o=u0(o),a=u0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,x=v+d+a,C=a0(s,s.VERTEX_SHADER,y),E=a0(s,s.FRAGMENT_SHADER,x);s.attachShader(g,C),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(L){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(E).trim(),J=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,E);else{let et=c0(s,C,"vertex"),X=c0(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+et+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||z==="")&&(W=!1);W&&(L.diagnostics={runnable:J,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:d}})}s.deleteShader(C),s.deleteShader(E),I=new wr(s,g),S=G2(s,g)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,U2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=E,this}var e_=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eh(t),e.set(t,i)),i}},eh=class{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}};function n_(n,t,e,i,s,r,o){let a=new xo,l=new th,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,L,G,k){let z=G.fog,J=k.geometry,W=S.isMeshStandardMaterial?G.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),X=et&&et.mapping===ja?et.image.height:null,ht=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=_t!==void 0?_t.length:0,ne=0;J.morphAttributes.position!==void 0&&(ne=1),J.morphAttributes.normal!==void 0&&(ne=2),J.morphAttributes.color!==void 0&&(ne=3);let Xt,K,mt,Lt;if(ht){let ye=Ei[ht];Xt=ye.vertexShader,K=ye.fragmentShader}else Xt=S.vertexShader,K=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),Lt=l.getFragmentShaderID(S);let gt=n.getRenderTarget(),qt=n.state.buffers.depth.getReversed(),te=k.isInstancedMesh===!0,Yt=k.isBatchedMesh===!0,_e=!!S.map,st=!!S.matcap,dt=!!et,U=!!S.aoMap,kt=!!S.lightMap,ct=!!S.bumpMap,Dt=!!S.normalMap,xt=!!S.displacementMap,Jt=!!S.emissiveMap,Ct=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,Q=S.dispersion>0,rt=S.iridescence>0,tt=S.sheen>0,Ft=S.transmission>0,yt=b&&!!S.anisotropyMap,Rt=V&&!!S.clearcoatMap,he=V&&!!S.clearcoatNormalMap,ut=V&&!!S.clearcoatRoughnessMap,Nt=rt&&!!S.iridescenceMap,Qt=rt&&!!S.iridescenceThicknessMap,jt=tt&&!!S.sheenColorMap,Pt=tt&&!!S.sheenRoughnessMap,pe=!!S.specularMap,Zt=!!S.specularColorMap,we=!!S.specularIntensityMap,F=Ft&&!!S.transmissionMap,bt=Ft&&!!S.thicknessMap,j=!!S.gradientMap,nt=!!S.alphaMap,Tt=S.alphaTest>0,vt=!!S.alphaHash,$t=!!S.extensions,Ne=_s;S.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let vn={shaderID:ht,shaderType:S.type,shaderName:S.name,vertexShader:Xt,fragmentShader:K,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Yt,batchingColor:Yt&&k._colorsTexture!==null,instancing:te,instancingColor:te&&k.instanceColor!==null,instancingMorph:te&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:kr,alphaToCoverage:!!S.alphaToCoverage,map:_e,matcap:st,envMap:dt,envMapMode:dt&&et.mapping,envMapCubeUVHeight:X,aoMap:U,lightMap:kt,bumpMap:ct,normalMap:Dt,displacementMap:u&&xt,emissiveMap:Jt,normalMapObjectSpace:Dt&&S.normalMapType===rd,normalMapTangentSpace:Dt&&S.normalMapType===W0,metalnessMap:Ct,roughnessMap:R,anisotropy:b,anisotropyMap:yt,clearcoat:V,clearcoatMap:Rt,clearcoatNormalMap:he,clearcoatRoughnessMap:ut,dispersion:Q,iridescence:rt,iridescenceMap:Nt,iridescenceThicknessMap:Qt,sheen:tt,sheenColorMap:jt,sheenRoughnessMap:Pt,specularMap:pe,specularColorMap:Zt,specularIntensityMap:we,transmission:Ft,transmissionMap:F,thicknessMap:bt,gradientMap:j,opaque:S.transparent===!1&&S.blending===Sr&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:Tt,alphaHash:vt,combine:S.combine,mapUv:_e&&g(S.map.channel),aoMapUv:U&&g(S.aoMap.channel),lightMapUv:kt&&g(S.lightMap.channel),bumpMapUv:ct&&g(S.bumpMap.channel),normalMapUv:Dt&&g(S.normalMap.channel),displacementMapUv:xt&&g(S.displacementMap.channel),emissiveMapUv:Jt&&g(S.emissiveMap.channel),metalnessMapUv:Ct&&g(S.metalnessMap.channel),roughnessMapUv:R&&g(S.roughnessMap.channel),anisotropyMapUv:yt&&g(S.anisotropyMap.channel),clearcoatMapUv:Rt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(S.sheenRoughnessMap.channel),specularMapUv:pe&&g(S.specularMap.channel),specularColorMapUv:Zt&&g(S.specularColorMap.channel),specularIntensityMapUv:we&&g(S.specularIntensityMap.channel),transmissionMapUv:F&&g(S.transmissionMap.channel),thicknessMapUv:bt&&g(S.thicknessMap.channel),alphaMapUv:nt&&g(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Dt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!J.attributes.uv&&(_e||nt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:qt,skinning:k.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:_e&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Fe,decodeVideoTextureEmissive:Jt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return vn.vertexUv1s=c.has(1),vn.vertexUv2s=c.has(2),vn.vertexUv3s=c.has(3),c.clear(),vn}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=_[S.type],L;if(M){let G=Ei[M];L=qd.clone(G.uniforms)}else L=S.uniforms;return L}function C(S,M){let L;for(let G=0,k=h.length;G<k;G++){let z=h[G];if(z.cacheKey===M){L=z,++L.usedTimes;break}}return L===void 0&&(L=new t_(n,M,S,r),h.push(L)),L}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function i_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function s_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function p0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function m0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,_,g,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=g,d.group=m),t++,d}function a(f,u,p,_,g,m){let d=o(f,u,p,_,g,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,_,g,m){let d=o(f,u,p,_,g,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||s_),i.length>1&&i.sort(u||p0),s.length>1&&s.sort(u||p0)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function r_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new m0,n.set(i,[o])):s>=r.length?(o=new m0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function o_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function a_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var l_=0;function c_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function h_(n){let t=new o_,e=a_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Me,o=new Me;function a(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,_=0,g=0,m=0,d=0,v=0,y=0,x=0,C=0,E=0,A=0;c.sort(c_);for(let S=0,M=c.length;S<M;S++){let L=c[S],G=L.color,k=L.intensity,z=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*k,f+=G.g*k,u+=G.b*k;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],k);A++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=L.shadow.matrix,v++}i.directional[p]=W,p++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(G).multiplyScalar(k),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[g]=W;let et=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,et.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[g]=et.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=J,x++}g++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(G).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let et=L.shadow,X=e.get(L);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,X.shadowCameraNear=et.camera.near,X.shadowCameraFar=et.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=J,i.pointShadowMatrix[_]=L.shadow.matrix,y++}i.point[_]=W,_++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[d]=W,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==C||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=p,I.pointLength=_,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=C,I.numLightProbes=A,i.version=l_++)}function l(c,h){let f=0,u=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=i.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function _0(n){let t=new h_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function f_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _0(n),t.set(s,[a])):r>=o.length?(a=new _0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nh=class extends Ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends Ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function p_(n,t,e){let i=new yo,s=new it,r=new it,o=new Be,a=new nh({depthPacking:sd}),l=new ih,c={},h=e.maxTextureSize,f={[xs]:fn,[fn]:xs,[We]:We},u=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ye;_.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new at(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let d=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ms),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=d!==Gi&&this.type===Gi,z=d===Gi&&this.type!==Gi;for(let J=0,W=E.length;J<W;J++){let et=E[J],X=et.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ht=X.getFrameExtents();if(s.multiply(ht),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y)),X.map===null||k===!0||z===!0){let At=this.type!==Gi?{minFilter:ei,magFilter:ei}:{};X.map!==null&&X.map.dispose(),X.map=new Zi(s.x,s.y,At),X.map.texture.name=et.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let _t=X.getViewportCount();for(let At=0;At<_t;At++){let ne=X.getViewport(At);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),G.viewport(o),X.updateMatrices(et,At),i=X.getFrustum(),x(A,I,X.camera,et,this.type)}X.isPointLightShadow!==!0&&this.type===Gi&&v(X,I),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,L)};function v(E,A){let I=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,u,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,p,g,null)}function y(E,A,I,S){let M=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=M.uuid,k=A.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let J=z[k];J===void 0&&(J=M.clone(),z[k]=J,A.addEventListener("dispose",C)),M=J}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Gi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=I}return M}function x(E,A,I,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Gi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let k=t.update(E),z=E.material;if(Array.isArray(z)){let J=k.groups;for(let W=0,et=J.length;W<et;W++){let X=J[W],ht=z[X.materialIndex];if(ht&&ht.visible){let _t=y(E,ht,S,M);E.onBeforeShadow(n,E,A,I,k,_t,X),n.renderBufferDirect(I,null,k,_t,E,X),E.onAfterShadow(n,E,A,I,k,_t,X)}}}else if(z.visible){let J=y(E,z,S,M);E.onBeforeShadow(n,E,A,I,k,J,null),n.renderBufferDirect(I,null,k,J,E,null),E.onAfterShadow(n,E,A,I,k,J,null)}}let G=E.children;for(let k=0,z=G.length;k<z;k++)x(G[k],A,I,S,M)}function C(E){E.target.removeEventListener("dispose",C);for(let I in c){let S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var m_={[ac]:lc,[cc]:uc,[hc]:dc,[Ar]:fc,[lc]:ac,[uc]:cc,[dc]:hc,[fc]:Ar};function __(n,t){function e(){let F=!1,bt=new Be,j=null,nt=new Be(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!F&&(n.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,vt,$t,Ne,vn){vn===!0&&(Tt*=Ne,vt*=Ne,$t*=Ne),bt.set(Tt,vt,$t,Ne),nt.equals(bt)===!1&&(n.clearColor(Tt,vt,$t,Ne),nt.copy(bt))},reset:function(){F=!1,j=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,bt=!1,j=null,nt=null,Tt=null;return{setReversed:function(vt){if(bt!==vt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Ne=Tt;Tt=null,this.setClear(Ne)}bt=vt},getReversed:function(){return bt},setTest:function(vt){vt?gt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(vt){j!==vt&&!F&&(n.depthMask(vt),j=vt)},setFunc:function(vt){if(bt&&(vt=m_[vt]),nt!==vt){switch(vt){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=vt}},setLocked:function(vt){F=vt},setClear:function(vt){Tt!==vt&&(bt&&(vt=1-vt),n.clearDepth(vt),Tt=vt)},reset:function(){F=!1,j=null,nt=null,Tt=null,bt=!1}}}function s(){let F=!1,bt=null,j=null,nt=null,Tt=null,vt=null,$t=null,Ne=null,vn=null;return{setTest:function(ye){F||(ye?gt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(ye){bt!==ye&&!F&&(n.stencilMask(ye),bt=ye)},setFunc:function(ye,Zn,Yn){(j!==ye||nt!==Zn||Tt!==Yn)&&(n.stencilFunc(ye,Zn,Yn),j=ye,nt=Zn,Tt=Yn)},setOp:function(ye,Zn,Yn){(vt!==ye||$t!==Zn||Ne!==Yn)&&(n.stencilOp(ye,Zn,Yn),vt=ye,$t=Zn,Ne=Yn)},setLocked:function(ye){F=ye},setClear:function(ye){vn!==ye&&(n.clearStencil(ye),vn=ye)},reset:function(){F=!1,bt=null,j=null,nt=null,Tt=null,vt=null,$t=null,Ne=null,vn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],_=null,g=!1,m=null,d=null,v=null,y=null,x=null,C=null,E=null,A=new Kt(0,0,0),I=0,S=!1,M=null,L=null,G=null,k=null,z=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=et>=2);let ht=null,_t={},At=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Xt=new Be().fromArray(At),K=new Be().fromArray(ne);function mt(F,bt,j,nt){let Tt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(F,vt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<j;$t++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(bt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return vt}let Lt={};Lt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),o.setFunc(Ar),ct(!1),Dt(yf),gt(n.CULL_FACE),U(ms);function gt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function qt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function te(F,bt){return f[F]!==bt?(n.bindFramebuffer(F,bt),f[F]=bt,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function Yt(F,bt){let j=p,nt=!1;if(F){j=u.get(bt),j===void 0&&(j=[],u.set(bt,j));let Tt=F.textures;if(j.length!==Tt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,$t=Tt.length;vt<$t;vt++)j[vt]=n.COLOR_ATTACHMENT0+vt;j.length=Tt.length,nt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,nt=!0);nt&&n.drawBuffers(j)}function _e(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let st={[Os]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Lu]:n.FUNC_REVERSE_SUBTRACT};st[Du]=n.MIN,st[Uu]=n.MAX;let dt={[Nu]:n.ZERO,[Ou]:n.ONE,[Fu]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[Gu]:n.SRC_ALPHA_SATURATE,[zu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Wu]:n.CONSTANT_COLOR,[Xu]:n.ONE_MINUS_CONSTANT_COLOR,[qu]:n.CONSTANT_ALPHA,[$u]:n.ONE_MINUS_CONSTANT_ALPHA};function U(F,bt,j,nt,Tt,vt,$t,Ne,vn,ye){if(F===ms){g===!0&&(qt(n.BLEND),g=!1);return}if(g===!1&&(gt(n.BLEND),g=!0),F!==Pu){if(F!==m||ye!==S){if((d!==Os||x!==Os)&&(n.blendEquation(n.FUNC_ADD),d=Os,x=Os),ye)switch(F){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,C=null,E=null,A.set(0,0,0),I=0,m=F,S=ye}return}Tt=Tt||bt,vt=vt||j,$t=$t||nt,(bt!==d||Tt!==x)&&(n.blendEquationSeparate(st[bt],st[Tt]),d=bt,x=Tt),(j!==v||nt!==y||vt!==C||$t!==E)&&(n.blendFuncSeparate(dt[j],dt[nt],dt[vt],dt[$t]),v=j,y=nt,C=vt,E=$t),(Ne.equals(A)===!1||vn!==I)&&(n.blendColor(Ne.r,Ne.g,Ne.b,vn),A.copy(Ne),I=vn),m=F,S=!1}function kt(F,bt){F.side===We?qt(n.CULL_FACE):gt(n.CULL_FACE);let j=F.side===fn;bt&&(j=!j),ct(j),F.blending===Sr&&F.transparent===!1?U(ms):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function Dt(F){F!==Au?(gt(n.CULL_FACE),F!==L&&(F===yf?n.cullFace(n.BACK):F===Cu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),L=F}function xt(F){F!==G&&(W&&n.lineWidth(F),G=F)}function Jt(F,bt,j){F?(gt(n.POLYGON_OFFSET_FILL),(k!==bt||z!==j)&&(n.polygonOffset(bt,j),k=bt,z=j)):qt(n.POLYGON_OFFSET_FILL)}function Ct(F){F?gt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+J-1),ht!==F&&(n.activeTexture(F),ht=F)}function b(F,bt,j){j===void 0&&(ht===null?j=n.TEXTURE0+J-1:j=ht);let nt=_t[j];nt===void 0&&(nt={type:void 0,texture:void 0},_t[j]=nt),(nt.type!==F||nt.texture!==bt)&&(ht!==j&&(n.activeTexture(j),ht=j),n.bindTexture(F,bt||Lt[F]),nt.type=F,nt.texture=bt)}function V(){let F=_t[ht];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function jt(F){Xt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Xt.copy(F))}function Pt(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function pe(F,bt){let j=c.get(bt);j===void 0&&(j=new WeakMap,c.set(bt,j));let nt=j.get(F);nt===void 0&&(nt=n.getUniformBlockIndex(bt,F.name),j.set(F,nt))}function Zt(F,bt){let nt=c.get(bt).get(F);l.get(bt)!==nt&&(n.uniformBlockBinding(bt,nt,F.__bindingPointIndex),l.set(bt,nt))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,_t={},f={},u=new WeakMap,p=[],_=null,g=!1,m=null,d=null,v=null,y=null,x=null,C=null,E=null,A=new Kt(0,0,0),I=0,S=!1,M=null,L=null,G=null,k=null,z=null,Xt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:qt,bindFramebuffer:te,drawBuffers:Yt,useProgram:_e,setBlending:U,setMaterial:kt,setFlipSided:ct,setCullFace:Dt,setLineWidth:xt,setPolygonOffset:Jt,setScissorTest:Ct,activeTexture:R,bindTexture:b,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Nt,texImage3D:Qt,updateUBOMapping:pe,uniformBlockBinding:Zt,texStorage2D:he,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:Ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Rt,scissor:jt,viewport:Pt,reset:we}}function g0(n,t,e,i){let s=g_(i);switch(e){case B0:return n*t;case k0:return n*t;case z0:return n*t*2;case Uh:return n*t/s.components*s.byteLength;case Nh:return n*t/s.components*s.byteLength;case V0:return n*t*2/s.components*s.byteLength;case Oh:return n*t*2/s.components*s.byteLength;case H0:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case Fh:return n*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case vc:return Math.max(n,16)*Math.max(t,8)/4;case gc:case yc:return Math.max(n,8)*Math.max(t,8)/2;case Mc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ma:case Bc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case G0:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(n){switch(n){case qi:case N0:return{byteLength:1,components:1};case _o:case O0:case Ao:return{byteLength:2,components:1};case Lh:case Dh:return{byteLength:2,components:4};case ks:case Ih:case wi:return{byteLength:4,components:1};case F0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function x_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return p?new OffscreenCanvas(R,b):Ea("canvas")}function g(R,b,V){let Q=1,rt=Ct(R);if((rt.width>V||rt.height>V)&&(Q=V/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(Q*rt.width),Ft=Math.floor(Q*rt.height);f===void 0&&(f=_(tt,Ft));let yt=b?_(tt,Ft):f;return yt.width=tt,yt.height=Ft,yt.getContext("2d").drawImage(R,0,0,tt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ft+")."),yt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,V,Q,rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=b;if(b===n.RED&&(V===n.FLOAT&&(tt=n.R32F),V===n.HALF_FLOAT&&(tt=n.R16F),V===n.UNSIGNED_BYTE&&(tt=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.R8UI),V===n.UNSIGNED_SHORT&&(tt=n.R16UI),V===n.UNSIGNED_INT&&(tt=n.R32UI),V===n.BYTE&&(tt=n.R8I),V===n.SHORT&&(tt=n.R16I),V===n.INT&&(tt=n.R32I)),b===n.RG&&(V===n.FLOAT&&(tt=n.RG32F),V===n.HALF_FLOAT&&(tt=n.RG16F),V===n.UNSIGNED_BYTE&&(tt=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RG8UI),V===n.UNSIGNED_SHORT&&(tt=n.RG16UI),V===n.UNSIGNED_INT&&(tt=n.RG32UI),V===n.BYTE&&(tt=n.RG8I),V===n.SHORT&&(tt=n.RG16I),V===n.INT&&(tt=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),V===n.UNSIGNED_INT&&(tt=n.RGB32UI),V===n.BYTE&&(tt=n.RGB8I),V===n.SHORT&&(tt=n.RGB16I),V===n.INT&&(tt=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),V===n.UNSIGNED_INT&&(tt=n.RGBA32UI),V===n.BYTE&&(tt=n.RGBA8I),V===n.SHORT&&(tt=n.RGBA16I),V===n.INT&&(tt=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),b===n.RGBA){let Ft=rt?Qa:Se.getTransfer(Q);V===n.FLOAT&&(tt=n.RGBA32F),V===n.HALF_FLOAT&&(tt=n.RGBA16F),V===n.UNSIGNED_BYTE&&(tt=Ft===Fe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,b){let V;return R?b===null||b===ks||b===Pr?V=n.DEPTH24_STENCIL8:b===wi?V=n.DEPTH32F_STENCIL8:b===_o&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ks||b===Pr?V=n.DEPTH_COMPONENT24:b===wi?V=n.DEPTH_COMPONENT32F:b===_o&&(V=n.DEPTH_COMPONENT16),V}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ei&&R.minFilter!==Ti?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&h.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),M(b)}function I(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,Q=u.get(V);if(Q){let rt=Q[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(R),Object.keys(Q).length===0&&u.delete(V)}i.remove(R)}function S(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let V=R.source,Q=u.get(V);delete Q[b.__cacheKey],o.memory.textures--}function M(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let rt=0;rt<b.__webglFramebuffer[Q].length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[Q][rt]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=R.textures;for(let Q=0,rt=V.length;Q<rt;Q++){let tt=i.get(V[Q]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(V[Q])}i.remove(R)}let L=0;function G(){L=0}function k(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function J(R,b){let V=i.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,R,b);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function W(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function et(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function X(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){mt(V,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let ht={[mo]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},_t={[ei]:n.NEAREST,[nd]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[Ti]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Hs]:n.LINEAR_MIPMAP_LINEAR},At={[od]:n.NEVER,[ud]:n.ALWAYS,[ad]:n.LESS,[X0]:n.LEQUAL,[ld]:n.EQUAL,[fd]:n.GEQUAL,[cd]:n.GREATER,[hd]:n.NOTEQUAL};function ne(R,b){if(b.type===wi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ti||b.magFilter===Tl||b.magFilter===ko||b.magFilter===Hs||b.minFilter===Ti||b.minFilter===Tl||b.minFilter===ko||b.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ht[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ht[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ht[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,_t[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ei||b.minFilter!==ko&&b.minFilter!==Hs||b.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let Q=b.source,rt=u.get(Q);rt===void 0&&(rt={},u.set(Q,rt));let tt=z(b);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[tt].usedTimes++;let Ft=rt[R.__cacheKey];Ft!==void 0&&(rt[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(b)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return V}function K(R,b,V){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);let rt=Xt(R,b),tt=b.source;e.bindTexture(Q,R.__webglTexture,n.TEXTURE0+V);let Ft=i.get(tt);if(tt.version!==Ft.__version||rt===!0){e.activeTexture(n.TEXTURE0+V);let yt=Se.getPrimaries(Se.workingColorSpace),Rt=b.colorSpace===ds?null:Se.getPrimaries(b.colorSpace),he=b.colorSpace===ds||yt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ut=g(b.image,!1,s.maxTextureSize);ut=Jt(b,ut);let Nt=r.convert(b.format,b.colorSpace),Qt=r.convert(b.type),jt=y(b.internalFormat,Nt,Qt,b.colorSpace,b.isVideoTexture);ne(Q,b);let Pt,pe=b.mipmaps,Zt=b.isVideoTexture!==!0,we=Ft.__version===void 0||rt===!0,F=tt.dataReady,bt=C(b,ut);if(b.isDepthTexture)jt=x(b.format===Ir,b.type),we&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,jt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,jt,ut.width,ut.height,0,Nt,Qt,null));else if(b.isDataTexture)if(pe.length>0){Zt&&we&&e.texStorage2D(n.TEXTURE_2D,bt,jt,pe[0].width,pe[0].height);for(let j=0,nt=pe.length;j<nt;j++)Pt=pe[j],Zt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Nt,Qt,Pt.data):e.texImage2D(n.TEXTURE_2D,j,jt,Pt.width,Pt.height,0,Nt,Qt,Pt.data);b.generateMipmaps=!1}else Zt?(we&&e.texStorage2D(n.TEXTURE_2D,bt,jt,ut.width,ut.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Nt,Qt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,jt,ut.width,ut.height,0,Nt,Qt,ut.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,jt,pe[0].width,pe[0].height,ut.depth);for(let j=0,nt=pe.length;j<nt;j++)if(Pt=pe[j],b.format!==mi)if(Nt!==null)if(Zt){if(F)if(b.layerUpdates.size>0){let Tt=g0(Pt.width,Pt.height,b.format,b.type);for(let vt of b.layerUpdates){let $t=Pt.data.subarray(vt*Tt/Pt.data.BYTES_PER_ELEMENT,(vt+1)*Tt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,vt,Pt.width,Pt.height,1,Nt,$t)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,ut.depth,Nt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,jt,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,ut.depth,Nt,Qt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,jt,Pt.width,Pt.height,ut.depth,0,Nt,Qt,Pt.data)}else{Zt&&we&&e.texStorage2D(n.TEXTURE_2D,bt,jt,pe[0].width,pe[0].height);for(let j=0,nt=pe.length;j<nt;j++)Pt=pe[j],b.format!==mi?Nt!==null?Zt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Nt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,jt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,Nt,Qt,Pt.data):e.texImage2D(n.TEXTURE_2D,j,jt,Pt.width,Pt.height,0,Nt,Qt,Pt.data)}else if(b.isDataArrayTexture)if(Zt){if(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,jt,ut.width,ut.height,ut.depth),F)if(b.layerUpdates.size>0){let j=g0(ut.width,ut.height,b.format,b.type);for(let nt of b.layerUpdates){let Tt=ut.data.subarray(nt*j/ut.data.BYTES_PER_ELEMENT,(nt+1)*j/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,Nt,Qt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Nt,Qt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,ut.width,ut.height,ut.depth,0,Nt,Qt,ut.data);else if(b.isData3DTexture)Zt?(we&&e.texStorage3D(n.TEXTURE_3D,bt,jt,ut.width,ut.height,ut.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Nt,Qt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,jt,ut.width,ut.height,ut.depth,0,Nt,Qt,ut.data);else if(b.isFramebufferTexture){if(we)if(Zt)e.texStorage2D(n.TEXTURE_2D,bt,jt,ut.width,ut.height);else{let j=ut.width,nt=ut.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,jt,j,nt,0,Nt,Qt,null),j>>=1,nt>>=1}}else if(pe.length>0){if(Zt&&we){let j=Ct(pe[0]);e.texStorage2D(n.TEXTURE_2D,bt,jt,j.width,j.height)}for(let j=0,nt=pe.length;j<nt;j++)Pt=pe[j],Zt?F&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Nt,Qt,Pt):e.texImage2D(n.TEXTURE_2D,j,jt,Nt,Qt,Pt);b.generateMipmaps=!1}else if(Zt){if(we){let j=Ct(ut);e.texStorage2D(n.TEXTURE_2D,bt,jt,j.width,j.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Qt,ut)}else e.texImage2D(n.TEXTURE_2D,0,jt,Nt,Qt,ut);m(b)&&d(Q),Ft.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function mt(R,b,V){if(b.image.length!==6)return;let Q=Xt(R,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let tt=i.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(n.TEXTURE0+V);let Ft=Se.getPrimaries(Se.workingColorSpace),yt=b.colorSpace===ds?null:Se.getPrimaries(b.colorSpace),Rt=b.colorSpace===ds||Ft===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let he=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,Nt=[];for(let nt=0;nt<6;nt++)!he&&!ut?Nt[nt]=g(b.image[nt],!0,s.maxCubemapSize):Nt[nt]=ut?b.image[nt].image:b.image[nt],Nt[nt]=Jt(b,Nt[nt]);let Qt=Nt[0],jt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),pe=y(b.internalFormat,jt,Pt,b.colorSpace),Zt=b.isVideoTexture!==!0,we=tt.__version===void 0||Q===!0,F=rt.dataReady,bt=C(b,Qt);ne(n.TEXTURE_CUBE_MAP,b);let j;if(he){Zt&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,pe,Qt.width,Qt.height);for(let nt=0;nt<6;nt++){j=Nt[nt].mipmaps;for(let Tt=0;Tt<j.length;Tt++){let vt=j[Tt];b.format!==mi?jt!==null?Zt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,vt.width,vt.height,jt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,pe,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,vt.width,vt.height,jt,Pt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,pe,vt.width,vt.height,0,jt,Pt,vt.data)}}}else{if(j=b.mipmaps,Zt&&we){j.length>0&&bt++;let nt=Ct(Nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,pe,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt[nt].width,Nt[nt].height,jt,Pt,Nt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pe,Nt[nt].width,Nt[nt].height,0,jt,Pt,Nt[nt].data);for(let Tt=0;Tt<j.length;Tt++){let $t=j[Tt].image[nt].image;Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,$t.width,$t.height,jt,Pt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,pe,$t.width,$t.height,0,jt,Pt,$t.data)}}else{Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,jt,Pt,Nt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,pe,jt,Pt,Nt[nt]);for(let Tt=0;Tt<j.length;Tt++){let vt=j[Tt];Zt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,jt,Pt,vt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,pe,jt,Pt,vt.image[nt])}}}m(b)&&d(n.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Lt(R,b,V,Q,rt,tt){let Ft=r.convert(V.format,V.colorSpace),yt=r.convert(V.type),Rt=y(V.internalFormat,Ft,yt,V.colorSpace),he=i.get(b),ut=i.get(V);if(ut.__renderTarget=b,!he.__hasExternalTextures){let Nt=Math.max(1,b.width>>tt),Qt=Math.max(1,b.height>>tt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Rt,Nt,Qt,b.depth,0,Ft,yt,null):e.texImage2D(rt,tt,Rt,Nt,Qt,0,Ft,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,rt,ut.__webglTexture,0,ct(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,rt,ut.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let Q=b.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=x(b.stencilBuffer,rt),Ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=ct(b);Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,tt,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,tt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,tt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,R)}else{let Q=b.textures;for(let rt=0;rt<Q.length;rt++){let tt=Q[rt],Ft=r.convert(tt.format,tt.colorSpace),yt=r.convert(tt.type),Rt=y(tt.internalFormat,Ft,yt,tt.colorSpace),he=ct(b);V&&Dt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Rt,b.width,b.height):Dt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Rt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);let rt=Q.__webglTexture,tt=ct(b);if(b.depthTexture.format===Er)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Ir)Dt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function te(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=Q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");qt(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),gt(b.__webglDepthbuffer[Q],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(R,b,V){let Q=i.get(R);b!==void 0&&Lt(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&te(R)}function _e(R){let b=R.texture,V=i.get(R),Q=i.get(b);R.addEventListener("dispose",A);let rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Ft=rt.length>1;if(Ft||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,o.memory.textures++),tt){V.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[yt]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)V.__webglFramebuffer[yt][Rt]=n.createFramebuffer()}else V.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)V.__webglFramebuffer[yt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let yt=0,Rt=rt.length;yt<Rt;yt++){let he=i.get(rt[yt]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Dt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let yt=0;yt<rt.length;yt++){let Rt=rt[yt];V.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[yt]);let he=r.convert(Rt.format,Rt.colorSpace),ut=r.convert(Rt.type),Nt=y(Rt.internalFormat,he,ut,Rt.colorSpace,R.isXRRenderTarget===!0),Qt=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,V.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)Lt(V.__webglFramebuffer[yt][Rt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Rt);else Lt(V.__webglFramebuffer[yt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let yt=0,Rt=rt.length;yt<Rt;yt++){let he=rt[yt],ut=i.get(he);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),ne(n.TEXTURE_2D,he),Lt(V.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,0),m(he)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,Q.__webglTexture),ne(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)Lt(V.__webglFramebuffer[Rt],R,b,n.COLOR_ATTACHMENT0,yt,Rt);else Lt(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,yt,0);m(b)&&d(yt),e.unbindTexture()}R.depthBuffer&&te(R)}function st(R){let b=R.textures;for(let V=0,Q=b.length;V<Q;V++){let rt=b[V];if(m(rt)){let tt=v(R),Ft=i.get(rt).__webglTexture;e.bindTexture(tt,Ft),d(tt),e.unbindTexture()}}}let dt=[],U=[];function kt(R){if(R.samples>0){if(Dt(R)===!1){let b=R.textures,V=R.width,Q=R.height,rt=n.COLOR_BUFFER_BIT,tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(R),yt=b.length>1;if(yt)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Rt]);let he=i.get(b[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,V,Q,0,0,V,Q,rt,n.NEAREST),l===!0&&(dt.length=0,U.length=0,dt.push(n.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(dt.push(tt),U.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[Rt]);let he=i.get(b[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,he,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function Dt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Jt(R,b){let V=R.colorSpace,Q=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==kr&&V!==ds&&(Se.getTransfer(V)===Fe?(Q!==mi||rt!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=X,this.rebindTextures=Yt,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Dt}function y_(n,t){function e(i,s=ds){let r,o=Se.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===Lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===F0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===N0)return n.BYTE;if(i===O0)return n.SHORT;if(i===_o)return n.UNSIGNED_SHORT;if(i===Ih)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Ao)return n.HALF_FLOAT;if(i===B0)return n.ALPHA;if(i===H0)return n.RGB;if(i===mi)return n.RGBA;if(i===k0)return n.LUMINANCE;if(i===z0)return n.LUMINANCE_ALPHA;if(i===Er)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Nh)return n.RED_INTEGER;if(i===V0)return n.RG;if(i===Oh)return n.RG_INTEGER;if(i===Fh)return n.RGBA_INTEGER;if(i===ga||i===xa||i===ya||i===va)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===xc||i===yc||i===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===bc)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===Tc||i===wc||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Oc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Bc||i===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ma)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===G0||i===kc||i===zc||i===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sh=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ri({vertexShader:M_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,g=new rh,m=e.getContextAttributes(),d=null,v=null,y=[],x=[],C=new it,E=null,A=new Un;A.viewport=new Be;let I=new Un;I.viewport=new Be;let S=[A,I],M=new sh,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=y[K];return mt===void 0&&(mt=new fo,y[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=y[K];return mt===void 0&&(mt=new fo,y[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=y[K];return mt===void 0&&(mt=new fo,y[K]=mt),mt.getHandSpace()};function k(K){let mt=x.indexOf(K.inputSource);if(mt===-1)return;let Lt=y[mt];Lt!==void 0&&(Lt.update(K.inputSource,K.frame,c||o),Lt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let K=0;K<y.length;K++){let mt=x[K];mt!==null&&(x[K]=null,y[K].disconnect(mt))}L=null,G=null,g.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,v=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Zi(p.framebufferWidth,p.framebufferHeight,{format:mi,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Lt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?Ir:Er,Lt=m.stencil?Pr:ks);let qt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Zi(u.textureWidth,u.textureHeight,{format:mi,type:qi,depthTexture:new La(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let mt=0;mt<K.removed.length;mt++){let Lt=K.removed[mt],gt=x.indexOf(Lt);gt>=0&&(x[gt]=null,y[gt].disconnect(Lt))}for(let mt=0;mt<K.added.length;mt++){let Lt=K.added[mt],gt=x.indexOf(Lt);if(gt===-1){for(let te=0;te<y.length;te++)if(te>=x.length){x.push(Lt),gt=te;break}else if(x[te]===null){x[te]=Lt,gt=te;break}if(gt===-1)break}let qt=y[gt];qt&&qt.connect(Lt)}}let W=new D,et=new D;function X(K,mt,Lt){W.setFromMatrixPosition(mt.matrixWorld),et.setFromMatrixPosition(Lt.matrixWorld);let gt=W.distanceTo(et),qt=mt.projectionMatrix.elements,te=Lt.projectionMatrix.elements,Yt=qt[14]/(qt[10]-1),_e=qt[14]/(qt[10]+1),st=(qt[9]+1)/qt[5],dt=(qt[9]-1)/qt[5],U=(qt[8]-1)/qt[0],kt=(te[8]+1)/te[0],ct=Yt*U,Dt=Yt*kt,xt=gt/(-U+kt),Jt=xt*-U;if(mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Jt),K.translateZ(xt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),qt[10]===-1)K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Ct=Yt+xt,R=_e+xt,b=ct-Jt,V=Dt+(gt-Jt),Q=st*_e/R*Ct,rt=dt*_e/R*Ct;K.projectionMatrix.makePerspective(b,V,Q,rt,Ct,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ht(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,Lt=K.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),M.near=I.near=A.near=mt,M.far=I.far=A.far=Lt,(L!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,G=M.far),A.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let gt=K.parent,qt=M.cameras;ht(M,gt);for(let te=0;te<qt.length;te++)ht(qt[te],gt);qt.length===2?X(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),_t(K,M,gt)};function _t(K,mt,Lt){Lt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Lt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=go*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let At=null;function ne(K,mt){if(h=mt.getViewerPose(c||o),_=mt,h!==null){let Lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let gt=!1;Lt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let te=0;te<Lt.length;te++){let Yt=Lt[te],_e=null;if(p!==null)_e=p.getViewport(Yt);else{let dt=f.getViewSubImage(u,Yt);_e=dt.viewport,te===0&&(t.setRenderTargetTextures(v,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(v))}let st=S[te];st===void 0&&(st=new Un,st.layers.enable(te),st.viewport=new Be,S[te]=st),st.matrix.fromArray(Yt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Yt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(_e.x,_e.y,_e.width,_e.height),te===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(st)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")){let te=f.getDepthInformation(Lt[0]);te&&te.isValid&&te.texture&&g.init(t,te,s.renderState)}}for(let Lt=0;Lt<y.length;Lt++){let gt=x[Lt],qt=y[Lt];gt!==null&&qt!==void 0&&qt.update(gt,mt,c||o)}At&&At(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),_=null}let Xt=new Y0;Xt.setAnimationLoop(ne),this.setAnimationLoop=function(K){At=K},this.dispose=function(){}}},Us=new Ci,S_=new Me;function E_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Z0(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Us.copy(x),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Us)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;i.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(_(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));let C=y.program;i.updateUBOMapping(v,C);let E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){let y=f();v.__bindingPointIndex=y;let x=n.createBuffer(),C=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],x=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=I.length;S<M;S++){let L=I[S];if(p(L,E,S,C)===!0){let G=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],z=0;for(let J=0;J<k.length;J++){let W=k[J],et=g(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,G+z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,x,C){let E=v.value,A=y+"_"+x;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let I=C[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function _(v){let y=v.uniforms,x=0,C=16;for(let A=0,I=y.length;A<I;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,L=S.length;M<L;M++){let G=S[M],k=Array.isArray(G.value)?G.value:[G.value];for(let z=0,J=k.length;z<J;z++){let W=k[z],et=g(W),X=x%C,ht=X%et.boundary,_t=X+ht;x+=ht,_t!==0&&C-_t<et.storage&&(x+=C-_t),G.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=et.storage}}}let E=x%C;return E>0&&(x+=C-E),v.__size=x,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Da=class{constructor(t={}){let{canvas:e=Rd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=_s,this.toneMappingExposure=1;let x=this,C=!1,E=0,A=0,I=null,S=-1,M=null,L=new Be,G=new Be,k=null,z=new Kt(0),J=0,W=e.width,et=e.height,X=1,ht=null,_t=null,At=new Be(0,0,W,et),ne=new Be(0,0,W,et),Xt=!1,K=new yo,mt=!1,Lt=!1,gt=new Me,qt=new Me,te=new D,Yt=new Be,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function dt(){return I===null?X:1}let U=i;function kt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){let H="webgl2";if(U=kt(H,T),U===null)throw kt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ct,Dt,xt,Jt,Ct,R,b,V,Q,rt,tt,Ft,yt,Rt,he,ut,Nt,Qt,jt,Pt,pe,Zt,we,F;function bt(){ct=new z1(U),ct.init(),Zt=new y_(U,ct),Dt=new N1(U,ct,t,Zt),xt=new __(U,ct),Dt.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),Jt=new W1(U),Ct=new i_,R=new x_(U,ct,xt,Ct,Dt,Zt,Jt),b=new F1(x),V=new k1(x),Q=new Kd(U),we=new D1(U,Q),rt=new V1(U,Q,Jt,we),tt=new q1(U,rt,Q,Jt),jt=new X1(U,Dt,R),ut=new O1(Ct),Ft=new n_(x,b,V,ct,Dt,we,ut),yt=new E_(x,Ct),Rt=new r_,he=new f_(ct),Qt=new L1(x,b,V,xt,tt,p,l),Nt=new p_(x,tt,Dt),F=new T_(U,Jt,Dt,xt),Pt=new U1(U,ct,Jt),pe=new G1(U,ct,Jt),Jt.programs=Ft.programs,x.capabilities=Dt,x.extensions=ct,x.properties=Ct,x.renderLists=Rt,x.shadowMap=Nt,x.state=xt,x.info=Jt}bt();let j=new oh(x,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(W,et,!1))},this.getSize=function(T){return T.set(W,et)},this.setSize=function(T,H,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,et=H,e.width=Math.floor(T*X),e.height=Math.floor(H*X),$===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(W*X,et*X).floor()},this.setDrawingBufferSize=function(T,H,$){W=T,et=H,X=$,e.width=Math.floor(T*$),e.height=Math.floor(H*$),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(At)},this.setViewport=function(T,H,$,Z){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,H,$,Z),xt.viewport(L.copy(At).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,H,$,Z){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,H,$,Z),xt.scissor(G.copy(ne).multiplyScalar(X).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){xt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(T=!0,H=!0,$=!0){let Z=0;if(T){let N=!1;if(I!==null){let pt=I.texture.format;N=pt===Fh||pt===Oh||pt===Nh}if(N){let pt=I.texture.type,St=pt===qi||pt===ks||pt===_o||pt===Pr||pt===Lh||pt===Dh,Bt=Qt.getClearColor(),Ot=Qt.getClearAlpha(),ee=Bt.r,se=Bt.g,Ht=Bt.b;St?(_[0]=ee,_[1]=se,_[2]=Ht,_[3]=Ot,U.clearBufferuiv(U.COLOR,0,_)):(g[0]=ee,g[1]=se,g[2]=Ht,g[3]=Ot,U.clearBufferiv(U.COLOR,0,g))}else Z|=U.COLOR_BUFFER_BIT}H&&(Z|=U.DEPTH_BUFFER_BIT),$&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Rt.dispose(),he.dispose(),Ct.dispose(),b.dispose(),V.dispose(),tt.dispose(),we.dispose(),F.dispose(),Ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",Io),j.removeEventListener("sessionend",Lo),ii.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Jt.autoReset,H=Nt.enabled,$=Nt.autoUpdate,Z=Nt.needsUpdate,N=Nt.type;bt(),Jt.autoReset=T,Nt.enabled=H,Nt.autoUpdate=$,Nt.needsUpdate=Z,Nt.type=N}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let H=T.target;H.removeEventListener("dispose",$t),Ne(H)}function Ne(T){vn(T),Ct.remove(T)}function vn(T){let H=Ct.get(T).programs;H!==void 0&&(H.forEach(function($){Ft.releaseProgram($)}),T.isShaderMaterial&&Ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,$,Z,N,pt){H===null&&(H=_e);let St=N.isMesh&&N.matrixWorld.determinant()<0,Bt=Ml(T,H,$,Z,N);xt.setMaterial(Z,St);let Ot=$.index,ee=1;if(Z.wireframe===!0){if(Ot=rt.getWireframeAttribute($),Ot===void 0)return;ee=2}let se=$.drawRange,Ht=$.attributes.position,de=se.start*ee,Re=(se.start+se.count)*ee;pt!==null&&(de=Math.max(de,pt.start*ee),Re=Math.min(Re,(pt.start+pt.count)*ee)),Ot!==null?(de=Math.max(de,0),Re=Math.min(Re,Ot.count)):Ht!=null&&(de=Math.max(de,0),Re=Math.min(Re,Ht.count));let Ie=Re-de;if(Ie<0||Ie===1/0)return;we.setup(N,Z,Bt,$,Ot);let Rn,be=Pt;if(Ot!==null&&(Rn=Q.get(Ot),be=pe,be.setIndex(Rn)),N.isMesh)Z.wireframe===!0?(xt.setLineWidth(Z.wireframeLinewidth*dt()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(N.isLine){let Vt=Z.linewidth;Vt===void 0&&(Vt=1),xt.setLineWidth(Vt*dt()),N.isLineSegments?be.setMode(U.LINES):N.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else N.isPoints?be.setMode(U.POINTS):N.isSprite&&be.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)be.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))be.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Vt=N._multiDrawStarts,si=N._multiDrawCounts,oe=N._multiDrawCount,Pn=Ot?Q.get(Ot).bytesPerElement:1,zn=Ct.get(Z).currentProgram.getUniforms();for(let In=0;In<oe;In++)zn.setValue(U,"_gl_DrawID",In),be.render(Vt[In]/Pn,si[In])}else if(N.isInstancedMesh)be.renderInstances(de,Ie,N.count);else if($.isInstancedBufferGeometry){let Vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,si=Math.min($.instanceCount,Vt);be.renderInstances(de,Ie,si)}else be.render(de,Ie)};function ye(T,H,$){T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=fn,T.needsUpdate=!0,tr(T,H,$),T.side=xs,T.needsUpdate=!0,tr(T,H,$),T.side=We):tr(T,H,$)}this.compile=function(T,H,$=null){$===null&&($=T),d=he.get($),d.init(H),y.push(d),$.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),T!==$&&T.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let Z=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let pt=N.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let Bt=pt[St];ye(Bt,$,N),Z.add(Bt)}else ye(pt,$,N),Z.add(pt)}),y.pop(),d=null,Z},this.compileAsync=function(T,H,$=null){let Z=this.compile(T,H,$);return new Promise(N=>{function pt(){if(Z.forEach(function(St){Ct.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size===0){N(T);return}setTimeout(pt,10)}ct.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Zn=null;function Yn(T){Zn&&Zn(T)}function Io(){ii.stop()}function Lo(){ii.start()}let ii=new Y0;ii.setAnimationLoop(Yn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(T){Zn=T,j.setAnimationLoop(T),T===null?ii.stop():ii.start()},j.addEventListener("sessionstart",Io),j.addEventListener("sessionend",Lo),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,H,I),d=he.get(T,y.length),d.init(H),y.push(d),qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),K.setFromProjectionMatrix(qt),Lt=this.localClippingEnabled,mt=ut.init(this.clippingPlanes,Lt),m=Rt.get(T,v.length),m.init(),v.push(m),j.enabled===!0&&j.isPresenting===!0){let pt=x.xr.getDepthSensingMesh();pt!==null&&Qs(pt,H,-1/0,x.sortObjects)}Qs(T,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ht,_t),st=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,st&&Qt.addToRenderList(m,T),this.info.render.frame++,mt===!0&&ut.beginShadows();let $=d.state.shadowsArray;Nt.render($,T,H),mt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,N=m.transmissive;if(d.setupLights(),H.isArrayCamera){let pt=H.cameras;if(N.length>0)for(let St=0,Bt=pt.length;St<Bt;St++){let Ot=pt[St];Uo(Z,N,T,Ot)}st&&Qt.render(T);for(let St=0,Bt=pt.length;St<Bt;St++){let Ot=pt[St];Do(m,T,Ot,Ot.viewport)}}else N.length>0&&Uo(Z,N,T,H),st&&Qt.render(T),Do(m,T,H);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,H),we.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],mt===!0&&ut.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Qs(T,H,$,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){Z&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);let St=tt.update(T),Bt=T.material;Bt.visible&&m.push(T,St,Bt,$,Yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let St=tt.update(T),Bt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Yt.copy(St.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(qt)),Array.isArray(Bt)){let Ot=St.groups;for(let ee=0,se=Ot.length;ee<se;ee++){let Ht=Ot[ee],de=Bt[Ht.materialIndex];de&&de.visible&&m.push(T,St,de,$,Yt.z,Ht)}}else Bt.visible&&m.push(T,St,Bt,$,Yt.z,null)}}let pt=T.children;for(let St=0,Bt=pt.length;St<Bt;St++)Qs(pt[St],H,$,Z)}function Do(T,H,$,Z){let N=T.opaque,pt=T.transmissive,St=T.transparent;d.setupLightsView($),mt===!0&&ut.setGlobalState(x.clippingPlanes,$),Z&&xt.viewport(L.copy(Z)),N.length>0&&bi(N,H,$),pt.length>0&&bi(pt,H,$),St.length>0&&bi(St,H,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Uo(T,H,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new Zi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Ao:qi,minFilter:Hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let pt=d.state.transmissionRenderTarget[Z.id],St=Z.viewport||L;pt.setSize(St.z,St.w);let Bt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(z),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),st&&Qt.render($);let Ot=x.toneMapping;x.toneMapping=_s;let ee=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),mt===!0&&ut.setGlobalState(x.clippingPlanes,Z),bi(T,$,Z),R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ht=0,de=H.length;Ht<de;Ht++){let Re=H[Ht],Ie=Re.object,Rn=Re.geometry,be=Re.material,Vt=Re.group;if(be.side===We&&Ie.layers.test(Z.layers)){let si=be.side;be.side=fn,be.needsUpdate=!0,No(Ie,$,Z,Rn,be,Vt),be.side=si,be.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt))}x.setRenderTarget(Bt),x.setClearColor(z,J),ee!==void 0&&(Z.viewport=ee),x.toneMapping=Ot}function bi(T,H,$){let Z=H.isScene===!0?H.overrideMaterial:null;for(let N=0,pt=T.length;N<pt;N++){let St=T[N],Bt=St.object,Ot=St.geometry,ee=Z===null?St.material:Z,se=St.group;Bt.layers.test($.layers)&&No(Bt,H,$,Ot,ee,se)}}function No(T,H,$,Z,N,pt){T.onBeforeRender(x,H,$,Z,N,pt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,H,$,Z,T,pt),N.transparent===!0&&N.side===We&&N.forceSinglePass===!1?(N.side=fn,N.needsUpdate=!0,x.renderBufferDirect($,H,Z,N,T,pt),N.side=xs,N.needsUpdate=!0,x.renderBufferDirect($,H,Z,N,T,pt),N.side=We):x.renderBufferDirect($,H,Z,N,T,pt),T.onAfterRender(x,H,$,Z,N,pt)}function tr(T,H,$){H.isScene!==!0&&(H=_e);let Z=Ct.get(T),N=d.state.lights,pt=d.state.shadowsArray,St=N.state.version,Bt=Ft.getParameters(T,N.state,pt,H,$),Ot=Ft.getProgramCacheKey(Bt),ee=Z.programs;Z.environment=T.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ee===void 0&&(T.addEventListener("dispose",$t),ee=new Map,Z.programs=ee);let se=ee.get(Ot);if(se!==void 0){if(Z.currentProgram===se&&Z.lightsStateVersion===St)return Fo(T,Bt),se}else Bt.uniforms=Ft.getUniforms(T),T.onBeforeCompile(Bt,x),se=Ft.acquireProgram(Bt,Ot),ee.set(Ot,se),Z.uniforms=Bt.uniforms;let Ht=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Fo(T,Bt),Z.needsLights=Sl(T),Z.lightsStateVersion=St,Z.needsLights&&(Ht.ambientLightColor.value=N.state.ambient,Ht.lightProbe.value=N.state.probe,Ht.directionalLights.value=N.state.directional,Ht.directionalLightShadows.value=N.state.directionalShadow,Ht.spotLights.value=N.state.spot,Ht.spotLightShadows.value=N.state.spotShadow,Ht.rectAreaLights.value=N.state.rectArea,Ht.ltc_1.value=N.state.rectAreaLTC1,Ht.ltc_2.value=N.state.rectAreaLTC2,Ht.pointLights.value=N.state.point,Ht.pointLightShadows.value=N.state.pointShadow,Ht.hemisphereLights.value=N.state.hemi,Ht.directionalShadowMap.value=N.state.directionalShadowMap,Ht.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ht.spotShadowMap.value=N.state.spotShadowMap,Ht.spotLightMatrix.value=N.state.spotLightMatrix,Ht.spotLightMap.value=N.state.spotLightMap,Ht.pointShadowMap.value=N.state.pointShadowMap,Ht.pointShadowMatrix.value=N.state.pointShadowMatrix),Z.currentProgram=se,Z.uniformsList=null,se}function Oo(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Fo(T,H){let $=Ct.get(T);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Ml(T,H,$,Z,N){H.isScene!==!0&&(H=_e),R.resetTextureUnits();let pt=H.fog,St=Z.isMeshStandardMaterial?H.environment:null,Bt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kr,Ot=(Z.isMeshStandardMaterial?V:b).get(Z.envMap||St),ee=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,Ie=_s;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let Rn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,be=Rn!==void 0?Rn.length:0,Vt=Ct.get(Z),si=d.state.lights;if(mt===!0&&(Lt===!0||T!==M)){let On=T===M&&Z.id===S;ut.setState(Z,T,On)}let oe=!1;Z.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==si.state.version||Vt.outputColorSpace!==Bt||N.isBatchedMesh&&Vt.batching===!1||!N.isBatchedMesh&&Vt.batching===!0||N.isBatchedMesh&&Vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Vt.instancing===!1||!N.isInstancedMesh&&Vt.instancing===!0||N.isSkinnedMesh&&Vt.skinning===!1||!N.isSkinnedMesh&&Vt.skinning===!0||N.isInstancedMesh&&Vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Vt.instancingMorph===!1&&N.morphTexture!==null||Vt.envMap!==Ot||Z.fog===!0&&Vt.fog!==pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ut.numPlanes||Vt.numIntersection!==ut.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==se||Vt.morphTargets!==Ht||Vt.morphNormals!==de||Vt.morphColors!==Re||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==be)&&(oe=!0):(oe=!0,Vt.__version=Z.version);let Pn=Vt.currentProgram;oe===!0&&(Pn=tr(Z,H,N));let zn=!1,In=!1,As=!1,Ve=Pn.getUniforms(),ri=Vt.uniforms;if(xt.useProgram(Pn.program)&&(zn=!0,In=!0,As=!0),Z.id!==S&&(S=Z.id,In=!0),zn||M!==T){xt.buffers.depth.getReversed()?(gt.copy(T.projectionMatrix),Id(gt),Ld(gt),Ve.setValue(U,"projectionMatrix",gt)):Ve.setValue(U,"projectionMatrix",T.projectionMatrix),Ve.setValue(U,"viewMatrix",T.matrixWorldInverse);let P=Ve.map.cameraPosition;P!==void 0&&P.setValue(U,te.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&Ve.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ve.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,In=!0,As=!0)}if(N.isSkinnedMesh){Ve.setOptional(U,N,"bindMatrix"),Ve.setOptional(U,N,"bindMatrixInverse");let On=N.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ve.setValue(U,"boneTexture",On.boneTexture,R))}N.isBatchedMesh&&(Ve.setOptional(U,N,"batchingTexture"),Ve.setValue(U,"batchingTexture",N._matricesTexture,R),Ve.setOptional(U,N,"batchingIdTexture"),Ve.setValue(U,"batchingIdTexture",N._indirectTexture,R),Ve.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&Ve.setValue(U,"batchingColorTexture",N._colorsTexture,R));let is=$.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&jt.update(N,$,Pn),(In||Vt.receiveShadow!==N.receiveShadow)&&(Vt.receiveShadow=N.receiveShadow,Ve.setValue(U,"receiveShadow",N.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ri.envMap.value=Ot,ri.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(ri.envMapIntensity.value=H.environmentIntensity),In&&(Ve.setValue(U,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&bl(ri,As),pt&&Z.fog===!0&&yt.refreshFogUniforms(ri,pt),yt.refreshMaterialUniforms(ri,Z,X,et,d.state.transmissionRenderTarget[T.id]),wr.upload(U,Oo(Vt),ri,R)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(wr.upload(U,Oo(Vt),ri,R),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ve.setValue(U,"center",N.center),Ve.setValue(U,"modelViewMatrix",N.modelViewMatrix),Ve.setValue(U,"normalMatrix",N.normalMatrix),Ve.setValue(U,"modelMatrix",N.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let On=Z.uniformsGroups;for(let P=0,O=On.length;P<O;P++){let B=On[P];F.update(B,Pn),F.bind(B,Pn)}}return Pn}function bl(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Sl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,$){Ct.get(T.texture).__webglTexture=H,Ct.get(T.depthTexture).__webglTexture=$;let Z=Ct.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){let $=Ct.get(T);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,$=0){I=T,E=H,A=$;let Z=!0,N=null,pt=!1,St=!1;if(T){let Ot=Ct.get(T);if(Ot.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Ot.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ot.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(Ot.__boundDepthTexture!==Ht){if(Ht!==null&&Ct.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let ee=T.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(St=!0);let se=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[H])?N=se[H][$]:N=se[H],pt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?N=se[$]:N=se,L.copy(T.viewport),G.copy(T.scissor),k=T.scissorTest}else L.copy(At).multiplyScalar(X).floor(),G.copy(ne).multiplyScalar(X).floor(),k=Xt;if(xt.bindFramebuffer(U.FRAMEBUFFER,N)&&Z&&xt.drawBuffers(T,N),xt.viewport(L),xt.scissor(G),xt.setScissorTest(k),pt){let Ot=Ct.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ot.__webglTexture,$)}else if(St){let Ot=Ct.get(T.texture),ee=H||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,ee)}S=-1},this.readRenderTargetPixels=function(T,H,$,Z,N,pt,St){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Bt=Bt[St]),Bt){xt.bindFramebuffer(U.FRAMEBUFFER,Bt);try{let Ot=T.texture,ee=Ot.format,se=Ot.type;if(!Dt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&$>=0&&$<=T.height-N&&U.readPixels(H,$,Z,N,Zt.convert(ee),Zt.convert(se),pt)}finally{let Ot=I!==null?Ct.get(I).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,H,$,Z,N,pt,St){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Bt=Bt[St]),Bt){let Ot=T.texture,ee=Ot.format,se=Ot.type;if(!Dt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Z&&$>=0&&$<=T.height-N){xt.bindFramebuffer(U.FRAMEBUFFER,Bt);let Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(H,$,Z,N,Zt.convert(ee),Zt.convert(se),0);let de=I!==null?Ct.get(I).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,de);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pd(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(Ht),U.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,$=0){T.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);let Z=Math.pow(2,-$),N=Math.floor(T.image.width*Z),pt=Math.floor(T.image.height*Z),St=H!==null?H.x:0,Bt=H!==null?H.y:0;R.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,St,Bt,N,pt),xt.unbindTexture()},this.copyTextureToTexture=function(T,H,$=null,Z=null,N=0){T.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],H=arguments[2],N=arguments[3]||0,$=null);let pt,St,Bt,Ot,ee,se,Ht,de,Re,Ie=T.isCompressedTexture?T.mipmaps[N]:T.image;$!==null?(pt=$.max.x-$.min.x,St=$.max.y-$.min.y,Bt=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,ee=$.min.y,se=$.isBox3?$.min.z:0):(pt=Ie.width,St=Ie.height,Bt=Ie.depth||1,Ot=0,ee=0,se=0),Z!==null?(Ht=Z.x,de=Z.y,Re=Z.z):(Ht=0,de=0,Re=0);let Rn=Zt.convert(H.format),be=Zt.convert(H.type),Vt;H.isData3DTexture?(R.setTexture3D(H,0),Vt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Vt=U.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let si=U.getParameter(U.UNPACK_ROW_LENGTH),oe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Pn=U.getParameter(U.UNPACK_SKIP_PIXELS),zn=U.getParameter(U.UNPACK_SKIP_ROWS),In=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,ee),U.pixelStorei(U.UNPACK_SKIP_IMAGES,se);let As=T.isDataArrayTexture||T.isData3DTexture,Ve=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ri=Ct.get(T),is=Ct.get(H),On=Ct.get(ri.__renderTarget),P=Ct.get(is.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,On.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let O=0;O<Bt;O++)As&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,N,se+O),T.isDepthTexture?(Ve&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,N,Re+O),U.blitFramebuffer(Ot,ee,pt,St,Ht,de,pt,St,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ve?U.copyTexSubImage3D(Vt,N,Ht,de,Re+O,Ot,ee,pt,St):U.copyTexSubImage2D(Vt,N,Ht,de,Re+O,Ot,ee,pt,St);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ve?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Vt,N,Ht,de,Re,pt,St,Bt,Rn,be,Ie.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,N,Ht,de,Re,pt,St,Bt,Rn,Ie.data):U.texSubImage3D(Vt,N,Ht,de,Re,pt,St,Bt,Rn,be,Ie):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,Ht,de,pt,St,Rn,be,Ie.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,Ht,de,Ie.width,Ie.height,Rn,Ie.data):U.texSubImage2D(U.TEXTURE_2D,N,Ht,de,pt,St,Rn,be,Ie);U.pixelStorei(U.UNPACK_ROW_LENGTH,si),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pn),U.pixelStorei(U.UNPACK_SKIP_ROWS,zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,In),N===0&&H.generateMipmaps&&U.generateMipmap(Vt),xt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,$=null,Z=null,N=0){return T.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],H=arguments[3],N=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,$,Z,N)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,xt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Ua=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ah=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new D,Na=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pi=class extends Ji{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,eo=new D,gr=new D,xr=new D,yr=new it,no=new it,tu=new Me,aa=new D,io=new D,la=new D,x0=new it,Ql=new it,y0=new it,Ki=class extends qe{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new Ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ah(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Na(i,3,0,!1)),_r.setAttribute("uv",new Na(i,2,3,!1))}this.geometry=_r,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ca(aa.set(-.5,-.5,0),xr,o,gr,s,r),ca(io.set(.5,-.5,0),xr,o,gr,s,r),ca(la.set(.5,.5,0),xr,o,gr,s,r),x0.set(0,0),Ql.set(1,0),y0.set(1,1);let a=t.ray.intersectTriangle(aa,io,la,!1,eo);if(a===null&&(ca(io.set(-.5,.5,0),xr,o,gr,s,r),Ql.set(0,1),a=t.ray.intersectTriangle(aa,la,io,!1,eo),a===null))return;let l=t.ray.origin.distanceTo(eo);l<t.near||l>t.far||e.push({distance:l,point:eo.clone(),uv:ps.getInterpolation(eo,aa,io,la,x0,Ql,y0,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ca(n,t,e,i,s,r){yr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(no.x=r*yr.x-s*yr.y,no.y=s*yr.x+r*yr.y):no.copy(yr),n.copy(t),n.x+=no.x,n.y+=no.y,n.applyMatrix4(tu)}var lh=class extends Wn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ei,h=ei,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oa=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new Me,v0=new Me,ha=[],M0=new Yi,w_=new Me,so=new at,ro=new vs,En=class extends at{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,w_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),M0.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(M0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),ro.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),t.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),v0.multiplyMatrices(i,vr),so.matrixWorld=v0,so.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new lh(new Float32Array(s*this.count),s,this.count,Uh,wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nr=class extends Ji{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},b0=new Me,ch=new zs,fa=new vs,ua=new D,vo=class extends qe{constructor(t=new Ye,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;b0.copy(s).invert(),ch.copy(t.ray).applyMatrix4(b0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=u,g=p;_<g;_++){let m=c.getX(_);ua.fromBufferAttribute(f,m),S0(ua,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,g=p;_<g;_++)ua.fromBufferAttribute(f,_),S0(ua,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function S0(n,t,e,i,s,r,o){let a=ch.distanceSqToPoint(n);if(a<e){let l=new D;ch.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tn=class extends Wn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new Me;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Sn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Sn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mo=class extends ci{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hh=class extends Mo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var da=new D,tc=new kh,ec=new kh,nc=new kh,Vs=class extends ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),tc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,g,m),ec.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,g,m),nc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ec.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),nc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(tc.calc(l),ec.calc(l),nc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function E0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function A_(n,t){let e=1-n;return e*e*t}function C_(n,t){return 2*(1-n)*n*t}function R_(n,t){return n*n*t}function uo(n,t,e,i){return A_(n,t)+C_(n,e)+R_(n,i)}function P_(n,t){let e=1-n;return e*e*e*t}function I_(n,t){let e=1-n;return 3*e*e*n*t}function L_(n,t){return 3*(1-n)*n*n*t}function D_(n,t){return n*n*n*t}function po(n,t,e,i,s){return P_(n,t)+I_(n,e)+L_(n,i)+D_(n,s)}var Fa=class extends ci{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fh=class extends ci{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends ci{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends ci{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ci{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y),uo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(E0(a,l.x,c.x,h.x,f.x),E0(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:Vs,CubicBezierCurve:Fa,CubicBezierCurve3:fh,EllipseCurve:Mo,LineCurve:Ba,LineCurve3:uh,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:ka,SplineCurve:za}),dh=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Va[s.type]().fromJSON(s))}return this}},Ms=class extends dh{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ba(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ha(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Fa(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new za(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Mo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Or=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],_=0,g=[],m=i/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2));function v(){let x=new D,C=new D,E=0,A=(e-t)/i;for(let I=0;I<=r;I++){let S=[],M=I/r,L=M*(e-t)+t;for(let G=0;G<=s;G++){let k=G/s,z=k*l+a,J=Math.sin(z),W=Math.cos(z);C.x=L*J,C.y=-M*i+m,C.z=L*W,f.push(C.x,C.y,C.z),x.set(J,A,W).normalize(),u.push(x.x,x.y,x.z),p.push(k,1-M),S.push(_++)}g.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=g[S][I],L=g[S+1][I],G=g[S+1][I+1],k=g[S][I+1];(t>0||S!==0)&&(h.push(M,L,k),E+=3),(e>0||S!==r-1)&&(h.push(L,G,k),E+=3)}c.addGroup(d,E,0),d+=E}function y(x){let C=_,E=new it,A=new D,I=0,S=x===!0?t:e,M=x===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),_++;let L=_;for(let G=0;G<=s;G++){let z=G/s*l+a,J=Math.cos(z),W=Math.sin(z);A.x=S*W,A.y=m*M,A.z=S*J,f.push(A.x,A.y,A.z),u.push(0,M,0),E.x=J*.5+.5,E.y=W*.5*M+.5,p.push(E.x,E.y),_++}for(let G=0;G<s;G++){let k=C+G,z=L+G;x===!0?h.push(z,z+1,k):h.push(z+1,z,k),I+=3}c.addGroup(d,I,x===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class n extends on{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ph=class n extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new D,x=new D,C=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],x),p(e[E+2],C),l(y,x,C,v)}function l(v,y,x,C){let E=C+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let S=v.clone().lerp(x,I/E),M=y.clone().lerp(x,I/E),L=E-I;for(let G=0;G<=L;G++)G===0&&I===E?A[I][G]=S:A[I][G]=S.clone().lerp(M,G/L)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){let M=Math.floor(S/2);S%2===0?(u(A[I][M+1]),u(A[I+1][M]),u(A[I][M])):(u(A[I][M+1]),u(A[I+1][M+1]),u(A[I+1][M]))}}function c(v){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new D;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=m(v)/2/Math.PI+.5,C=d(v)/Math.PI+.5;o.push(x,1-C)}_(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],C=o[v+4],E=Math.max(y,x,C),A=Math.min(y,x,C);E>.9&&A<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function _(){let v=new D,y=new D,x=new D,C=new D,E=new it,A=new it,I=new it;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),C.copy(v).add(y).add(x).divideScalar(3);let L=m(C);g(E,M+0,v,L),g(A,M+2,y,L),g(I,M+4,x,L)}}function g(v,y,x,C){C<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var wn=class extends Ms{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}},U_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=eu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,p;if(i&&(r=H_(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let _=e;_<s;_+=e)f=n[_],u=n[_+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return bo(r,o,e,a,l,p,0),o}};function eu(n,t,e,i,s){let r,o;if(s===J_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=T0(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=T0(r,n[r],n[r+1],o);return o&&el(o,o.next)&&(Eo(o),o=o.next),o}function Gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(el(e,e.next)||tn(e.prev,e,e.next)===0)){if(Eo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function bo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&W_(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?O_(n,i,s,r):N_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Eo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=F_(Gs(n),t,e),bo(n,t,e,i,s,r,2)):o===2&&B_(n,t,e,i,s,r):bo(Gs(n),t,e,i,s,r,1);break}}}function N_(n){let t=n.prev,e=n,i=n.next;if(tn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=p&&br(s,a,r,l,o,c,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function O_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,_=h<f?h<u?h:u:f<u?f:u,g=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=mh(p,_,t,e,i),v=mh(g,m,t,e,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=v;){if(y.x>=p&&y.x<=g&&y.y>=_&&y.y<=m&&y!==s&&y!==o&&br(a,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&br(a,h,l,f,c,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=g&&y.y>=_&&y.y<=m&&y!==s&&y!==o&&br(a,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&br(a,h,l,f,c,u,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function F_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!el(s,r)&&nu(s,i,i.next,r)&&So(s,r)&&So(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Eo(i),Eo(i.next),i=n=r),i=i.next}while(i!==n);return Gs(i)}function B_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$_(o,a)){let l=iu(o,a);o=Gs(o,o.next),l=Gs(l,l.next),bo(o,t,e,i,s,r,0),bo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function H_(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=eu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(q_(c));for(s.sort(k_),r=0;r<s.length;r++)e=z_(s[r],e);return e}function k_(n,t){return n.x-t.x}function z_(n,t){let e=V_(n,t);if(!e)return t;let i=iu(e,n);return Gs(i,i.next),Gs(e,e.next)}function V_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&br(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),So(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&G_(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function G_(n,t){return tn(n.prev,n,t.prev)<0&&tn(t.next,n,n.next)<0}function W_(n,t,e,i){let s=n;do s.z===0&&(s.z=mh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function mh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function q_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function br(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function $_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Z_(n,t)&&(So(n,t)&&So(t,n)&&Y_(n,t)&&(tn(n.prev,n,t.prev)||tn(n,t.prev,t))||el(n,t)&&tn(n.prev,n,n.next)>0&&tn(t.prev,t,t.next)>0)}function tn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function el(n,t){return n.x===t.x&&n.y===t.y}function nu(n,t,e,i){let s=ma(tn(n,t,e)),r=ma(tn(n,t,i)),o=ma(tn(e,i,n)),a=ma(tn(e,i,t));return!!(s!==r&&o!==a||s===0&&pa(n,e,t)||r===0&&pa(n,i,t)||o===0&&pa(e,n,i)||a===0&&pa(e,t,i))}function pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ma(n){return n>0?1:n<0?-1:0}function Z_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function So(n,t){return tn(n.prev,n,n.next)<0?tn(n,t,n.next)>=0&&tn(n,n.prev,t)>=0:tn(n,t,n.prev)<0||tn(n,n.next,t)<0}function Y_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function iu(n,t){let e=new _h(n.i,n.x,n.y),i=new _h(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function T0(n,t,e,i){let s=new _h(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _h(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];w0(t),A0(i,t);let o=t.length;e.forEach(w0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,A0(i,e[l]);let a=U_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function w0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function A0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var An=class n extends Ye{constructor(t=new wn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:K_,y,x=!1,C,E,A,I;d&&(y=d.getSpacedPoints(h),x=!0,u=!1,C=d.computeFrenetFrames(h,!1),E=new D,A=new D,I=new D),u||(m=0,p=0,_=0,g=0);let S=a.extractPoints(c),M=S.shape,L=S.holes;if(!gs.isClockWise(M)){M=M.reverse();for(let st=0,dt=L.length;st<dt;st++){let U=L[st];gs.isClockWise(U)&&(L[st]=U.reverse())}}let k=gs.triangulateShape(M,L),z=M;for(let st=0,dt=L.length;st<dt;st++){let U=L[st];M=M.concat(U)}function J(st,dt,U){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(dt,U)}let W=M.length,et=k.length;function X(st,dt,U){let kt,ct,Dt,xt=st.x-dt.x,Jt=st.y-dt.y,Ct=U.x-st.x,R=U.y-st.y,b=xt*xt+Jt*Jt,V=xt*R-Jt*Ct;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(b),rt=Math.sqrt(Ct*Ct+R*R),tt=dt.x-Jt/Q,Ft=dt.y+xt/Q,yt=U.x-R/rt,Rt=U.y+Ct/rt,he=((yt-tt)*R-(Rt-Ft)*Ct)/(xt*R-Jt*Ct);kt=tt+xt*he-st.x,ct=Ft+Jt*he-st.y;let ut=kt*kt+ct*ct;if(ut<=2)return new it(kt,ct);Dt=Math.sqrt(ut/2)}else{let Q=!1;xt>Number.EPSILON?Ct>Number.EPSILON&&(Q=!0):xt<-Number.EPSILON?Ct<-Number.EPSILON&&(Q=!0):Math.sign(Jt)===Math.sign(R)&&(Q=!0),Q?(kt=-Jt,ct=xt,Dt=Math.sqrt(b)):(kt=xt,ct=Jt,Dt=Math.sqrt(b/2))}return new it(kt/Dt,ct/Dt)}let ht=[];for(let st=0,dt=z.length,U=dt-1,kt=st+1;st<dt;st++,U++,kt++)U===dt&&(U=0),kt===dt&&(kt=0),ht[st]=X(z[st],z[U],z[kt]);let _t=[],At,ne=ht.concat();for(let st=0,dt=L.length;st<dt;st++){let U=L[st];At=[];for(let kt=0,ct=U.length,Dt=ct-1,xt=kt+1;kt<ct;kt++,Dt++,xt++)Dt===ct&&(Dt=0),xt===ct&&(xt=0),At[kt]=X(U[kt],U[Dt],U[xt]);_t.push(At),ne=ne.concat(At)}for(let st=0;st<m;st++){let dt=st/m,U=p*Math.cos(dt*Math.PI/2),kt=_*Math.sin(dt*Math.PI/2)+g;for(let ct=0,Dt=z.length;ct<Dt;ct++){let xt=J(z[ct],ht[ct],kt);gt(xt.x,xt.y,-U)}for(let ct=0,Dt=L.length;ct<Dt;ct++){let xt=L[ct];At=_t[ct];for(let Jt=0,Ct=xt.length;Jt<Ct;Jt++){let R=J(xt[Jt],At[Jt],kt);gt(R.x,R.y,-U)}}}let Xt=_+g;for(let st=0;st<W;st++){let dt=u?J(M[st],ne[st],Xt):M[st];x?(A.copy(C.normals[0]).multiplyScalar(dt.x),E.copy(C.binormals[0]).multiplyScalar(dt.y),I.copy(y[0]).add(A).add(E),gt(I.x,I.y,I.z)):gt(dt.x,dt.y,0)}for(let st=1;st<=h;st++)for(let dt=0;dt<W;dt++){let U=u?J(M[dt],ne[dt],Xt):M[dt];x?(A.copy(C.normals[st]).multiplyScalar(U.x),E.copy(C.binormals[st]).multiplyScalar(U.y),I.copy(y[st]).add(A).add(E),gt(I.x,I.y,I.z)):gt(U.x,U.y,f/h*st)}for(let st=m-1;st>=0;st--){let dt=st/m,U=p*Math.cos(dt*Math.PI/2),kt=_*Math.sin(dt*Math.PI/2)+g;for(let ct=0,Dt=z.length;ct<Dt;ct++){let xt=J(z[ct],ht[ct],kt);gt(xt.x,xt.y,f+U)}for(let ct=0,Dt=L.length;ct<Dt;ct++){let xt=L[ct];At=_t[ct];for(let Jt=0,Ct=xt.length;Jt<Ct;Jt++){let R=J(xt[Jt],At[Jt],kt);x?gt(R.x,R.y+y[h-1].y,y[h-1].x+U):gt(R.x,R.y,f+U)}}}K(),mt();function K(){let st=s.length/3;if(u){let dt=0,U=W*dt;for(let kt=0;kt<et;kt++){let ct=k[kt];qt(ct[2]+U,ct[1]+U,ct[0]+U)}dt=h+m*2,U=W*dt;for(let kt=0;kt<et;kt++){let ct=k[kt];qt(ct[0]+U,ct[1]+U,ct[2]+U)}}else{for(let dt=0;dt<et;dt++){let U=k[dt];qt(U[2],U[1],U[0])}for(let dt=0;dt<et;dt++){let U=k[dt];qt(U[0]+W*h,U[1]+W*h,U[2]+W*h)}}i.addGroup(st,s.length/3-st,0)}function mt(){let st=s.length/3,dt=0;Lt(z,dt),dt+=z.length;for(let U=0,kt=L.length;U<kt;U++){let ct=L[U];Lt(ct,dt),dt+=ct.length}i.addGroup(st,s.length/3-st,1)}function Lt(st,dt){let U=st.length;for(;--U>=0;){let kt=U,ct=U-1;ct<0&&(ct=st.length-1);for(let Dt=0,xt=h+m*2;Dt<xt;Dt++){let Jt=W*Dt,Ct=W*(Dt+1),R=dt+kt+Jt,b=dt+ct+Jt,V=dt+ct+Ct,Q=dt+kt+Ct;te(R,b,V,Q)}}}function gt(st,dt,U){l.push(st),l.push(dt),l.push(U)}function qt(st,dt,U){Yt(st),Yt(dt),Yt(U);let kt=s.length/3,ct=v.generateTopUV(i,s,kt-3,kt-2,kt-1);_e(ct[0]),_e(ct[1]),_e(ct[2])}function te(st,dt,U,kt){Yt(st),Yt(dt),Yt(kt),Yt(dt),Yt(U),Yt(kt);let ct=s.length/3,Dt=v.generateSideWallUV(i,s,ct-6,ct-3,ct-2,ct-1);_e(Dt[0]),_e(Dt[1]),_e(Dt[3]),_e(Dt[1]),_e(Dt[2]),_e(Dt[3])}function Yt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function _e(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return j_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Va[s.type]().fromJSON(s)),new n(i,t.options)}},K_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],p=t[s*3+1],_=t[s*3+2],g=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-f),new it(u,1-_),new it(g,1-d)]:[new it(a,1-l),new it(h,1-f),new it(p,1-_),new it(m,1-d)]}};function j_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wa=class n extends ph{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xa=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new D,_=new it;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=u}for(let g=0;g<s;g++){let m=g*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,x=v+i+1,C=v+i+2,E=v+1;a.push(y,x,E),a.push(x,C,E)}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ni=class n extends Ye{constructor(t=new wn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,_=u.holes;gs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=_.length;m<d;m++){let v=_[m];gs.isClockWise(v)===!0&&(_[m]=v.reverse())}let g=gs.triangulateShape(p,_);for(let m=0,d=_.length;m<d;m++){let v=_[m];p=p.concat(v)}for(let m=0,d=p.length;m<d;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,d=g.length;m<d;m++){let v=g[m],y=v[0]+f,x=v[1]+f,C=v[2]+f;i.push(y,x,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Q_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Q_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var xn=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,u=new D,p=[],_=[],g=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,x=0;d===0&&o===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let E=C/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),_.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(E+x,1-y),v.push(c++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let y=h[d][v+1],x=h[d][v],C=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&p.push(y,x,E),(d!==i-1||l<Math.PI)&&p.push(x,C,E)}this.setIndex(p),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ii=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,f=new D,u=new D;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){let g=_/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){let g=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,v=(s+1)*p+_;o.push(g,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fr=class n extends Ye{constructor(t=new ka(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new it,h=new D,f=[],u=[],p=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(p,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),d()}function m(y){h=t.getPointAt(y/e,h);let x=o.normals[y],C=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,I=Math.sin(A),S=-Math.cos(A);l.x=S*x.x+I*C.x,l.y=S*x.y+I*C.y,l.z=S*x.z+I*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let C=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),A=(s+1)*y+x,I=(s+1)*(y-1)+x;_.push(C,E,I),_.push(E,A,I)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends Ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=W0,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _a(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Br=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Br{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,a=2*e-i;break;case Ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*i-e;break;case Ef:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-e)/(s-e),g=_*_,m=g*_,d=-u*m+2*u*g-u*_,v=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*_+1,y=(-1-p)*m+(1.5+p)*g+.5*_,x=p*m-p*g;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+v*o[c+C]+y*o[l+C]+x*o[f+C];return r}},xh=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},yh=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let _=0;_!==i;++_){let g=e[f+_];if(g!==e[u+_]||g!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Gc;var Ws=class extends gi{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=ba;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends gi{};vh.prototype.ValueTypeName="color";var Mh=class extends gi{};Mh.prototype.ValueTypeName="number";var bh=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)_i.slerpFlat(r,0,o,c-a,o,c,l);return r}},qa=class extends gi{InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends gi{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ba;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends gi{};Sh.prototype.ValueTypeName="vector";var Eh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},eg=new Eh,Th=class{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$a=class extends To{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ic=new Me,C0=new D,R0=new D,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;C0.setFromMatrixPosition(t.matrixWorld),e.position.copy(C0),R0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(R0),e.updateMatrixWorld(),ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var P0=new Me,oo=new D,sc=new D,wh=class extends Za{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),oo.setFromMatrixPosition(t.matrixWorld),i.position.copy(oo),sc.copy(i.position),sc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sc),i.updateMatrixWorld(),s.makeTranslation(-oo.x,-oo.y,-oo.z),P0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(P0)}},Hr=class extends To{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ah=class extends Za{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ya=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh="\\[\\]\\.:\\/",ng=new RegExp("["+zh+"]","g"),Vh="[^"+zh+"]",ig="[^"+zh.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Vh),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Ch;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);var I0=new Me,wo=class{constructor(t,e,i=0,s=1/0){this.ray=new zs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return I0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(t,e=!0,i=[]){return Rh(t,this,i,e),i.sort(L0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rh(t[s],this,i,e);return i.sort(L0),i}};function L0(n,t){return n.distance-t.distance}function Rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Rh(r[o],t,e,!0)}}var ji=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Sn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ja=class extends $i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var su={type:"change"},Wh={type:"start"},ou={type:"end"},nl=new zs,ru=new ti,hg=Math.cos(70*bs.DEG2RAD),yn=new D,Xn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gh=1e-6,il=class extends Ja{constructor(t,e=null){super(t,e),this.state=He.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qs.ROTATE,MIDDLE:qs.DOLLY,RIGHT:qs.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new _i,this._lastTargetPosition=new D,this._quat=new _i().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ji,this._sphericalDelta=new ji,this._scale=1,this._panOffset=new D,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new D,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ug.bind(this),this._onPointerDown=fg.bind(this),this._onPointerUp=dg.bind(this),this._onContextMenu=vg.bind(this),this._onMouseWheel=_g.bind(this),this._onKeyDown=gg.bind(this),this._onTouchStart=xg.bind(this),this._onTouchMove=yg.bind(this),this._onMouseDown=pg.bind(this),this._onMouseMove=mg.bind(this),this._interceptControlDown=Mg.bind(this),this._interceptControlUp=bg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(su),this.update(),this.state=He.NONE}update(t=null){let e=this.object.position;yn.copy(e).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Xn:i>Math.PI&&(i-=Xn),s<-Math.PI?s+=Xn:s>Math.PI&&(s-=Xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),e.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=yn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nl.origin.copy(this.object.position),nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nl.direction))<hg?this.object.lookAt(this.target):(ru.setFromNormalAndCoplanarPoint(this.object.up,this.target),nl.intersectPlane(ru,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gh||this._lastTargetPosition.distanceToSquared(this.target)>Gh?(this.dispatchEvent(su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xn/60*this.autoRotateSpeed*t:Xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){yn.setFromMatrixColumn(e,0),yn.multiplyScalar(-t),this._panOffset.add(yn)}_panUp(t,e){this.screenSpacePanning===!0?yn.setFromMatrixColumn(e,1):(yn.setFromMatrixColumn(e,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(t),this._panOffset.add(yn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;yn.copy(s).sub(this.target);let r=yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function fg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ug(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ou),this.state=He.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function pg(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=He.DOLLY;break;case qs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=He.ROTATE}break;case qs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Wh)}function mg(n){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _g(n){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(n.preventDefault(),this.dispatchEvent(Wh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ou))}function gg(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function xg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=He.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=He.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(Wh)}function yg(n){switch(this._trackPointer(n),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=He.NONE}}function vg(n){this.enabled!==!1&&n.preventDefault()}function Mg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sl=class extends Ur{constructor(){super();let t=new De;t.deleteAttribute("uv");let e=new ce({side:fn}),i=new ce,s=new Hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new at(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new at(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new at(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new at(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new at(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new at(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new at(t,Vr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new at(t,Vr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let _=new at(t,Vr(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);let g=new at(t,Vr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new at(t,Vr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new at(t,Vr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Vr(n){let t=new un;return t.color.setScalar(n),t}var Ys=99,kn=()=>(Ys=Ys*16807%2147483647)/2147483647;function Xh(n,t){let e=n.createLinearGradient(0,70,0,960);t.forEach((i,s)=>e.addColorStop(s/(t.length-1),i)),Wt(n,70,70,780,890,24,e)}function qh(n,t,e,i=230){n.textAlign="center",n.fillStyle=e,n.save(),n.shadowColor="rgba(0,0,0,.25)",n.shadowBlur=10,Fi(n,t,460,i,700,70,Ce,"italic 700"),n.restore()}function au(n,t,e,i,s="rgba(255,255,255,.9)"){for(let[r,o,a]of[[0,0,40],[42,-18,46],[88,0,36],[44,12,48]])ve(n,t+r*i,e+o*i,a*i,a*.72*i,s)}function Ro(n,t,e,i,s,r,o,a){for(let l=0;l<o;l++){let c=kn()*Math.PI*2,h=Math.sqrt(kn());ve(n,t+Math.cos(c)*i*h,e+Math.sin(c)*s*h,a*(.6+kn()),a*(.5+kn()*.6),r[l%r.length],kn()*3)}}function en(n,t,e,i="#5e3a24"){n.strokeStyle=i,n.lineCap="round",n.lineWidth=e,n.beginPath(),n.moveTo(...t[0]),n.quadraticCurveTo(...t[1],...t[2]),n.stroke()}function Zs(n,t,e,i,s,r,o){n.save(),n.translate(t,e),n.scale(i,i);for(let a of[-1,1])Wt(n,a*13-9,-86,18,76,7,r),ve(n,a*14,-6,14,8,"#4a342c"),en(n,[[a*30,-180],[a*46,-150],[a*40,-112]],15,s==="#fbfbf8"?"#eeeae2":s),ve(n,a*40,-108,8,9,"#f6cdb2");Wt(n,-34,-198,68,122,24,s),en(n,[[0,-176],[1,-130],[0,-84]],1.5,"rgba(120,90,80,.35)"),o&&(cn(n,[[-20,-198],[20,-198],[0,-170]],o),cn(n,[[-4,-174],[4,-174],[12,-140],[2,-148]],o),cn(n,[[-4,-174],[4,-174],[-12,-142],[-2,-150]],o)),Wt(n,-9,-208,18,16,6,"#eebf9f"),ve(n,0,-240,41,40,"#2b1a17"),ve(n,0,-232,35,36,"#f8d3b9");for(let a of[-1,1])ve(n,a*35,-230,7,9,"#f2c4a6"),ve(n,a*20,-219,8,5,"rgba(240,120,110,.4)"),ve(n,a*13,-233,5,6.5,"#33211d"),ve(n,a*13+2,-236,1.8,2,"#fff"),en(n,[[a*7,-246],[a*13,-249],[a*20,-246]],2,"#4a2e26");en(n,[[-8,-216],[0,-208],[8,-216]],2.6,"#b84a50"),n.fillStyle="#2b1a17",n.beginPath(),n.moveTo(-39,-236),n.bezierCurveTo(-40,-296,40,-296,39,-236),n.bezierCurveTo(30,-262,14,-266,4,-264),n.bezierCurveTo(-8,-256,-28,-258,-39,-236),n.fill(),en(n,[[-22,-270],[-4,-282],[18,-274]],4,"rgba(255,210,180,.28)"),n.restore()}Oe.schoolyard=(n,t)=>{Xh(n,["#8fcdf0","#d8eff8","#fdf0d0"]),Ys=101;for(let[e,i,s]of[[130,360,1],[560,310,1.2],[330,460,.8]])au(n,e,i,s);for(let e=0;e<9;e++)Ro(n,110+e*92,800,80,90,["#79a96a","#5f9460","#8fb878"],60,18);Wt(n,70,840,780,120,10,"#c9d9a8"),qh(n,t.cover,"#b3261e")};Oe.tet=(n,t)=>{Xh(n,["#9c1219","#c92a24","#e8663a"]),ve(n,460,520,250,250,"#f7c65a"),ve(n,460,520,205,205,"#fbdc8a"),Ys=111;for(let[e,i,s]of[[190,340,"#ffe27a"],[720,380,"#ffb0a0"],[660,180,"#ffe27a"],[200,150,"#fff1c0"]])for(let r=0;r<18;r++){let o=r/18*Math.PI*2,a=50+kn()*40;en(n,[[e+Math.cos(o)*14,i+Math.sin(o)*14],[e+Math.cos(o)*a*.6,i+Math.sin(o)*a*.6],[e+Math.cos(o)*a,i+Math.sin(o)*a]],3,s),ve(n,e+Math.cos(o)*(a+9),i+Math.sin(o)*(a+9),4,4,s)}for(let e=0;e<6;e++)ve(n,120+e*140,900,140,90,e%2?"#8a1a1a":"#a52620");qh(n,t.cover,"#fff0bc",262)};Oe.beach=(n,t)=>{Xh(n,["#4b4f94","#c8688c","#f59a62","#fbd27a"]),n.save(),n.shadowColor="#ffd98a",n.shadowBlur=90,ve(n,470,590,140,140,"#ffe3a0"),n.restore(),Ys=121;for(let[e,i,s]of[[110,330,1.1],[600,400,1],[380,300,.6]])au(n,e,i,s,"rgba(255,196,184,.75)");Wt(n,70,640,780,320,8,"#3e6f9c");for(let e=0;e<90;e++){let i=655+kn()*280,s=e<40?400+kn()*120:90+kn()*710;Wt(n,s,i,30+kn()*40,4,2,e<40?"rgba(255,220,140,.8)":"rgba(190,225,245,.45)")}qh(n,t.cover,"#fff3d6")};Ge.schoolyard=n=>{for(let t=60;t<1340;t+=128)for(let e=60;e<940;e+=110)Wt(n,t+3,e+3,Math.min(122,1337-t),Math.min(104,937-e),6,(t+e)%256<128?"#d9a184":"#cf9276")};Ge.tet=n=>{Wt(n,70,70,1260,860,20,"#a6201f"),Wt(n,480,70,440,860,0,"#bc2c24"),n.strokeStyle="#f0c050",n.lineWidth=8,n.strokeRect(100,100,1200,800);for(let t=160;t<880;t+=130)for(let e of[180,1220])ve(n,e,t,26,26,"#f0c050")};Ge.beach=n=>{let t=n.createLinearGradient(0,40,0,960);t.addColorStop(0,"#3e6f9c"),t.addColorStop(.42,"#7fb8c8"),t.addColorStop(.5,"#f4ead0"),t.addColorStop(.58,"#ecd09a"),t.addColorStop(1,"#dcb878"),Wt(n,50,50,1300,900,16,t),Ys=131;for(let e=0;e<900;e++)ve(n,60+kn()*1280,560+kn()*380,2,2,"rgba(140,100,50,.35)")};var Je=(n,t,e,i)=>{os[n]=[t,e],ai[n]=s=>{Ys=7+n.length*31,i(s)}};Je("school",1200,620,n=>{for(let t of[40,820])Wt(n,t,220,340,400,4,"#f4cf6e"),cn(n,[[t-20,224],[t+40,150],[t+300,150],[t+360,224]],"#b5452f");Wt(n,360,150,480,470,4,"#f8da82"),cn(n,[[330,156],[600,20],[870,156]],"#c04e34"),ve(n,600,100,34,34,"#fdf6e0"),en(n,[[600,100],[600,90],[600,76]],5,"#333"),en(n,[[600,100],[610,100],[622,104]],5,"#333");for(let t of[70,175,280,850,955,1060])for(let e of[270,440])Wt(n,t,e,74,108,30,"#7a4a30"),Wt(n,t+8,e+10,58,90,24,"#9fd0e4");for(let t of[400,520,640,760])Wt(n,t,250,50,100,24,"#9fd0e4");Wt(n,390,180,420,52,8,"#b3261e"),n.fillStyle="#ffe9a0",n.textAlign="center",n.font=`700 32px ${Ce}`,n.fillText("TRƯỜNG MẾN YÊU",600,218),Wt(n,525,420,150,200,60,"#6b3f28"),Wt(n,596,430,8,190,2,"#4a2a1a")});Je("phoenix",600,700,n=>{en(n,[[300,700],[280,520],[300,340]],46),en(n,[[290,480],[200,400],[140,300]],22),en(n,[[300,430],[400,360],[470,260]],22);for(let[t,e,i,s]of[[300,180,200,150],[130,280,120,100],[470,260,125,105],[300,320,150,90]])Ro(n,t,e,i,s,["#4e8a3c","#5f9c46"],130,15),Ro(n,t,e-20,i*.9,s*.8,["#e63a26","#f4592c","#cf2a1e"],150,12)});Je("flagpole",400,700,n=>{Wt(n,110,660,100,40,6,"#a8a29a"),Wt(n,152,40,16,640,6,"#d8d4cc"),ve(n,160,36,18,18,"#e8c45a"),n.fillStyle="#da251d",n.beginPath(),n.moveTo(168,60),n.bezierCurveTo(240,30,300,96,390,62),n.lineTo(390,212),n.bezierCurveTo(300,246,240,180,168,210),n.fill();let t=[];for(let e=0;e<10;e++){let i=-Math.PI/2+e*Math.PI/5,s=e%2?20:50;t.push([278+Math.cos(i)*s,137+Math.sin(i)*s])}cn(n,t,"#ffde00")});Je("flowerbed",700,220,n=>{Wt(n,20,150,660,70,12,"#a8603c"),Ro(n,350,130,320,40,["#4e8a3c","#6aa84e"],260,14);for(let t=60;t<660;t+=54){let e=80+kn()*55,i=["#f2527a","#ffd23c","#fff","#ff8a3c"][(t/54|0)%4];for(let s=0;s<5;s++)ve(n,t+Math.cos(s*1.26)*14,e+Math.sin(s*1.26)*14,12,12,i);ve(n,t,e,9,9,"#e8a020")}});Je("bench",500,260,n=>{for(let t of[70,410])Wt(n,t,120,22,140,4,"#333a40");for(let t of[30,80,150])Wt(n,30,t,440,34,8,"#a86a38")});Je("bike",600,420,n=>{n.lineWidth=14;for(let t of[130,470])n.strokeStyle="#2c3038",n.beginPath(),n.arc(t,300,108,0,Math.PI*2),n.stroke(),ve(n,t,300,14,14,"#888");for(let t of[[[130,300],[230,170],[300,300]],[[130,300],[215,300],[300,300]],[[300,300],[370,190],[420,170]],[[230,170],[300,180],[400,180]],[[470,300],[440,230],[405,120]]])en(n,t,12,"#2f8f8a");Wt(n,195,150,80,22,10,"#4a2a1a"),Wt(n,415,130,130,80,8,"#c8924c"),Ro(n,480,115,70,40,["#f2527a","#fff","#ffd23c","#6aa84e"],60,13)});Je("pupils",600,500,n=>{Zs(n,130,495,1.5,"#fbfbf8","#243a66","#da251d"),Zs(n,310,495,1.65,"#fbfbf8","#243a66","#da251d"),Zs(n,480,495,1.4,"#fbfbf8","#243a66","#da251d")});Je("house",900,700,n=>{Wt(n,110,300,680,400,4,"#f6d9a0"),cn(n,[[20,320],[190,130],[710,130],[880,320]],"#a43a28");for(let t=90;t<850;t+=46)ve(n,t,312,25,22,"#7e2a1e");Wt(n,230,100,440,40,18,"#7e2a1e"),cn(n,[[20,320],[0,270],[70,285]],"#7e2a1e"),cn(n,[[880,320],[900,270],[830,285]],"#7e2a1e");for(let t of[140,270,600,730])Wt(n,t,330,34,370,6,"#8a2418");Wt(n,345,420,210,280,6,"#6b2014"),Wt(n,446,430,8,270,2,"#f0c050");for(let t of[425,475])ve(n,t,575,11,11,"#f0c050");Wt(n,300,345,300,62,6,"#c8201c"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 38px ${Ce}`,n.fillText("Phúc · Lộc · Thọ",450,389);for(let t of[180,640]){Wt(n,t,440,80,130,4,"#8a2418");for(let e=1;e<4;e++)Wt(n,t+e*20-3,448,6,114,2,"#f6d9a0")}});function lu(n,t,e){en(n,[[260,590],[230,430],[300,320]],34);let i=[[[300,320],[250,200],[120,150]],[[295,340],[380,250],[440,110]],[[270,410],[160,330],[60,330]],[[285,370],[400,380],[480,300]],[[290,320],[290,180],[250,60]]];for(let s of i)en(n,s,14);for(let[s,r,o]of i)for(let a=0;a<22;a++){let l=.25+a/22*.75,c=(1-l)**2*s[0]+2*(1-l)*l*r[0]+l*l*o[0]+kn()*56-28,h=(1-l)**2*s[1]+2*(1-l)*l*r[1]+l*l*o[1]+kn()*56-28;for(let f=0;f<5;f++)ve(n,c+Math.cos(f*1.26)*10,h+Math.sin(f*1.26)*10,9,9,t[a%t.length]);ve(n,c,h,5,5,e)}cn(n,[[170,590],[350,590],[325,698],[195,698]],"#2a5a8a"),Wt(n,160,580,200,28,8,"#3a74a8")}Je("peach",520,700,n=>lu(n,["#f48fb1","#f8bbd0","#ec6f98"],"#c2185b"));Je("apricot",520,700,n=>lu(n,["#ffd21f","#ffe45c","#f9b800"],"#c96a00"));Je("lanterns",300,460,n=>{for(let[t,e,i]of[[90,170,1],[215,280,.85]]){Wt(n,t-2,0,4,e-60*i,2,"#6a4a2a"),ve(n,t,e,72*i,62*i,"#d81f1f");for(let s of[50,26])n.strokeStyle="#f0a030",n.lineWidth=3,n.beginPath(),n.ellipse(t,e,s*i,62*i,0,0,Math.PI*2),n.stroke();for(let s of[-70,56])Wt(n,t-30*i,e+s*i,60*i,16*i,4,"#f0c050");for(let s=-3;s<=3;s++)Wt(n,t+s*7*i,e+72*i,3,60*i,1,"#f0c050")}});Je("banhchung",460,340,n=>{for(let[t,e]of[[40,220],[230,220],[135,105]]){Wt(n,t,e,185,115,10,"#3f7a34"),Wt(n,t+12,e+10,161,18,6,"#58994a");for(let i of[55,120])Wt(n,t+i,e,10,115,2,"#e8d8a0");Wt(n,t,e+55,185,10,2,"#e8d8a0")}Wt(n,190,60,75,55,8,"#c8201c")});Je("melon",420,300,n=>{Wt(n,60,240,300,56,12,"#8a2418"),ve(n,210,150,150,110,"#1f6b34");for(let t of[110,62,18])n.strokeStyle="#3f9a50",n.lineWidth=12,n.beginPath(),n.ellipse(210,150,t,104,0,0,Math.PI*2),n.stroke();cn(n,[[210,100],[262,150],[210,200],[158,150]],"#c8201c"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 44px ${Ce}`,n.fillText("Lộc",210,166)});Je("firecrackers",220,640,n=>{Wt(n,106,0,8,520,3,"#6a4a2a");for(let t=70;t<510;t+=36)for(let e of[-1,1])n.save(),n.translate(110,t),n.rotate(e*.7),Wt(n,e>0?6:-76,-13,70,26,8,"#d81f1f"),Wt(n,e>0?62:-76,-13,14,26,4,"#f0c050"),n.restore();ve(n,110,565,66,66,"#d81f1f"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 70px ${Ce}`,n.fillText("Tết",110,590)});function cu(n,t){Wt(n,20,10,140,580,10,"#c8201c"),n.strokeStyle="#f0c050",n.lineWidth=6,n.strokeRect(32,22,116,556),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 54px ${Ce}`,t.split(" ").forEach((e,i)=>n.fillText(e,90,100+i*92))}Je("coupletLeft",180,600,n=>cu(n,"Tết đến gia đình sum họp"));Je("coupletRight",180,600,n=>cu(n,"Xuân về con cháu bình an"));Je("tetKids",460,500,n=>{Zs(n,140,495,1.6,"#d81f1f","#fbe3b0","#f0c050"),Zs(n,320,495,1.45,"#f0b020","#b3261e","#d81f1f")});Je("wave",1400,240,n=>{n.fillStyle="#4f93b8",n.beginPath(),n.moveTo(0,240),n.lineTo(0,130);for(let t=0;t<1400;t+=175)n.bezierCurveTo(t+50,40,t+125,40,t+175,130);n.lineTo(1400,240),n.fill();for(let t=0;t<1400;t+=175)en(n,[[t+40,85],[t+88,40],[t+136,85]],14,"#e8f8ff"),en(n,[[t+60,175],[t+100,145],[t+150,178]],8,"#8cc4dc")});Je("lighthouse",360,700,n=>{ve(n,180,690,175,70,"#6a5a58"),cn(n,[[110,650],[140,190],[220,190],[250,650]],"#faf4e8");for(let t of[260,400,540])cn(n,[[135-(t-190)*.065,t],[225+(t-190)*.065,t],[229+(t-190)*.065,t+62],[131-(t-190)*.065,t+62]],"#d23a2e");Wt(n,120,172,120,24,6,"#333a48"),Wt(n,140,100,80,74,6,"#ffe27a"),Wt(n,177,100,6,74,1,"#333a48"),cn(n,[[125,104],[180,40],[235,104]],"#d23a2e")});Je("boat",520,480,n=>{Wt(n,252,40,12,340,4,"#6b3f28"),cn(n,[[270,50],[270,350],[480,350]],"#fbf3e2"),cn(n,[[246,90],[246,350],[80,350]],"#f2825a"),cn(n,[[262,34],[330,54],[262,76]],"#d23a2e"),cn(n,[[40,372],[490,372],[420,460],[120,460]],"#8a4a2c"),Wt(n,40,372,450,20,6,"#c8844c")});Je("palm",560,700,n=>{en(n,[[230,700],[330,460],[280,230]],42,"#8a5a34");for(let t=660;t>270;t-=42)en(n,[[245+(660-t)*.12,t],[270+(660-t)*.08,t+10],[300+(660-t)*.05,t]],5,"#6a4224");for(let[t,e,i,s]of[[150,80,40,260],[160,190,70,400],[240,40,150,70],[360,40,470,90],[440,140,540,290],[390,230,450,420]])n.fillStyle="#2f7a4a",n.beginPath(),n.moveTo(280,225),n.quadraticCurveTo(t,e,i,s),n.quadraticCurveTo(t+20,e+90,280,245),n.fill(),en(n,[[280,232],[t+10,e+38],[i,s]],5,"#56a066");for(let[t,e]of[[255,258],[305,262],[282,285]])ve(n,t,e,28,30,"#7a4a28")});Je("umbrella",480,460,n=>{Wt(n,232,120,14,340,4,"#8a5a34");let t=["#ef5a5a","#fff4dc"];for(let e=0;e<6;e++)n.fillStyle=t[e%2],n.beginPath(),n.moveTo(240,40),n.lineTo(20+e*73.3,200),n.quadraticCurveTo(57+e*73.3,160,93.3+e*73.3,200),n.fill();Wt(n,90,420,300,34,8,"#3fa8a0")});Je("shells",560,200,n=>{let t=[];for(let e=0;e<10;e++){let i=-Math.PI/2+e*Math.PI/5,s=e%2?34:85;t.push([110+Math.cos(i)*s,120+Math.sin(i)*s])}cn(n,t,"#f08a4a");for(let[e,i,s]of[[300,1,"#f8c8c0"],[440,.75,"#fbe8c8"]]){n.fillStyle=s,n.beginPath(),n.arc(e,195,90*i,Math.PI,0),n.fill();for(let r=1;r<6;r++)en(n,[[e,195],[e,190],[e-Math.cos(r*Math.PI/6)*82*i,195-Math.sin(r*Math.PI/6)*82*i]],4,"#d8988c")}});Je("couple",420,500,n=>{Zs(n,140,495,1.65,"#fbfbf8","#3a5a8a"),Zs(n,280,495,1.5,"#ef6f8f","#ef6f8f")});Je("gulls",500,200,n=>{for(let[t,e,i]of[[100,120,1],[270,60,1.25],[420,130,.8]])en(n,[[t-60*i,e],[t-28*i,e-40*i],[t,e]],10*i,"#fdfdfd"),en(n,[[t,e],[t+28*i,e-40*i],[t+60*i,e]],10*i,"#fdfdfd")});var Js=5,an=()=>(Js=Js*16807%2147483647)/2147483647;function Xe(n,t,e,i){if(Array.isArray(e)){let[s,r,o,a]=i,l=n.createLinearGradient(s,r,o,a);e.forEach((c,h)=>l.addColorStop(h/(e.length-1),c)),n.fillStyle=l}else n.fillStyle=e;n.fill(new Path2D(t))}function Ee(n,t,e,i){n.strokeStyle=e,n.lineWidth=i,n.lineCap="round",n.stroke(new Path2D(t))}function $e(n,t,e,i,s,r,o=0){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fill()}function Po(n,t,e,i,s){let r=n.createRadialGradient(t,e,0,t,e,i);r.addColorStop(0,s),r.addColorStop(1,s.replace(/[\d.]+\)$/,"0)")),n.fillStyle=r,n.fillRect(t-i,e-i,i*2,i*2)}function rl(n,t,e,i,s,r,o,a){n.save(),n.translate(t,e),n.rotate(r);let l=n.createLinearGradient(0,0,0,-i);l.addColorStop(0,o),l.addColorStop(1,a),n.fillStyle=l,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-s,-i*.25,-s*.8,-i*.8,0,-i),n.bezierCurveTo(s*.8,-i*.8,s,-i*.25,0,0),n.fill(),n.strokeStyle="rgba(190,60,100,.28)",n.lineWidth=1;for(let c of[-.35,0,.35])n.beginPath(),n.moveTo(0,-4),n.quadraticCurveTo(c*s,-i*.5,c*s*.35,-i*.86),n.stroke();n.restore()}function $h(n,t,e,i,s,r="#5d8a48"){n.save(),n.translate(t,e),n.rotate(s);let o=n.createLinearGradient(-i*.3,0,i*.3,-i);o.addColorStop(0,Mn(r,"dark",.3)),o.addColorStop(1,Mn(r,"light",.3)),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(-i*.42,-i*.55,0,-i),n.quadraticCurveTo(i*.42,-i*.55,0,0),n.fill(),n.strokeStyle="rgba(240,250,210,.5)",n.lineWidth=1.2,n.beginPath(),n.moveTo(0,-3),n.quadraticCurveTo(i*.05,-i*.5,0,-i*.88),n.stroke(),n.restore()}function ol(n,t,e,i){for(let s of[-1.45,1.45,-1.05,1.05])rl(n,t,e+12*i,78*i,25*i,s,"#fbe3ea","#e0668f");for(let s of[-.72,.72,-.2,.2])rl(n,t,e+8*i,92*i,27*i,s,"#fff0f2","#ea7ba2");$e(n,t,e-20*i,22*i,12*i,"#e9c23c");for(let s=0;s<18;s++)$e(n,t+(an()-.5)*46*i,e-26*i+(an()-.5)*16*i,2.6*i,2.6*i,"#fff0a0");for(let s of[-.95,.95])rl(n,t+s*8*i,e+14*i,62*i,25*i,s,"#fff6f6","#ee8fb0");rl(n,t,e+18*i,54*i,28*i,0,"#fffaf8","#f2a0bc")}function Sg(n,t,e,i){$e(n,t,e,i,i,"#8e1330");for(let s=0;s<4;s++){let r=i*(1-s*.22),o=6-s;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+s*.7,c=t+Math.cos(l)*r*.45,h=e+Math.sin(l)*r*.45,f=n.createRadialGradient(t,e,r*.1,c,h,r*.75);f.addColorStop(0,"#90152f"),f.addColorStop(1,["#d12f4c","#de4560","#ea6178","#f48896"][s]),$e(n,c,h,r*.55,r*.45,f,l+Math.PI/2),n.strokeStyle="rgba(255,210,215,.55)",n.lineWidth=Math.max(1,i*.035),n.beginPath(),n.ellipse(c,h,r*.55,r*.45,l+Math.PI/2,l-2.4,l-.7),n.stroke()}}$e(n,t,e,i*.13,i*.11,"#8e1330")}function Eg(n,t,e,i,s){let r=i-e,o=`M ${t-s*.28} ${e} C ${t-s*.18} ${e+r*.2} ${t-s*.62} ${e+r*.42} ${t-s*.46} ${e+r*.74} C ${t-s*.4} ${e+r*.9} ${t-s*.28} ${i} ${t-s*.24} ${i} L ${t+s*.24} ${i} C ${t+s*.28} ${i} ${t+s*.4} ${e+r*.9} ${t+s*.46} ${e+r*.74} C ${t+s*.62} ${e+r*.42} ${t+s*.18} ${e+r*.2} ${t+s*.28} ${e} Z`;Xe(n,o,["#b9c8cc","#ffffff","#f2efe6","#c3beb2"],[t-s/2,0,t+s/2,0]);for(let a of[.46,.8])Ee(n,`M ${t-s*.43} ${e+r*a} Q ${t} ${e+r*(a+.07)} ${t+s*.43} ${e+r*a}`,"#d4af5a",4);for(let a=-2;a<=2;a++)for(let l=0;l<5;l++)$e(n,t+a*s*.14+Math.cos(l*1.26)*6,e+r*.63+Math.sin(l*1.26)*6,4.5,4.5,"#5f89b8");$e(n,t,e,s*.3,8,"#d9c48c"),Ee(n,`M ${t-s*.28} ${e+r*.3} Q ${t-s*.38} ${e+r*.55} ${t-s*.28} ${e+r*.82}`,"rgba(255,255,255,.9)",7)}ai.vase=n=>{Js=41;for(let[t,e]of[[80,190],[320,205],[130,105],[275,115],[200,170]])Ee(n,`M 200 372 Q ${(t+200)/2} ${e+130} ${t} ${e+12}`,"#5b7d3e",6);for(let[t,e,i,s]of[[165,330,-1.1,110],[235,330,1.1,115],[180,300,-.5,100],[225,295,.55,105],[200,330,.05,150]])$h(n,t,e,s,i);for(let[t,e,i]of[[130,105,.8],[275,115,.85],[80,190,.72],[320,205,.7],[200,170,1.05]])ol(n,t,e,i);Eg(n,200,342,496,190)};ai.lotus=n=>{Js=43;for(let[t,e,i]of[[200,455,190],[90,430,95],[315,440,90]]){let s=n.createRadialGradient(t,e-8,4,t,e,i);s.addColorStop(0,"#7db572"),s.addColorStop(1,"#256048"),$e(n,t,e,i,i*.22,s);for(let r=0;r<11;r++)Ee(n,`M ${t} ${e} L ${t+Math.cos(r*.57)*i*.92} ${e+Math.sin(r*.57)*i*.2}`,"rgba(220,245,200,.4)",1.5)}Ee(n,"M 200 455 Q 188 370 200 285","#4f7a3a",9),Ee(n,"M 190 455 Q 110 420 92 345","#4f7a3a",7),Ee(n,"M 212 455 Q 300 420 318 335","#4f7a3a",7),ol(n,200,262,1.7),ol(n,92,335,.82),ol(n,318,325,.95)};ai.roses=n=>{Js=47;let t=[[105,165],[200,92],[297,152],[150,238],[255,232],[82,265],[322,262],[205,172]];for(let[e,i]of t)Ee(n,`M 200 372 Q ${(e+200)/2} ${i+80} ${e} ${i}`,"#4f7a3a",6);for(let e=0;e<42;e++)$h(n,200+(an()-.5)*250,190+an()*160,38+an()*22,(an()-.5)*3.6);for(let[e,i]of t)Sg(n,e,i,40+an()*7);for(let e=0;e<40;e++)$e(n,200+(an()-.5)*300,90+an()*220,4,4,"#fffaf0");Xe(n,"M 115 345 L 285 345 L 232 498 L 168 498 Z",["#e8cfa8","#fff3de","#d8b88c"],[115,0,285,0]),Xe(n,"M 115 345 L 160 345 L 190 498 L 168 498 Z","rgba(160,100,60,.18)"),Xe(n,"M 148 398 L 252 398 L 246 420 L 154 420 Z","#b32a40"),Xe(n,"M 200 409 C 150 375 140 440 200 413 C 260 440 250 375 200 409 Z","#c9354c"),Ee(n,"M 195 412 L 176 458 M 205 412 L 226 452","#b32a40",8)};ai.books=n=>{[["#8a2f3b",438,36,262],["#2f5d7c",404,252,244],["#3f7a4a",372,32,232],["#c08a2c",340,56,210]].forEach(([e,i,s,r],o)=>{let a=o===1?48:s,l=o===1?244:r;Xe(n,`M ${a} ${i} h ${l} q 8 17 0 34 h ${-l} q -12 -17 0 -34 Z`,[Mn(e,"light",.3),e,Mn(e,"dark",.35)],[0,i,0,i+34]),Xe(n,`M ${a+20} ${i+6} h ${l-24} v 22 h ${-(l-24)} Z`,["#fff8e6","#e8d9b0"],[0,i,0,i+30]);for(let c=i+10;c<i+28;c+=4)Ee(n,`M ${a+22} ${c} h ${l-30}`,"rgba(150,120,70,.35)",1);Ee(n,`M ${a+8} ${i+4} v 26 M ${a+15} ${i+4} v 26`,"#e8c45a",3)}),Xe(n,"M 290 496 q 0 -18 47 -18 q 47 0 47 18 Z",["#c89048","#6a4220"],[290,0,384,0]),Xe(n,"M 330 480 h 14 v -42 h -14 Z","#8a5a2c");let t=n.createRadialGradient(312,325,8,337,355,74);t.addColorStop(0,"#b9e6f4"),t.addColorStop(.55,"#3f9cc8"),t.addColorStop(1,"#14486e"),$e(n,337,355,62,62,t),Xe(n,"M 296 322 q 22 -26 46 -14 q 4 18 -16 22 q 12 14 -6 24 q -26 2 -24 -32 Z","#7cb264"),Xe(n,"M 348 354 q 26 -10 38 8 q -6 30 -26 40 q -18 -14 -12 -48 Z","#8cbc66"),Ee(n,"M 275 355 Q 337 380 399 355 M 337 293 Q 305 355 337 417","rgba(255,255,255,.4)",1.5),Ee(n,"M 382 308 A 66 66 0 0 1 337 421","#c99c40",7),$e(n,312,328,15,9,"rgba(255,255,255,.6)",-.7),$e(n,150,318,24,22,"#c8303c"),$e(n,142,310,8,6,"rgba(255,220,210,.8)",-.6),Ee(n,"M 150 298 q 4 -14 14 -18","#5a3a20",4),$h(n,156,294,24,1.2)};os.figure=[400,700];ai.figure=n=>{let t=["#4a2c24","#2a1714","#1c0f10"],e=["#ffe3cf","#f6cbb0"],i=["#ffffff","#fdf8f2","#e4dbe6"];Xe(n,"M 205 42 C 142 38 126 100 132 158 C 136 220 108 270 130 320 C 150 342 176 318 182 296 L 250 250 C 282 214 272 160 272 130 C 272 76 250 44 205 42 Z",t,[130,40,280,320]),Xe(n,"M 168 470 C 150 540 134 600 128 650 L 196 658 L 204 520 L 222 656 L 286 646 C 272 590 258 520 240 468 Z",["#ffffff","#d9d2e0"],[128,0,290,0]);for(let s of[160,248])Xe(n,`M ${s-18} 654 q 20 -8 36 2 q 8 18 -4 22 h -30 q -12 -8 -2 -24 Z`,["#fbf0dc","#c9a878"],[s-20,650,s+20,680]);Xe(n,"M 188 188 L 218 188 L 220 214 L 238 224 C 258 232 262 262 252 292 C 242 318 236 330 238 352 C 244 400 272 470 296 598 C 244 624 160 626 106 600 C 132 478 164 404 168 352 C 168 328 158 316 152 290 C 144 258 150 232 170 224 L 188 214 Z",i,[110,200,300,610]),Ee(n,"M 204 224 Q 232 244 242 272","#e7c978",3),Ee(n,"M 188 214 Q 204 222 218 214","#d9c48c",5);for(let s of["M 178 346 Q 172 440 134 590","M 224 348 Q 240 450 270 588","M 204 410 Q 196 470 192 520","M 170 340 Q 204 356 238 342"])Ee(n,s,"rgba(150,130,175,.3)",5);for(let[s,r]of[[145,570],[165,548],[132,596],[258,576],[275,592],[246,550]]){for(let o=0;o<5;o++)$e(n,s+Math.cos(o*1.26)*7,r+Math.sin(o*1.26)*7,5,5,"rgba(236,140,170,.75)");$e(n,s,r,3.5,3.5,"#e8b84a")}Ee(n,"M 62 78 L 124 242","#9a6a34",7),Ee(n,"M 62 78 L 70 99","#f3ead4",8),Xe(n,"M 170 228 C 142 240 126 268 108 250 L 108 228 C 118 220 134 226 142 232 C 152 218 164 216 176 220 Z",i,[108,220,176,260]),Ee(n,"M 168 234 Q 140 262 112 246","rgba(150,130,175,.35)",4),$e(n,112,236,12,14,e[1],-.4),Xe(n,"M 236 226 C 262 244 276 288 272 322 C 268 342 240 338 212 330 L 214 308 C 232 308 246 310 248 304 C 246 280 238 262 226 250 Z",i,[212,230,276,340]),Xe(n,"M 160 282 L 236 268 L 248 326 L 172 342 Z",["#a8455a","#6e2238"],[160,270,248,340]),Xe(n,"M 168 288 L 230 277 L 239 319 L 177 331 Z","rgba(255,230,200,.18)"),Ee(n,"M 172 342 L 248 326","#f6ecd2",6),$e(n,214,322,17,11,e[0],-.2);for(let s=0;s<3;s++)Ee(n,`M ${200+s*6} ${316+s*5} h -14`,e[1],5);Xe(n,"M 190 172 h 28 v 34 q -14 10 -28 0 Z",e[1]),Xe(n,"M 204 66 C 170 66 160 94 162 124 C 164 158 186 188 205 190 C 226 188 248 160 248 124 C 248 90 238 66 204 66 Z",e,[170,70,250,190]),Po(n,180,146,17,"rgba(240,110,110,.45)"),Po(n,230,146,17,"rgba(240,110,110,.45)");for(let s of[186,224])$e(n,s,128,9,6.5,"#fff"),$e(n,s,129,5.5,6,"#4a2a20"),$e(n,s+2,126,2,2,"#fff"),Ee(n,`M ${s-11} 124 Q ${s} 116 ${s+11} 123`,"#2a1410",3),Ee(n,`M ${s-11} 111 Q ${s} 105 ${s+11} 110`,"#5a3428",2.5);Ee(n,"M 204 134 q -4 14 3 17","rgba(180,110,90,.7)",2.5),Xe(n,"M 190 163 q 8 -6 15 -1 q 7 -5 15 1 q -6 13 -15 13 q -9 0 -15 -13 Z",["#e2606c","#b83a50"],[0,160,0,176]),Ee(n,"M 192 163 q 13 5 26 0","#8e2438",1.5),Xe(n,"M 204 52 C 164 54 150 94 156 150 C 162 124 170 108 178 100 C 200 98 222 86 232 68 C 236 90 246 104 254 118 C 262 160 258 196 272 226 C 280 160 276 56 204 52 Z",t,[160,50,272,200]),Xe(n,"M 160 120 C 146 170 158 220 140 276 C 168 262 176 226 172 196 C 164 170 162 150 166 128 Z",t,[140,120,180,270]),Ee(n,"M 190 64 Q 164 84 164 120 M 214 60 Q 244 74 250 108","rgba(255,205,170,.28)",4);for(let s=0;s<5;s++)$e(n,246+Math.cos(s*1.26)*10,84+Math.sin(s*1.26)*10,8,8,"#fff4f6");$e(n,246,84,6,6,"#f0b83c")};function Qi(n,t,e,i,s,r,o){let a=n.createLinearGradient(t,e,t,e+s);a.addColorStop(0,r),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(t,e,i,s);for(let l=0;l<i*s/900;l++)n.fillStyle=an()>.5?"rgba(70,35,10,.16)":"rgba(255,225,180,.14)",n.fillRect(t+an()*Math.max(1,i-40),e+an()*s,Math.min(i,20+an()*40),1.5)}Oe.teacher=(n,t)=>{Js=53;let e=n.createLinearGradient(0,70,0,960);e.addColorStop(0,"#fdf6e8"),e.addColorStop(1,"#f1e0c2"),n.fillStyle=e,n.fillRect(70,70,790,890),Qi(n,70,720,790,240,"#d8ac78","#b88450");for(let r=150;r<860;r+=90)Ee(n,`M ${r} 728 v 230`,"rgba(110,70,30,.35)",3);Qi(n,70,708,790,22,"#a8703e","#7c4c26"),Qi(n,84,226,220,440,"#c08a52","#8a5a30");let i=n.createLinearGradient(0,240,0,650);i.addColorStop(0,"#9fd4ee"),i.addColorStop(1,"#fdeccb"),n.fillStyle=i,n.fillRect(100,242,188,408),n.save(),n.beginPath(),n.rect(100,242,188,408),n.clip(),Po(n,240,300,150,"rgba(255,240,190,.9)"),Ee(n,"M 288 640 Q 230 520 190 380 M 238 500 Q 170 460 124 470","#7a4a2c",9);for(let r=0;r<520;r++){let o=[[190,380],[124,470],[250,470],[170,580],[260,590],[130,620]][r%6],a=o[0]+(an()-.5)*100,l=o[1]+(an()-.5)*80;$e(n,a,l,4+an()*6,3+an()*4,["#e23a2c","#f2643a","#6f9c4e","#c9281e","#8cb860"][r%5],an()*3)}Xe(n,"M 100 242 L 188 242 L 100 420 Z","rgba(255,255,255,.22)"),n.restore(),Qi(n,189,242,10,408,"#c08a52","#8a5a30"),Qi(n,100,440,188,10,"#c08a52","#8a5a30"),Qi(n,72,656,244,24,"#d09a60","#8a5a30"),Xe(n,"M 72 214 C 150 220 130 330 88 380 C 120 470 96 560 78 650 L 72 650 Z",["#e8869a","#f7b8c4"],[72,0,130,0]),n.save(),n.shadowColor="rgba(80,45,20,.4)",n.shadowBlur=22,n.shadowOffsetY=12,Qi(n,322,246,540,372,"#c8925a","#86542a"),n.restore();let s=n.createLinearGradient(342,266,842,598);s.addColorStop(0,"#2f6650"),s.addColorStop(.5,"#1f4c3c"),s.addColorStop(1,"#163a2e"),n.fillStyle=s,n.fillRect(342,266,500,332);for(let r=0;r<26;r++)Po(n,360+an()*460,290+an()*290,20+an()*50,"rgba(255,255,255,.05)");n.textAlign="center",n.fillStyle="#fdf6dc",Fi(n,t.cover,592,352,460,52,Ce,"italic 700"),Ee(n,"M 470 374 Q 592 392 714 372","#f4d675",3),n.font=`italic 400 22px ${Ce}`,n.fillStyle="#e9f2e4",n.fillText("“Một chữ cũng là thầy, nửa chữ cũng là thầy”",592,428),n.font=`500 20px ${uf}`,n.fillText("Chào mừng ngày Nhà giáo Việt Nam 20-11",592,474);for(let[r,o,a]of[[390,545,1],[795,540,.8]])for(let l=0;l<5;l++)$e(n,r+Math.cos(l*1.26)*17*a,o+Math.sin(l*1.26)*17*a,14*a,9*a,"rgba(255,190,200,.55)",l*1.26);Qi(n,330,614,524,16,"#d8a468","#8a5a30");for(let[r,o]of[[380,"#fff"],[430,"#ffd84a"],[470,"#ff9aa8"]])n.fillStyle=o,n.fillRect(r,606,32,8);$e(n,200,150,52,52,"#9a6636"),$e(n,200,150,42,42,"#fffaf0"),Ee(n,"M 200 150 v -28 M 200 150 l 20 10","#4a2a1a",5),Xe(n,"M 690 238 l 34 -26 l 6 18 l 30 -30 l -10 34 l 26 4 Z",["#f6d67a","#c8982c"],[690,200,780,240]),Po(n,120,120,420,"rgba(255,236,180,.35)")};Ge.teacher=n=>{Js=57,Qi(n,60,60,1280,880,"#f0d8b0","#e2c08c");for(let t=60;t<=940;t+=80){Ee(n,`M 60 ${t} H 1340`,"rgba(130,90,45,.35)",2.5);for(let e=60+t/80%3*140;e<1340;e+=420)Ee(n,`M ${e} ${t} v ${Math.min(80,940-t)}`,"rgba(130,90,45,.35)",2)}n.strokeStyle="#d4b26a",n.lineWidth=6,n.strokeRect(78,78,1244,844)};var Ss=3,ie=()=>(Ss=Ss*16807%2147483647)/2147483647,Te=(n,t,e,i)=>{os[n]=[t,e],ai[n]=s=>{Ss=13+n.length*91,s.lineJoin=s.lineCap="round",i(s,t,e),/^(dl|ho)[A-Z]/.test(n)&&Tg(s,t,e)}};function Tg(n,t,e){let i=new Path2D;i.rect(40,0,t-80,e);for(let s=e-20,r=0;s>-40;s-=46,r++){let o=r===0?26:r===1?8:0;i.ellipse(42+o,s,38,32,0,0,Math.PI*2),i.closePath(),i.ellipse(t-42-o,s,38,32,0,0,Math.PI*2),i.closePath()}n.globalCompositeOperation="destination-in",n.fillStyle="#000",n.fill(i,"nonzero"),n.globalCompositeOperation="source-over"}var wg="rgba(52,34,40,.75)";function Y(n,t,e,i=1.6,s=wg){let r=typeof t=="string"?new Path2D(t):t;e&&(n.fillStyle=e,n.fill(r)),i&&(n.strokeStyle=s,n.lineWidth=i,n.stroke(r))}function It(n,t,e,...i){let s=n.createLinearGradient(0,t,0,e);return i.forEach((r,o)=>s.addColorStop(o/(i.length-1),r)),s}function Ut(n,t,e,i,s,r,o=0){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fill()}function Gr(n,t,e,i,s=0){let r=[["#2f6b45","#163f2e"],["#3f7d4a","#1d4a33"],["#55904e","#28583a"]][s%3];n.fillStyle="#5a3a24",n.fillRect(t-i*.03,e-i*.12,i*.06,i*.12);for(let o=0;o<6;o++){let a=e-i*(.08+o*.145),l=i*(.24-o*.034),c=new Path2D;c.moveTo(t,a-i*.24);for(let f=1;f<=4;f++)c.lineTo(t+l*(f/4)+(f%2?2:-2),a-i*.24+i*.24*(f/4));for(let f=6;f>=0;f--)c.lineTo(t-l+l*2*f/6,a+(f%2?-i*.025:i*.02));c.closePath();let h=n.createLinearGradient(t-l,0,t+l,0);h.addColorStop(0,Mn(r[0],"light",.25)),h.addColorStop(.5,r[0]),h.addColorStop(1,r[1]),Y(n,c,h,.9)}}function nn(n,t,e,i,s,r,o,a){for(let l=0;l<o;l++){let c=ie()*6.28,h=Math.sqrt(ie()),f=t+Math.cos(c)*i*h,u=e+Math.sin(c)*s*h,p=a*(.6+ie()*.7),_=r[l%r.length];for(let g=0;g<5;g++)Ut(n,f+Math.cos(g*1.256)*p*.55,u+Math.sin(g*1.256)*p*.55,p*.5,p*.5,g>2?Mn(_,"dark",.12):_);Ut(n,f,u,p*.26,p*.26,"#ffe27a")}}function al(n,t,e,i,s){Ut(n,t,e,i,i*.92,Mn(s,"dark",.4));for(let r=0;r<26;r++){let o=ie()*6.28,a=Math.sqrt(ie())*i*.86,l=t+Math.cos(o)*a,c=e+Math.sin(o)*a*.92,h=i*.2,f=Mn(s,a<i*.5&&c<e?"light":"dark",ie()*.35);for(let u=0;u<4;u++)Ut(n,l+Math.cos(u*1.57)*h*.6,c+Math.sin(u*1.57)*h*.6,h*.55,h*.55,f);Ut(n,l,c,h*.2,h*.2,"#fff6d0")}}function qn(n,t,e,i,s,r,o=13){for(let a=0;a<r;a++){let l=ie()*6.28,c=Math.sqrt(ie());Ut(n,t+Math.cos(l)*i*c,e+Math.sin(l)*s*c,o*(.6+ie()*.6),o*.36,["#3c7a3e","#57994a","#79b45a","#2c6038"][a%4],ie()*6.28)}}function ll(n,t,e,i,s){let r=new Path2D;r.moveTo(6,t);let o=6,a=e(0);r.lineTo(o,a);for(let l=1;l<=i;l++){let c=6+(n-12)*l/i,h=e(l/i);r.bezierCurveTo(o+(c-o)*.05,Math.min(a,h)-s,c-(c-o)*.05,Math.min(a,h)-s,c,h),o=c,a=h}return r.lineTo(n-6,t),r.closePath(),r}Te("dlSky",1400,680,(n,t,e)=>{let i=ll(t,e,s=>250-Math.sin(s*Math.PI)*175,15,46);n.save(),n.clip(i),n.fillStyle=It(n,0,e,"#4f9fe0","#a8d8f4","#fdf0d0","#f6d8b0"),n.fillRect(0,0,t,e);for(let[s,r,o]of[[180,190,1.2],[420,90,1],[760,70,1.3],[1080,130,1.1],[1260,230,1],[620,180,.8]]){for(let[a,l,c]of[[0,0,42],[46,-20,50],[96,-4,42],[48,14,46]])Ut(n,s+a*o,r+l*o,c*o,c*.62*o,"rgba(255,255,255,.92)");Ut(n,s+46*o,r+24*o,70*o,14*o,"rgba(150,180,215,.35)")}Y(n,"M0 400 C120 330 220 300 320 340 C440 220 540 160 640 250 C700 300 730 250 800 190 C900 110 1000 250 1080 290 C1200 260 1320 330 1400 350 L1400 680 L0 680Z",It(n,130,520,"#6a88b8","#7fa8a0","#8ab87a"),1.5),Y(n,"M0 450 C200 380 360 420 520 390 C700 330 900 360 1060 400 C1200 380 1300 400 1400 430 L1400 680 L0 680Z",It(n,360,600,"#8fbf6a","#4f8f4e"),1.5);for(let s=0;s<150;s++)Gr(n,ie()*1400,440+ie()*110,34+ie()*34,s);n.font=`900 66px ${Ce}`,n.textAlign="center",n.lineWidth=9,n.strokeStyle="#35603c",n.strokeText("LANGBIANG",1e3,300),n.fillStyle="#fffdf4",n.fillText("LANGBIANG",1e3,300),n.restore()});Te("dlHills",1400,520,(n,t,e)=>{let i=ll(t,e,r=>250-Math.abs(r-.5)*330,13,26);n.save(),n.clip(i),n.fillStyle=It(n,60,e,"#a9cf6c","#6ba651","#3c7a42"),n.fillRect(0,0,t,e);for(let r=0;r<16;r++)n.strokeStyle=r%2?"rgba(40,96,52,.55)":"rgba(205,232,130,.6)",n.lineWidth=7,n.beginPath(),n.moveTo(-20,300+r*20),n.bezierCurveTo(350,180+r*22,900,380+r*14,1420,220+r*20),n.stroke();for(let r=0;r<46;r++){let o=r%2;Gr(n,o?ie()*420:1e3+ie()*400,330+ie()*180,90+ie()*80,r)}n.restore();let s=It(n,210,400,"#ffe37a","#f2a420","#c86c14");for(let r=-4;r<=4;r++)n.save(),n.translate(650,400),n.rotate(r*.2),Y(n,"M-34 0 C-60 -70 -40 -140 0 -186 C40 -140 60 -70 34 0Z",s,2),Y(n,"M0 0 L0 -176",null,1.4,"rgba(140,70,10,.6)"),n.restore();Y(n,"M520 400 H780 L764 440 H536Z","#fff3da",2);for(let r=552;r<760;r+=34)Y(n,`M${r} 408 h18 v28 h-18Z`,"#6f98b4",1);Y(n,"M900 430 C840 360 860 250 930 206 C1000 250 1020 360 960 430Z",It(n,206,430,"#e6fbe0","#86cf9a","#3f8f72"),2);for(let r of["M930 206 C900 290 900 370 915 430","M930 206 C960 290 960 370 945 430","M872 330 Q930 350 990 330","M884 278 Q930 296 978 278","M872 386 Q930 404 990 386"])Y(n,r,null,1.5,"rgba(255,255,255,.75)")});Te("dlChurch",1400,620,(n,t,e)=>{let i=new Path2D("M6 620 L6 200 C60 150 120 190 150 230 C230 260 300 330 420 400 C560 470 800 480 960 430 C1100 380 1180 300 1240 250 C1290 200 1340 190 1394 220 L1394 620Z");n.save(),n.clip(i),n.fillStyle=It(n,180,e,"#7fb05c","#4b8a4a","#2a5f3c"),n.fillRect(0,0,t,e),n.restore();for(let r=0;r<26;r++)Gr(n,30+ie()*330,400+ie()*190,170+ie()*130,r);for(let r=0;r<22;r++)Gr(n,1080+ie()*300,410+ie()*190,150+ie()*140,r+1);let s=It(n,180,600,"#f8b896","#e88a6c","#c9664e");Y(n,"M390 600 V380 L440 340 L490 380 V600Z",s,2),Y(n,"M560 600 V380 L610 340 L660 380 V600Z",s,2),Y(n,"M470 600 V240 H580 V600Z",It(n,240,600,"#fcc6a6","#ee9878","#d4725a"),2),Y(n,"M458 244 L525 40 L592 244Z",It(n,40,244,"#b65a4a","#8a3a34"),2),Y(n,"M525 40 V6 M512 18 H538",null,5,"#5a3a30");for(let[r,o,a,l]of[[506,280,38,70],[506,480,38,120],[420,430,34,70],[596,430,34,70]])Y(n,`M${r} ${o+l} V${o+a/2} A${a/2} ${a/2} 0 0 1 ${r+a} ${o+a/2} V${o+l}Z`,It(n,o,o+l,"#8fc7e8","#3f6a9c"),2,"#fff2e0");Ut(n,525,402,26,26,"#fff4e0"),Ut(n,525,402,20,20,"#5f8fc0"),Y(n,"M525 384 V420 M507 402 H543",null,2.4,"#fff4e0"),Y(n,"M150 600 V440 H400 V600Z",It(n,440,600,"#ffe6a0","#f2bf5c"),2),Y(n,"M130 446 L190 380 H370 L420 446Z",It(n,380,446,"#d8583c","#a63a2c"),2);for(let r=166;r<380;r+=54)Y(n,`M${r} 590 V530 A20 20 0 0 1 ${r+40} 530 V590Z`,"#8a5a3c",1.6),Y(n,`M${r+6} 462 h28 v34 h-28Z`,"#a8d4ea",1.6);nn(n,60,420,70,60,["#f7a8c0","#f48fb1","#fbd0dc"],80,13),nn(n,1330,360,70,80,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),nn(n,1210,520,90,50,["#f29cb6","#fbd0dc"],80,12)});Te("dlTown",1400,420,(n,t)=>{Y(n,"M6 420 V250 C80 210 160 260 240 300 C420 330 960 330 1120 300 C1220 250 1320 220 1394 250 V420Z",It(n,220,420,"#86b860","#3f7c42"),0);for(let i=0;i<10;i++)Gr(n,20+ie()*180,400,130+ie()*110,i),Gr(n,1210+ie()*170,400,130+ie()*110,i);let e=It(n,90,240,"#f2604a","#d83a30","#a82420");Y(n,"M300 400 V226 H1100 V400Z",It(n,226,400,"#fff2cc","#f6cf80"),2),Y(n,"M270 232 L320 168 H1080 L1130 232Z",e,2);for(let i of[430,700,970]){Y(n,`M${i-116} 240 L${i} 70 L${i+116} 240Z`,e,2.4),Y(n,`M${i-84} 236 L${i} 112 L${i+84} 236Z`,It(n,112,236,"#fff6dc","#f8d890"),1.8);for(let[s,r]of[[-38,"#e8584a"],[-14,"#f4c24a"],[10,"#5aa86a"]])Y(n,`M${i+s} 232 V${190-(s===-14?18:0)} h26 V232Z`,r,1.6);Y(n,`M${i-44} 400 V310 A44 44 0 0 1 ${i+44} 310 V400Z`,It(n,270,400,"#7a4a30","#4a2a1c"),2),Y(n,`M${i} 72 V40`,null,3,"#8a3a30")}Ut(n,700,206,21,21,"#fffaf0"),Y(n,"M700 206 V192 M700 206 L710 210",null,2.6,"#3a2420");for(let i of[330,540,585,815,860,1050])Y(n,`M${i-14} 350 V290 h28 V350Z`,"#8cc4e0",2);n.strokeStyle="rgba(120,24,20,.5)",n.lineWidth=1.4;for(let i=300;i<1110;i+=12)n.beginPath(),n.moveTo(i,176),n.lineTo(i,230),n.stroke();qn(n,700,404,420,14,160),nn(n,700,404,420,12,["#f2527a","#fff","#ffd23c","#b07ae0"],110,9),nn(n,90,280,90,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),nn(n,1310,280,80,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13)});Te("dlLake",1300,240,(n,t,e)=>{let i=new Path2D("M6 240 V120 C90 60 170 40 260 62 C420 90 860 92 1040 60 C1140 40 1220 70 1294 120 V240Z");n.save(),n.clip(i),n.fillStyle=It(n,40,e,"#cfe9ee","#6fb0c8","#2f6f94"),n.fillRect(0,0,t,e);for(let s of[430,650,870])n.globalAlpha=.35,Y(n,`M${s-80} 74 L${s} 190 L${s+80} 74Z`,"#d84a3c",0),n.globalAlpha=1;for(let s=0;s<90;s++)n.fillStyle=`rgba(255,255,255,${.2+ie()*.45})`,n.fillRect(ie()*t,80+ie()*150,20+ie()*60,2.4);n.restore();for(let[s,r]of[[520,1],[760,.85]])n.save(),n.translate(s,150),n.scale(r,r),Y(n,"M-50 6 C-40 34 40 34 52 2 C40 -4 30 -14 14 -10 C0 -30 -30 -24 -50 6Z","#fff",1.8),Y(n,"M38 4 C60 -8 52 -40 40 -46 C28 -52 22 -38 34 -34",null,8,"#fff"),Y(n,"M30 -40 l-14 5 14 3Z","#f08a30",1),n.restore();for(let s of[70,150,1150,1230])qn(n,s,130,80,40,90),nn(n,s,118,70,32,["#f48fb1","#ffd23c","#fff"],46,10)});Te("dlFlowers",1400,380,n=>{let t=new Path2D("M6 380 V150 C70 90 150 130 220 220 C330 300 430 318 560 326 H840 C980 318 1080 300 1180 220 C1250 130 1330 90 1394 150 V380Z");Y(n,t,It(n,120,380,"#5f9c4c","#2c6038"),0);for(let i=0;i<16;i++)qn(n,60+i*86,320+Math.sin(i)*14-(Math.abs(i-7.5)>5?90:0),80,56,60,17);for(let[i,s]of[[120,190],[1280,190]])nn(n,i,s,120,100,["#f7a8c0","#f48fb1","#fbd0dc","#ee7fa4"],170,16);let e=["#7a8be8","#b07ae0","#f08ab4","#8ac4f0","#e86a9a","#c4a0f0"];for(let i=0;i<30;i++){let s=40+i*45.5,r=Math.abs(s-700)/700;r<.36||al(n,s,350-r*70-ie()*46,30+ie()*16,e[i%6])}for(let i=0;i<10;i++){let s=470+i*51;al(n,s,358,20+ie()*6,e[(i+2)%6])}Y(n,"M1060 380 V180 h14 V380Z","#7a4a28",2);for(let[i,s,r]of[[190,1,"Hồ Xuân Hương"],[234,-1,"Vườn Hoa"],[278,1,"Đồi Chè"]])n.save(),n.translate(1067,i),Y(n,s>0?"M-66 0 H74 L92 17 L74 34 H-66Z":"M66 0 H-74 L-92 17 L-74 34 H66Z",It(n,0,34,"#e0b070","#a86c38"),2),n.fillStyle="#4a2814",n.font=`700 18px ${Ce}`,n.textAlign="center",n.fillText(r,0,24),n.restore();n.font=`900 118px ${Ce}`,n.textAlign="center",n.lineWidth=24,n.strokeStyle="#fffaf0",n.strokeText("ĐÀ LẠT",700,340),n.lineWidth=9,n.strokeStyle="#7a1420",n.strokeText("ĐÀ LẠT",700,340),n.fillStyle=It(n,240,345,"#ff8a6a","#e02c34","#b0182a"),n.fillText("ĐÀ LẠT",700,340)});function cl(n,t,e,i,s){let r=Mn(e,"dark",.14),o="#6a4a44";if(t==="bunny")for(let a of[-1,1])n.save(),n.translate(200+a*52,120),n.rotate(a*.16),Y(n,"M-34 40 C-46 -30 -30 -108 0 -108 C30 -108 46 -30 34 40Z",e,5,o),Y(n,"M-15 30 C-20 -20 -14 -76 0 -76 C14 -76 20 -20 15 30Z",i,0),n.restore();else for(let a of[-1,1])Y(n,`M${200+a*92} 62 a44 44 0 1 0 .1 0Z`,e,5,o),Ut(n,200+a*92,106,23,23,i);Y(n,"M200 300 C130 300 104 360 108 420 C112 480 160 492 200 492 C240 492 288 480 292 420 C296 360 270 300 200 300Z",e,5,o);for(let a of[-1,1])Y(n,`M${200+a*58} 458 a36 25 0 1 0 .1 0Z`,e,4.5,o);Y(n,"M200 100 C110 100 62 160 62 222 C62 294 120 326 200 326 C280 326 338 294 338 222 C338 160 290 100 200 100Z",n.createRadialGradient?(()=>{let a=n.createRadialGradient(165,165,20,200,215,160);return a.addColorStop(0,"#fff"),a.addColorStop(.6,e),a.addColorStop(1,r),a})():e,5,o);for(let a of[-1,1])Ut(n,200+a*58,222,13,16,"#3a2724"),Ut(n,200+a*58+4,215,5,6,"#fff"),Ut(n,200+a*96,256,25,15,i);Y(n,"M188 244 q12 -10 24 0 q-3 13 -12 13 q-9 0 -12 -13Z","#e87a8a",2.5,o),Y(n,"M200 257 q-3 18 -22 15 M200 257 q3 18 22 15",null,4,o),s(n);for(let a of[-1,1])Y(n,`M${200+a*78} 344 c${a*34} 4 ${a*40} 46 ${a*10} 52 c${-a*24} 0 ${-a*30} -44 ${-a*10} -52Z`,e,4.5,o)}var hu=(n,t)=>e=>{Y(e,"M138 366 H262 V470 H138Z",n,4,"#6a4a44"),Y(e,"M188 366 h24 v104 h-24Z M138 404 h124 v20 h-124Z",t,0),Y(e,"M200 364 C160 320 130 352 200 366 C270 352 240 320 200 364Z",t,4,"#6a4a44")},Ag=n=>t=>{Y(t,"M296 372 Q330 260 344 170",null,3.5,"#8a6a60"),Y(t,"M344 60 C300 60 290 106 304 140 C314 160 330 172 344 174 C358 172 374 160 384 140 C398 106 388 60 344 60Z",n,4.5,"#6a4a44"),Ut(t,326,92,9,16,"rgba(255,255,255,.75)",.5)},Cg=(n,t)=>e=>{Y(e,"M126 400 H274 V462 H126Z","#fff4e2",4,"#6a4a44"),Y(e,"M126 400 H274 V420 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 18 -24 0Z",n,3.5,"#6a4a44"),Y(e,"M194 400 v-34 h12 v34Z",t,3,"#6a4a44"),Ut(e,200,352,7,13,"#ffb428")};Te("bunnyGift",420,500,n=>cl(n,"bunny","#fff3f2","#f9a9b8",hu("#f48fa8","#fff0d8")));Te("bunnyCake",420,500,n=>cl(n,"bunny","#fffaf2","#f9b4a8",Cg("#f48fa8","#f4c24a")));Te("bearBalloon",420,500,n=>cl(n,"bear","#f2f8ff","#a8cdf4",Ag("#6aaee8")));Te("bearGift",420,500,n=>cl(n,"bear","#fffdf8","#f7c0c8",hu("#6aaee8","#fff0b8")));function fu(n,t,e){Y(n,"M60 150 H340 V380 H60Z",It(n,150,380,Mn(t,"light",.3),t),6,"#6a4a44"),Y(n,"M40 110 H360 V170 H40Z",t,6,"#6a4a44"),Y(n,"M176 110 h48 v270 h-48Z",e,4,"#6a4a44"),Y(n,"M200 108 C110 10 50 70 200 112 C350 70 290 10 200 108Z",e,6,"#6a4a44");for(let[i,s]of[[110,230],[290,230],[110,320],[290,320]])Y(n,`M${i} ${s+16} c-34 -24 -20 -46 0 -28 c20 -18 34 4 0 28Z`,"#fff",0)}Te("giftRose",400,400,n=>fu(n,"#f07a98","#fff0d0"));Te("giftSky",400,400,n=>fu(n,"#6aa8e4","#ffe9a0"));Te("tagTo",420,300,n=>{Y(n,"M30 60 H390 V270 H30Z",It(n,60,270,"#ffe2e8","#f9b8c8"),6,"#b8486a");for(let t=60;t<390;t+=36)Y(n,`M${t} 36 v44`,null,6,"#b8486a");n.fillStyle="#a02c50",n.textAlign="center",n.font=`italic 700 58px ${Ce}`,n.fillText("Happy",210,160),n.fillText("Birthday",210,230)});Te("sakuraSprig",500,300,n=>{Y(n,"M10 290 C150 240 260 180 470 60 M210 210 C260 130 300 100 340 40 M330 140 C400 150 440 160 480 150",null,9,"#7a5238");for(let[t,e]of[[470,60],[340,40],[480,150],[270,130],[380,110],[200,214],[120,250],[420,90]])nn(n,t,e,34,26,["#f7b7c8","#f29cb4","#ffe0e8"],14,22)});Te("lanternStone",260,420,n=>{let t=It(n,40,410,"#d8d2c8","#a8a298","#7f7a74");for(let e of["M60 410 h140 l-16 -40 h-108Z","M104 370 h52 v-120 h-52Z","M60 250 h140 l-12 -30 h-116Z","M78 220 h104 v-92 h-104Z","M30 130 C70 96 100 84 130 50 C160 84 190 96 230 130Z"])Y(n,e,t,3);Y(n,"M104 206 v-54 h52 v54Z",It(n,150,206,"#fff0b0","#f8b84a"),3),Ut(n,130,44,13,13,"#a8a298")});Te("deer",420,420,n=>{let t=It(n,90,410,"#e8b87c","#c98a4c");for(let e of[120,160,250,285])Y(n,`M${e} 290 l6 120 h18 l8 -120Z`,"#c08448",3);Y(n,"M100 230 C120 180 230 190 290 200 C330 220 330 300 290 320 C220 340 130 330 108 300 C92 280 92 250 100 230Z",t,3.5),Y(n,"M270 220 C280 170 290 140 300 120 L350 130 C340 170 340 220 320 250Z",t,3.5),Y(n,"M290 90 C320 70 360 84 384 120 C390 140 370 150 350 148 C320 150 292 140 290 90Z",t,3.5),Y(n,"M306 88 C286 60 292 30 280 8 M292 52 l-24 -8 M322 82 C330 50 352 40 356 10 M342 48 l26 -2",null,8,"#8a5a34"),Y(n,"M292 96 C262 86 252 98 258 112 C272 122 288 116 292 110Z","#d8a468",3),Ut(n,342,110,6,7,"#2a1a14"),Ut(n,384,130,8,6,"#3a2420");for(let[e,i]of[[140,230],[175,215],[210,232],[245,220],[160,262],[200,268],[238,262]])Ut(n,e,i,9,8,"#fff0d8");Y(n,"M100 240 q-26 -10 -24 -34 q22 2 34 20Z","#fff4e0",3)});Oe.dalat=(n,t)=>{n.fillStyle=It(n,0,1e3,"#dcebf0","#f6f0e0","#e2ecd8"),n.fillRect(44,44,1312,912),Ss=201;for(let e=0;e<70;e++){let i=60+ie()*1280,s=60+ie()*880,r=20+ie()*70;Ut(n,i,s,r,r*.8,`rgba(${[["120,170,110"],["255,255,255"],["150,190,150"],["200,180,120"]][e%4]},.2)`)}qn(n,110,90,66,46,60,16),qn(n,800,84,66,34,44,14),nn(n,110,90,50,34,["#f7a8c0","#fff","#f4c24a"],16,13),n.textAlign="center",n.fillStyle="#1f5a3c",Fi(n,t.cover,460,190,640,72,Ce,"italic 700")};Ge.dalat=n=>{n.fillStyle=It(n,0,1e3,"#e4ede4","#f4eedc","#dfe9e8"),n.fillRect(44,44,1312,912),Ss=211;for(let t=0;t<90;t++){let e=16+ie()*60;Ut(n,50+ie()*1300,50+ie()*900,e,e,`rgba(${t%2?"255,255,255":"110,165,100"},.22)`)}for(let[t,e]of[[120,880],[1270,860],[1200,120],[160,140]])qn(n,t,e,120,70,70,20),nn(n,t,e,90,50,["#f4c24a","#fff3c0"],26,14)};function Zh(n,t,e){n.fillStyle=t,n.fillRect(0,0,1400,1e3);for(let i=28,s=0;i<1e3;i+=40,s++)for(let r=s%2?20:40;r<1400;r+=40)Ut(n,r,i,5,5,e)}function uu(n,t,e,i,s,r){Zh(n,e,i),n.fillStyle=s,n.beginPath(),n.roundRect(90,90,740,820,60),n.fill(),n.setLineDash([16,12]),n.strokeStyle=r,n.lineWidth=4,n.beginPath(),n.roundRect(112,112,696,776,46),n.stroke(),n.setLineDash([]),Ss=231;for(let o=0;o<9;o++){let a=150+o*78,l=280+Math.sin(o*.8)*26;n.fillStyle=[r,i,"#ffd45e"][o%3],n.beginPath(),n.moveTo(a,l),n.lineTo(a+58,l),n.lineTo(a+29,l+58),n.fill()}n.textAlign="center",n.fillStyle=r,Fi(n,t.cover,460,218,620,70,Ce,"italic 700")}Oe.cakePink=(n,t)=>uu(n,t,"#f9c6d2","#ffe6ec","#fff3f3","#b8365c");Oe.cakeBlue=(n,t)=>uu(n,t,"#bcdcf6","#e6f4ff","#f6fbff","#2a62a4");Ge.cakePink=n=>{Zh(n,"#fbd4dd","#fff0f3"),n.strokeStyle="#fff",n.lineWidth=10,n.strokeRect(50,50,1300,900)};Ge.cakeBlue=n=>{Zh(n,"#cfe6fa","#f2f9ff"),n.strokeStyle="#fff",n.lineWidth=10,n.strokeRect(50,50,1300,900)};function Yh(n,t,e){Ss=251;for(let i=0;i<e;i+=3.2){let s=i/e,r=s<.42?["#f3b6bf","#eda3b0","#f8c8cc"]:s<.5?["#f2cdb4","#f0c0b0","#f4d8bc"]:["#f2e0b0","#e8d29c","#f6e8c2"];n.fillStyle=r[Math.floor(ie()*3)],n.fillRect(0,i,t,3.4),n.fillStyle="rgba(120,70,50,.2)",n.fillRect(0,i+2.6,t,.8)}}Oe.sakura=(n,t)=>{Yh(n,1400,1e3);for(let e of[70,850])n.strokeStyle="#b89a6a",n.lineWidth=7,n.setLineDash([26,5]),n.beginPath(),n.moveTo(e,0),n.lineTo(e,1e3),n.stroke(),n.setLineDash([]);n.textAlign="center",n.lineWidth=10,n.lineJoin="round",n.strokeStyle="rgba(255,246,236,.85)",n.fillStyle="#8e2a4c",n.font=`italic 700 66px ${Ce}`,n.measureText(t.cover).width>680&&(n.font=`italic 700 44px ${Ce}`),n.strokeText(t.cover,460,120,720),n.fillText(t.cover,460,120,720)};Ge.sakura=n=>{n.fillStyle=It(n,0,1e3,"#f4e2dc","#f8ece4"),n.fillRect(0,0,1400,1e3),Ss=261;for(let t=0;t<70;t++){let e=60+ie()*1280,i=120+ie()*840,s=9+ie()*14,r=ie()*6;for(let[o,a]of[[-2,"rgba(90,30,40,.35)"],[0,["#c25a6c","#d97a8a","#e89aa8"][t%3]]])for(let l=0;l<(t%4?5:1);l++){let c=r+l*1.256;ve(n,e+Math.cos(c)*s*.7,i+Math.sin(c)*s*.7+o,s*.62,s*.4,a,c)}}};var xi=7,me=()=>(xi=xi*16807%2147483647)/2147483647,Ue="#6a4a44";function du(n,t,e,i){let s=Mn(t,"dark",.15);for(let r of["M128 262 C120 300 96 320 92 352 l26 6 c10 -28 34 -48 42 -84Z","M270 262 C290 296 286 322 300 350 l26 -6 c-8 -30 -2 -58 -22 -96Z"])Y(n,r,s,4,Ue);Y(n,"M96 168 C70 176 46 210 52 262 C60 250 72 248 80 254 C76 226 84 206 104 200Z",e,4,Ue),Y(n,"M100 180 C150 150 230 160 276 168 C296 130 306 96 336 74 L346 46 L364 70 C392 84 408 108 414 132 C410 150 392 152 376 144 C366 140 356 142 350 152 C340 190 340 232 312 262 C260 290 160 290 118 264 C94 246 88 206 100 180Z",It(n,60,290,"#ffffff",t,s),4.5,Ue);for(let r of["M140 262 C150 300 176 306 190 340 l24 -12 c-10 -30 -20 -44 -22 -70Z","M248 264 C236 296 214 304 206 336 l24 10 c14 -24 40 -40 54 -78Z"])Y(n,r,t,4,Ue);Y(n,"M336 74 C316 80 300 110 290 140 C276 160 268 172 262 190 C284 186 300 172 308 156 C314 168 322 160 326 140 C334 146 338 128 340 112 C352 112 352 92 336 74Z",e,4,Ue),Y(n,"M168 168 C178 206 228 210 244 170 C232 156 184 152 168 168Z",i,4,Ue),Y(n,"M186 196 C190 240 218 244 226 198",null,7,i);for(let r=0;r<7;r++)Ut(n,172+r*12,196+Math.sin(r)*4,5,5,"#ffd45e");Y(n,"M352 104 C366 128 378 138 398 140 M350 106 L340 152",null,5,i),Ut(n,372,100,6.5,8,"#3a2420"),Ut(n,374,97,2.4,3,"#fff"),Ut(n,386,124,10,6,"rgba(240,120,130,.5)");for(let r=0;r<5;r++)Ut(n,300+Math.cos(r*1.256)*12,226+Math.sin(r*1.256)*12,8,8,i);Ut(n,300,226,7,7,"#ffd45e")}Te("horsePink",460,380,n=>du(n,"#fff4f0","#f3a3b8","#e0607e"));Te("horseBlue",460,380,n=>du(n,"#f6fbff","#9fc9e8","#4f8fc8"));Te("weddingPair",460,500,n=>{let t=(e,i)=>{Ut(n,e,106,49,44,"#2b1a17"),Y(n,`M${e-42} 124 C${e-42} 70 ${e+42} 70 ${e+42} 124 C${e+42} 170 ${e-42} 170 ${e-42} 124Z`,It(n,80,170,"#ffe6d4","#f6cbb0"),3,Ue);for(let s of[-1,1])Ut(n,e+s*17,126,5.5,7,"#3a2420"),Ut(n,e+s*17+2,123,2,2.4,"#fff"),Ut(n,e+s*27,142,10,6,"rgba(240,120,120,.45)");Y(n,`M${e-10} 146 q10 9 20 0`,null,3,"#b8484e"),Y(n,i,"#2b1a17",2,"#1a0f0d")};for(let e of[128,176])Y(n,`M${e-20} 360 h40 v128 h-40Z`,"#2c3a56",3,Ue);Y(n,"M96 190 C110 172 190 172 206 190 L216 372 H86Z",It(n,180,372,"#3d4f74","#26334f"),3.5,Ue),Y(n,"M130 182 L152 262 L174 182Z","#fff",2.5,Ue),Y(n,"M138 194 l14 8 14 -8 v22 l-14 -8 -14 8Z","#d8405c",2.5,Ue),Y(n,"M100 200 C76 230 72 290 84 320 L108 316 C104 280 108 250 116 226Z","#33435f",3,Ue),t(152,"M104 122 C96 66 150 54 180 70 C206 80 206 110 198 124 C192 100 168 96 148 100 C128 98 112 104 104 122Z"),Y(n,"M300 74 C230 90 218 250 206 470 C250 484 290 486 300 486 C340 486 420 480 440 462 C420 260 390 90 300 74Z","rgba(255,255,255,.72)",2.5,"#d8c8d0"),Y(n,"M268 196 C280 184 324 184 336 196 L344 262 C378 330 408 420 416 478 C360 498 250 498 196 478 C206 420 232 330 262 262Z",It(n,190,490,"#ffffff","#fdf2f4","#ead8e2"),3.5,Ue);for(let e of["M280 290 Q262 390 236 474","M304 300 V486","M326 290 Q346 390 374 474"])Y(n,e,null,3,"rgba(190,150,170,.45)");for(let e=206;e<412;e+=22)Ut(n,e,472+Math.sin(e)*4,8,6,"#f7c6d2");t(302,"M252 126 C244 60 300 52 330 66 C356 76 360 110 350 128 C346 104 322 92 304 92 C284 92 262 104 252 126Z"),nn(n,302,66,46,10,["#f7a8bc","#fff"],14,13),nn(n,232,300,40,30,["#f48fa8","#fff","#f7c6d2","#e8607c"],34,15),qn(n,232,320,36,20,16,12)});Te("moonRabbit",420,480,n=>{for(let t of[-1,1])n.save(),n.translate(200+t*34,120),n.rotate(t*.2),Y(n,"M-24 34 C-34 -40 -20 -104 0 -104 C20 -104 34 -40 24 34Z","#fffdf8",4.5,Ue),Y(n,"M-10 24 C-14 -20 -8 -72 0 -72 C8 -72 14 -20 10 24Z","#f9b4c0",0),n.restore();Y(n,"M200 262 C120 270 92 340 100 420 C110 462 160 470 200 470 C240 470 290 462 300 420 C308 340 280 270 200 262Z",It(n,262,470,"#ffffff","#f2e8ec"),4.5,Ue),Y(n,"M130 320 C160 296 240 296 270 320 L262 372 C230 388 170 388 138 372Z",It(n,300,388,"#f27a8c","#c83a54"),3.5,Ue);for(let t=0;t<6;t++)Ut(n,150+t*20,344+Math.sin(t*2)*8,5,5,"#ffd45e");Y(n,"M200 110 C124 110 88 160 92 208 C96 262 148 282 200 282 C252 282 304 262 308 208 C312 160 276 110 200 110Z",It(n,110,282,"#ffffff","#f6ecee"),4.5,Ue);for(let t of[-1,1])Ut(n,200+t*46,202,11,14,"#4a2430"),Ut(n,203+t*46,196,4,5,"#fff"),Ut(n,200+t*74,230,20,12,"#f9b4c0");Y(n,"M191 222 q9 -8 18 0 q-2 10 -9 10 q-7 0 -9 -10Z M200 232 q-2 14 -16 12 M200 232 q2 14 16 12","#e87a8a",3,Ue),Y(n,"M120 400 a82 34 0 0 0 160 0Z",It(n,400,440,"#d8a050","#a06a28"),4,Ue);for(let t of[156,200,244])Ut(n,t,394,26,17,"#e8a850"),Ut(n,t,390,20,11,"#f6c878")});Te("cloudPaper",520,240,n=>{for(let[t,e,i]of[[110,160,72],[200,110,86],[310,104,90],[410,158,74],[260,170,92]])Ut(n,t,e,i,i*.8,It(n,20,240,"#ffffff","#e4eefa"))});Te("popcorn",320,420,n=>{Y(n,"M50 160 H270 L240 400 H80Z","#fff8ec",4,Ue);for(let t=0;t<4;t++)Y(n,`M${66+t*56} 162 h28 l${-6+t*2} 236 h-18Z`,"#e8505e",0);Y(n,"M50 160 H270 L240 400 H80Z",null,4,Ue);for(let[t,e]of[[80,140],[130,120],[180,116],[236,138],[104,92],[160,72],[214,92],[156,130]])for(let i=0;i<4;i++)Ut(n,t+Math.cos(i*1.57)*15,e+Math.sin(i*1.57)*15,19,18,i%2?"#fff6d8":"#ffe9a8")});Te("tulips",400,480,n=>{for(let[t,e,i]of[[110,150,"#f48fa8"],[200,100,"#e0506c"],[292,148,"#ffb86a"],[155,200,"#c98ae0"],[248,204,"#f8c0d0"]])Y(n,`M200 440 Q${(t+200)/2} ${e+160} ${t} ${e+40}`,null,8,"#5c9450"),Y(n,`M${t-36} ${e-34} C${t-50} ${e+30} ${t-20} ${e+56} ${t} ${e+56} C${t+20} ${e+56} ${t+50} ${e+30} ${t+36} ${e-34} L${t+16} ${e-4} L${t} ${e-44} L${t-16} ${e-4}Z`,It(n,e-44,e+56,Mn(i,"light",.35),i),3,Ue);for(let[t,e]of[[110,300],[300,310],[150,340],[262,350]])Y(n,`M200 446 C${t} 420 ${t-10} ${e} ${t} ${e-40} C${t+30} ${e+20} 200 400 200 446Z`,"#6aa85a",2.5,Ue);Y(n,"M130 400 H270 L252 474 H148Z",It(n,400,474,"#fff6ea","#e8c8b0"),3.5,Ue)});Te("loveLetter",420,300,n=>{Y(n,"M30 60 H390 V280 H30Z",It(n,60,280,"#fffaf2","#f6e2d6"),4,Ue),Y(n,"M30 60 L210 190 L390 60",null,4,Ue),Y(n,"M210 216 C150 170 150 120 188 126 C204 128 210 146 210 146 C210 146 216 128 232 126 C270 120 270 170 210 216Z","#d8405c",3,Ue)});Te("mooncakes",460,260,n=>{Y(n,"M30 190 C30 230 430 230 430 190 L410 214 C360 250 100 250 50 214Z",It(n,180,250,"#f4e4d0","#c8a890"),3.5,Ue);for(let[t,e]of[[130,170],[330,170],[230,110]]){for(let i=0;i<12;i++)Ut(n,t+Math.cos(i*.5236)*66,e+Math.sin(i*.5236)*40,18,14,It(n,e-50,e+50,"#e8b060","#a8662c"));Ut(n,t,e,66,40,It(n,e-40,e+40,"#f4c878","#c8843c"));for(let i=0;i<6;i++)Y(n,`M${t} ${e} L${t+Math.cos(i*1.047)*46} ${e+Math.sin(i*1.047)*27}`,null,4,"#9a5a24");Ut(n,t,e,16,10,"#e8a850")}});Te("lotusLamp",360,260,n=>{for(let e of[-1.3,1.3,-.85,.85,-.4,.4,0])n.save(),n.translate(180,220),n.rotate(e),Y(n,"M0 0 C-44 -50 -34 -120 0 -150 C34 -120 44 -50 0 0Z",It(n,-150,0,"#f27a9c","#ffe0e8"),2.5,"#b8486a"),n.restore();let t=n.createRadialGradient(180,150,4,180,150,60);t.addColorStop(0,"rgba(255,250,200,1)"),t.addColorStop(1,"rgba(255,200,90,0)"),Ut(n,180,150,60,60,t),Ut(n,180,150,10,20,"#ffb428"),Y(n,"M40 220 C80 250 280 250 320 220 C280 206 80 206 40 220Z","#4f9a5c",2.5,Ue)});Te("hoSky",1400,680,(n,t,e)=>{n.save(),n.clip(ll(t,e,s=>250-Math.sin(s*Math.PI)*175,15,46)),n.fillStyle=It(n,0,e,"#27346e","#6a4a8c","#d8708a","#f8b878","#fde0a8"),n.fillRect(0,0,t,e),xi=31;for(let s=0;s<110;s++)Ut(n,me()*t,me()*300,1+me()*2.2,1+me()*2.2,"#fff6d0");let i=n.createRadialGradient(980,200,30,980,200,190);i.addColorStop(0,"rgba(255,240,190,.9)"),i.addColorStop(1,"rgba(255,220,150,0)"),Ut(n,980,200,190,190,i),Ut(n,980,200,76,76,"#fff3c4");for(let[s,r,o]of[[220,260,1.1],[560,180,.9],[1200,320,1]])for(let[a,l,c]of[[0,0,40],[50,-18,48],[102,0,40],[52,14,44]])Ut(n,s+a*o,r+l*o,c*o,c*.5*o,"rgba(255,200,180,.55)");Y(n,"M0 470 C160 400 300 430 460 400 C640 360 820 420 980 400 C1140 380 1280 420 1400 400 V680 H0Z",It(n,360,600,"#5a4a86","#8a5a86"),0),n.restore()});function Rg(n,t,e,i,s,r,o){Y(n,`M${t} ${e+s} V${e} H${t+i} V${e+s}Z`,It(n,e,e+s,Mn(r,"light",.3),r,Mn(r,"dark",.16)),2.4);let a=It(n,e-60,e+8,"#a85a44","#7a3a30","#5c2a26");Y(n,`M${t-22} ${e+8} C${t+i*.1} ${e-4} ${t+i*.2} ${e-62} ${t+i*.24} ${e-62} H${t+i*.76} C${t+i*.8} ${e-62} ${t+i*.9} ${e-4} ${t+i+22} ${e+8}Z`,a,2.4);for(let l=t-14;l<t+i+14;l+=13)Ut(n,l,e+6,6.5,5,"#8a4438");for(let l=0;l<2;l++){let c=t+i*(.14+l*.48),h=i*.24;Y(n,`M${c} ${e+34} h${h} v${s*.26} h${-h}Z`,"#fff0b8",2);for(let f of[c-h*.34,c+h])Y(n,`M${f} ${e+30} h${h*.34} v${s*.3} h${-h*.34}Z`,o,2)}Y(n,`M${t-8} ${e+s*.5} h${i+16} l10 22 h${-i-36}Z`,a,2),Y(n,`M${t+i*.3} ${e+s} V${e+s*.62} H${t+i*.7} V${e+s}Z`,It(n,e+s*.6,e+s,"#ffe09a","#f2a84a"),2);for(let l of[.3,.6])Y(n,`M${t+i*l} ${e+s} V${e+s*.62} h${i*.1} V${e+s}Z`,o,2)}function Wr(n,t,e,i,s){Y(n,`M${t} ${e-i*1.7} V${e-i}`,null,2,"#5a3a24");let r=n.createRadialGradient(t,e,i*.1,t,e,i*1.9);r.addColorStop(0,"rgba(255,230,140,.75)"),r.addColorStop(1,"rgba(255,200,90,0)"),Ut(n,t,e,i*1.9,i*1.9,r),Y(n,`M${t} ${e-i} C${t+i*1.3} ${e-i*.8} ${t+i*1.1} ${e+i*.7} ${t} ${e+i} C${t-i*1.1} ${e+i*.7} ${t-i*1.3} ${e-i*.8} ${t} ${e-i}Z`,It(n,e-i,e+i,Mn(s,"light",.45),s),1.8),Y(n,`M${t} ${e-i} V${e+i} M${t} ${e-i} C${t+i*.6} ${e} ${t+i*.5} ${e} ${t} ${e+i} M${t} ${e-i} C${t-i*.6} ${e} ${t-i*.5} ${e} ${t} ${e+i}`,null,1,"rgba(90,30,20,.5)"),n.fillStyle="#f2c14a",n.fillRect(t-i*.35,e-i-4,i*.7,6),n.fillRect(t-i*.35,e+i-2,i*.7,6),Y(n,`M${t} ${e+i+4} v${i*.8}`,null,3,"#f2c14a")}var hl=["#e8404a","#f2a42c","#4aa86a","#4a7ad0","#d8589a","#f2c84a"];Te("hoHouses",1400,520,n=>{Y(n,"M6 520 V330 C200 300 1200 300 1394 330 V520Z","#7a5a5c",0),[[20,190,200,330,"#f4c45a","#3f6a58"],[215,140,190,380,"#f2b04a","#7a4a30"],[400,200,210,320,"#f8d47a","#2f5a6a"],[605,120,200,400,"#f0b452","#3f6a58"],[800,190,200,330,"#f6cc68","#8a3a34"],[995,150,190,370,"#f2b450","#2f5a6a"],[1180,200,200,320,"#f8d27a","#7a4a30"]].forEach(t=>Rg(n,...t));for(let t=0;t<26;t++)Wr(n,40+t*53,330+Math.sin(t*1.3)*30,17,hl[t%6]);for(let t of[60,420,1e3,1330])nn(n,t,190,60,46,["#e83a8a","#f2589c","#f78ab8"],60,12)});Te("hoBridge",1400,460,n=>{Y(n,"M6 460 V300 C120 250 220 280 320 320 H1080 C1180 280 1280 250 1394 300 V460Z",It(n,260,460,"#8a9a58","#5a6a44"),0),Y(n,"M330 400 C330 330 420 300 480 300 H920 C980 300 1070 330 1070 400 V440 H930 C930 384 830 372 810 440 H590 C570 372 470 384 470 440 H330Z",It(n,300,440,"#e8a08c","#b0604e"),2.4);for(let e=320;e<430;e+=18)Y(n,`M350 ${e} H1050`,null,1,"rgba(110,50,40,.35)");Y(n,"M440 300 V196 H960 V300Z",It(n,196,300,"#b8503e","#7a2e28"),2.4);for(let e=462;e<950;e+=58)Y(n,`M${e} 290 V214 h40 V290Z`,"#ffe09a",2),Y(n,`M${e+20} 290 V214 M${e} 252 h40`,null,2,"#6a2a24");let t=It(n,90,206,"#8a7a6a","#5c4a44","#3f3230");Y(n,"M396 206 C450 190 480 150 520 132 H880 C920 150 950 190 1004 206 C960 200 440 200 396 206Z",t,2.4),Y(n,"M560 136 C610 126 640 96 660 78 H740 C760 96 790 126 840 136Z",t,2.4),Y(n,"M396 206 C380 196 372 180 360 176 M1004 206 C1020 196 1028 180 1040 176 M640 80 C630 66 640 58 650 60 M760 80 C770 66 760 58 750 60",null,7,"#5c4a44");for(let e=420;e<990;e+=14)Ut(n,e,203,7,5,"#7a6a5c");for(let e of[470,590,700,810,930])Wr(n,e,248,20,hl[e/10%6|0]);for(let[e,i]of[[120,300],[1280,300]])qn(n,e,i,110,70,120,18),nn(n,e,i-20,100,60,["#e83a8a","#f2589c","#f78ab8"],110,14)});Te("hoRiver",1300,260,(n,t,e)=>{n.save(),n.clip(new Path2D("M6 260 V130 C90 70 170 50 260 70 C420 96 860 98 1040 68 C1140 48 1220 80 1294 130 V260Z")),n.fillStyle=It(n,50,e,"#f2b878","#8a6a9a","#34487e"),n.fillRect(0,0,t,e),xi=41;for(let i=0;i<120;i++)n.fillStyle=`rgba(255,${200+me()*50},140,${.2+me()*.5})`,n.fillRect(me()*t,84+me()*170,16+me()*50,2.4);n.restore();for(let[i,s,r]of[[470,150,1],[860,176,1.1]])n.save(),n.translate(i,s),n.scale(r,r),Y(n,"M-110 0 C-70 40 70 40 112 -4 C70 10 -70 14 -110 0Z",It(n,0,36,"#a86a38","#6a3c20"),2.4),Y(n,"M-46 6 V-34 H46 V6",null,4,"#7a4a28"),Y(n,"M-60 -30 C-40 -56 40 -56 60 -30Z","#c8904c",2.4),Wr(n,92,-26,13,"#e8404a"),Ut(n,-82,-16,11,12,"#f2c8a8"),Y(n,"M-104 -20 L-82 -42 L-60 -20Z","#e8cf90",2),Y(n,"M-92 -4 h22 v14 h-22Z","#7a4a68",2),n.restore();for(let i=0;i<22;i++){let s=190+me()*900,r=120+me()*110,o=hl[i%6],a=n.createRadialGradient(s,r,1,s,r,26);a.addColorStop(0,"rgba(255,240,170,.9)"),a.addColorStop(1,"rgba(255,200,90,0)"),Ut(n,s,r,26,18,a),Y(n,`M${s-13} ${r} l5 -13 h16 l5 13Z`,o,1.2),Ut(n,s,r-8,3,5,"#fff3b8")}});Te("hoFront",1400,400,n=>{Y(n,"M6 400 V160 C70 100 150 140 220 236 C330 316 430 332 560 340 H840 C980 332 1080 316 1180 236 C1250 140 1330 100 1394 160 V400Z",It(n,120,400,"#6a5a44","#3c4a34"),0);for(let t=0;t<16;t++)qn(n,60+t*86,340+Math.sin(t)*12-(Math.abs(t-7.5)>5?90:0),80,50,56,17);for(let t of[120,1280])nn(n,t,190,130,110,["#e83a8a","#f2589c","#f78ab8","#d82a7a"],210,15);for(let t=0;t<12;t++){let e=t%2;Wr(n,e?60+me()*260:1080+me()*260,190+me()*120,24+me()*9,hl[t%6])}for(let t=0;t<26;t++){let e=240+t*37;al(n,e,372+Math.sin(t*2)*6,17,["#f2a42c","#e8404a","#f2c84a","#d8589a"][t%4])}n.font=`900 112px ${Ce}`,n.textAlign="center",n.lineWidth=24,n.strokeStyle="#fff6dc",n.strokeText("HỘI AN",700,352),n.lineWidth=9,n.strokeStyle="#6a1a1c",n.strokeText("HỘI AN",700,352),n.fillStyle=It(n,256,356,"#ffd45e","#f28a2c","#d8402c"),n.fillText("HỘI AN",700,352)});function Ks(n,t,{sky:e,text:i,motif:s,halo:r}){n.fillStyle=It(n,0,1e3,...e),n.fillRect(44,44,1312,912),s?.(),n.textAlign="center",n.lineJoin="round",r&&(n.strokeStyle=r,n.lineWidth=12);let o=74;do n.font=`italic 700 ${o}px ${Ce}`,o-=2;while(n.measureText(t.cover).width>680&&o>30);r&&n.strokeText(t.cover,450,180),n.fillStyle=i,n.fillText(t.cover,450,180)}var Jh=(n,t,e=900)=>i=>{xi=301;for(let s=0;s<n;s++){let r=1.5+me()*4;Ut(i,60+me()*1280,60+me()*e,r,r,t)}};Oe.carousel=(n,t)=>Ks(n,t,{sky:["#fde2ea","#fff4e4","#dff2ee"],text:"#a8325a",motif:()=>{for(let e=0;e<16;e++){n.fillStyle=e%2?"rgba(243,163,184,.2)":"rgba(255,255,255,.35)",n.beginPath(),n.moveTo(450,980);let i=-Math.PI+e/16*Math.PI;n.lineTo(450+Math.cos(i)*1100,980+Math.sin(i)*1100),n.lineTo(450+Math.cos(i+.2)*1100,980+Math.sin(i+.2)*1100),n.fill()}for(let e=0;e<13;e++){let i=90+e*62,s=250+Math.sin(e*.9)*22;n.fillStyle=["#f3a3b8","#9fd8cc","#ffd28a"][e%3],n.beginPath(),n.moveTo(i,s),n.lineTo(i+50,s),n.lineTo(i+25,s+52),n.fill()}}});Ge.carousel=n=>{for(let t=0;t<24;t++)n.fillStyle=t%2?"#fdeef0":"#f6d8dc",n.beginPath(),n.moveTo(540,500),n.arc(540,500,1200,t/24*6.2832,(t+1)/24*6.2832),n.fill();n.strokeStyle="#d4b26a",n.lineWidth=8,n.strokeRect(40,40,1320,920)};Oe.airBalloon=(n,t)=>Ks(n,t,{sky:["#7cc0ee","#bfe4f8","#fdf3dc"],text:"#1f4a78",halo:"rgba(255,255,255,.7)",motif:()=>{for(let[e,i,s]of[[120,330,1.2],[560,420,1.5],[300,640,1.2],[700,700,1]])for(let[r,o,a]of[[0,0,46],[54,-22,56],[112,0,46],[56,14,50]])Ut(n,e+r*s,i+o*s,a*s,a*.62*s,"rgba(255,255,255,.9)")}});Ge.airBalloon=n=>{n.fillStyle=It(n,0,1e3,"#cdeafa","#e8f6e0","#bfe0a0"),n.fillRect(0,0,1400,1e3),qn(n,200,880,170,70,150,20),qn(n,1180,860,190,80,160,20),nn(n,200,870,150,60,["#f48fa8","#fff","#ffd23c"],60,15),nn(n,1180,850,160,70,["#f48fa8","#fff","#b07ae0"],70,15)};Oe.bouquet=(n,t)=>Ks(n,t,{sky:["#fff3f0","#fbdfe2","#f6c8d0"],text:"#9a2040",motif:()=>{xi=311;for(let e=0;e<26;e++)nn(n,80+me()*1240,260+me()*660,16,16,["rgba(240,150,170,.5)"].map(()=>["#f7c6d2","#fbe0e4","#f3b0c0"][e%3]),3,20);n.strokeStyle="#d4b26a",n.lineWidth=3,n.beginPath(),n.ellipse(450,560,330,350,0,0,7),n.stroke()}});Ge.bouquet=n=>{n.fillStyle=It(n,0,1e3,"#fce8e6","#fff4ee"),n.fillRect(0,0,1400,1e3),xi=313;for(let t=0;t<60;t++)Ut(n,60+me()*1280,80+me()*860,18,11,["#f3a0b4","#e87a94","#f9c6d0"][t%3],me()*6)};Oe.castle=(n,t)=>Ks(n,t,{sky:["#c9b4ec","#f3cfe2","#ffeadb"],text:"#5a2a78",halo:"rgba(255,255,255,.6)",motif:()=>{Jh(90,"rgba(255,255,255,.85)",560)(n);for(let[e,i]of[[440,"rgba(242,130,130,.4)"],[410,"rgba(255,200,120,.4)"],[380,"rgba(160,220,160,.4)"],[350,"rgba(130,180,240,.4)"],[320,"rgba(190,150,230,.4)"]])n.strokeStyle=i,n.lineWidth=30,n.beginPath(),n.arc(440,900,e,Math.PI,0),n.stroke()}});Ge.castle=n=>{n.fillStyle=It(n,0,1e3,"#e8dcf4","#f6ecec","#e4f0dc"),n.fillRect(0,0,1400,1e3);for(let[t,e]of[[140,800],[1230,780],[1200,250],[160,300]])qn(n,t,e,110,60,90,18),nn(n,t,e,100,52,["#f7a8bc","#fff","#c9a0dc"],50,15)};Oe.trainTree=(n,t)=>Ks(n,t,{sky:["#16294e","#2f5280","#8fb4cc"],text:"#fff3cc",motif:()=>{Jh(240,"rgba(255,255,255,.9)")(n);for(let e=0;e<14;e++){let i=70+e*100,s=120+e*53%130;Y(n,`M${i-60} 960 L${i} ${960-s} L${i+60} 960Z`,"#1c4a44",0),Y(n,`M${i-22} ${960-s*.62} L${i} ${960-s} L${i+22} ${960-s*.62}Z`,"#e8f2fa",0)}}});Ge.trainTree=n=>{n.fillStyle=It(n,0,1e3,"#dceaf6","#f8fcff","#e4eef8"),n.fillRect(0,0,1400,1e3),xi=321;for(let t=0;t<200;t++)Ut(n,me()*1400,me()*1e3,2+me()*5,2+me()*4,t%2?"#fff":"rgba(150,185,220,.35)")};Oe.midAutumn=(n,t)=>Ks(n,t,{sky:["#14204e","#2c3f86","#5a5aa0"],text:"#ffe6a0",motif:()=>Jh(220,"rgba(255,240,190,.9)")(n)});Ge.midAutumn=n=>{n.fillStyle=It(n,0,1e3,"#2c4a8a","#3f6aa8","#34548f"),n.fillRect(0,0,1400,1e3),xi=331;for(let t=0;t<70;t++){n.strokeStyle=`rgba(200,220,255,${.12+me()*.25})`,n.lineWidth=3,n.beginPath();let e=me()*1400,i=me()*1e3;n.arc(e,i,14+me()*40,Math.PI,0),n.stroke()}for(let[t,e]of[[200,760],[1150,820],[1220,300],[640,900]])Ut(n,t,e,110,62,"#3f8a6a")};Oe.hoian=(n,t)=>Ks(n,t,{sky:["#fbe6c0","#f6d2a0","#f2bf90"],text:"#8a2a20",motif:()=>{xi=341;for(let e=0;e<60;e++){let i=16+me()*56;Ut(n,60+me()*1280,60+me()*880,i,i,`rgba(${e%2?"255,255,240":"232,120,60"},.16)`)}Wr(n,120,130,34,"#e8404a"),Wr(n,790,130,34,"#f2a42c")}});Ge.hoian=n=>{n.fillStyle=It(n,0,1e3,"#f4dcb4","#f8e8cc"),n.fillRect(0,0,1400,1e3),xi=343;for(let t=0;t<80;t++){let e=14+me()*50;Ut(n,me()*1400,me()*1e3,e,e,`rgba(${t%2?"255,255,255":"230,140,70"},.2)`)}for(let[t,e]of[[130,890],[1270,880]])qn(n,t,e,120,60,80,18),nn(n,t,e,100,50,["#e83a8a","#f78ab8"],50,14)};var ln=5,jh=!1,zt=()=>(ln=ln*16807%2147483647)/2147483647,ze=(n,t,e,i)=>{os[n]=[t,e],ai[n]=s=>{ln=17+n.length*53,s.lineJoin=s.lineCap="round",jh=!0;try{i(s,t,e)}finally{jh=!1}}},ts="rgba(52,34,40,.72)",Ze=Math.PI*2;function w(n,t,e,i=1.8){n.beginPath(),t(n),n.fillStyle=e,n.fill(),i&&(n.strokeStyle=ts,n.lineWidth=i,n.stroke())}var ft=(n,t,e,i,s=6)=>r=>r.roundRect(n,t,e,i,s),q=(n,t,e,i=e,s=0)=>r=>r.ellipse(n,t,e,i,s,0,Ze),Pe=n=>t=>{t.moveTo(...n[0]);for(let e of n.slice(1))t.lineTo(...e);t.closePath()};function re(n,t,e,i,s,...r){let o=n.createLinearGradient(t,e,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function wt(n,t,e,i=ts){if(n.strokeStyle=i,n.lineWidth=e,n.beginPath(),n.moveTo(...t[0]),t.length===3)n.quadraticCurveTo(...t[1],...t[2]);else for(let s of t.slice(1))n.lineTo(...s);n.stroke()}function ke(n,t,e,i,s){let r=n.createRadialGradient(t,e,0,t,e,i);r.addColorStop(0,s),r.addColorStop(1,"rgba(255,220,140,0)"),n.save(),jh&&(n.globalCompositeOperation="source-atop"),n.fillStyle=r,n.fillRect(t-i,e-i,i*2,i*2),n.restore()}function Pg(n,t,e,i,s){w(n,r=>{r.moveTo(t-8,i+s*.3),r.quadraticCurveTo(t,i-s*.6,(t+e)/2,i-s*.7),r.quadraticCurveTo(e,i-s*.6,e+8,i+s*.3);for(let o=e;o>t;o-=34){let a=s*(.35+zt()*.6);r.quadraticCurveTo(o-8,i+a+10,o-17,i+s*.2)}r.closePath()},"#fbfdff",1.4)}function yi(n,t,e,i,s,r=5){w(n,o=>{for(let a=0;a<r*2;a++){let l=-Math.PI/2+a*Math.PI/r,c=a%2?i*.45:i;a?o.lineTo(t+Math.cos(l)*c,e+Math.sin(l)*c):o.moveTo(t+Math.cos(l)*c,e+Math.sin(l)*c)}o.closePath()},s,1.4)}function $r(n,t,e,i,s){w(n,q(t-16*i,e,18*i,11*i,-.4),s,1.2),w(n,q(t+16*i,e,18*i,11*i,.4),s,1.2),w(n,q(t,e,7*i),s,1.2)}function fl(n,t,e,i,s,r,o){w(n,ft(t,e,i,s,6),r),w(n,ft(t-6,e-4,i+12,s*.22,6),r),n.fillStyle=o,n.fillRect(t+i/2-i*.07,e-4,i*.14,s+4),$r(n,t+i/2,e-10,Math.min(i,s)/90,o)}function Es(n,t,e,i){n.save(),n.textAlign="center",n.fillStyle=e,n.shadowColor="rgba(0,0,0,.3)",n.shadowBlur=12,Fi(n,t,460,i,680,72,Ce,"italic 700"),n.restore()}function Ts(n,t){w(n,ft(70,70,780,890,24),t,0)}function mu(n,t,e=80,i=80,s=760,r=860){for(let o=0;o<t;o++)w(n,q(e+zt()*s,i+zt()*r,2+zt()*4),`rgba(255,255,255,${.5+zt()*.5})`,0)}ze("snowCottage",900,720,n=>{w(n,ft(140,70,70,190,4),"#8a3a2e");for(let[t,e,i]of[[175,40,26],[205,10,20],[240,-10,16]])w(n,q(t,e+20,i),"rgba(240,244,250,.9)",1);w(n,ft(130,330,640,360,6),re(n,0,330,0,690,"#c0623c","#9a4428"));for(let t=360;t<680;t+=36)wt(n,[[140,t],[760,t]],1.2,"rgba(70,30,20,.25)");w(n,Pe([[60,360],[450,70],[840,360]]),re(n,0,70,0,360,"#4a6a8a","#2e4a66")),Pg(n,60,840,345,46),w(n,Pe([[440,90],[450,80],[460,90],[652,232],[248,232]]),"#fbfdff",1.2);for(let[t,e]of[[220,"#ff6b6b"],[300,"#ffd24a"],[380,"#6bd0ff"],[520,"#9bff8a"],[600,"#ff6b6b"],[680,"#ffd24a"]]){let i=380-Math.abs(450-t)*.08;ke(n,t,i,26,"rgba(255,230,150,.8)"),w(n,q(t,i,9,12),e,1)}for(let t of[190,590])ke(n,t+60,470,120,"rgba(255,214,120,.75)"),w(n,ft(t,420,120,110,8),"#ffd877"),wt(n,[[t+60,420],[t+60,530]],5,"#7a3a22"),wt(n,[[t,475],[t+120,475]],5,"#7a3a22"),w(n,ft(t-10,528,140,16,4),"#fbfdff",1.2);w(n,t=>{t.moveTo(380,690),t.lineTo(380,520),t.arc(450,520,70,Math.PI,0),t.lineTo(520,690),t.closePath()},"#5e2a1a");for(let t=0;t<16;t++){let e=t/16*Ze;w(n,q(450+Math.cos(e)*34,540+Math.sin(e)*34,12,9,e),t%2?"#2f7a45":"#3f8f52",.8)}$r(n,450,574,.9,"#d42a2a"),w(n,q(500,610,7),"#f0c050",1),w(n,t=>{t.moveTo(20,720),t.quadraticCurveTo(200,650,450,680),t.quadraticCurveTo(700,650,880,720),t.closePath()},"#fbfdff",1.4)});function Ig(n,t,e,i){w(n,ft(t-i*.04,e-i*.12,i*.08,i*.12,3),"#6a4228");for(let s=0;s<5;s++){let r=e-i*(.1+s*.17),o=i*(.34-s*.055),a=r-i*.26;w(n,Pe([[t,a],[t+o,r],[t-o,r]]),re(n,t-o,0,t+o,0,"#3f7d55","#255a3c","#163f2a"),1.4),w(n,l=>{l.moveTo(t-o*.95,r),l.quadraticCurveTo(t-o*.4,r-i*.06,t,r-i*.03),l.quadraticCurveTo(t+o*.4,r-i*.07,t+o*.95,r),l.quadraticCurveTo(t,r+i*.03,t-o*.95,r)},"#f6faff",1)}w(n,s=>{s.moveTo(t,e-i*.95),s.lineTo(t+i*.06,e-i*.84),s.lineTo(t-i*.06,e-i*.84),s.closePath()},"#f6faff",1)}ze("snowPine",380,640,n=>Ig(n,190,630,620));ze("santa",440,560,n=>{w(n,Pe([[300,150],[420,230],[400,400],[260,380]]),"#9a6a3a"),w(n,q(350,160,50,30),"#9a6a3a"),wt(n,[[320,170],[350,185],[380,170]],3);for(let t of[-1,1])w(n,ft(220+t*40-26,470,52,80,14),"#2b2224");w(n,Pe([[120,480],[160,250],[280,250],[320,480]]),re(n,0,250,0,480,"#e03a36","#b21f22")),w(n,ft(116,462,208,28,12),"#fbf7f0"),w(n,ft(212,250,16,220,4),"#fbf7f0",1.2),w(n,ft(140,380,160,26,4),"#2b2224"),w(n,ft(204,378,32,30,4),"#f0c050",1.4);for(let t of[-1,1])w(n,ft(220+t*92-22,270,44,130,20),"#c92a2a"),w(n,q(220+t*92,410,24,20),"#2f6b45");w(n,q(220,190,58,56),"#f8d2b8"),w(n,t=>{t.moveTo(150,190),t.quadraticCurveTo(150,330,220,345),t.quadraticCurveTo(290,330,290,190),t.quadraticCurveTo(220,230,150,190)},"#fbfbf8"),w(n,q(200,220,22,12,.3),"#fbfbf8",1),w(n,q(240,220,22,12,-.3),"#fbfbf8",1),w(n,q(220,200,11,9),"#e88a7a",1);for(let t of[-1,1])w(n,q(220+t*22,180,5,6),"#2b2224",0);for(let t of[-1,1])w(n,q(220+t*36,205,10,6),"rgba(240,120,110,.45)",0);w(n,t=>{t.moveTo(158,150),t.quadraticCurveTo(210,30,320,110),t.lineTo(290,150),t.closePath()},"#d42a2a"),w(n,ft(150,136,140,30,14),"#fbf7f0"),w(n,q(326,116,18),"#fbf7f0")});ze("reindeer",480,460,n=>{for(let[t,e]of[[150,140],[190,200],[320,310],[360,370]])w(n,ft(Math.min(t,e)-10,280,22,150,10),"#8a5a36");for(let t of[140,200,310,370])w(n,ft(t-13,420,26,22,6),"#3a2a22");w(n,q(260,270,140,70),re(n,0,200,0,340,"#b07a4a","#8a5a36")),w(n,q(260,300,90,34),"#e8cfae",0),w(n,q(118,250,18,26,-.5),"#fbf7f0",1.2),w(n,Pe([[340,240],[380,140],[430,160],[400,260]]),"#a06c40"),w(n,q(410,130,48,40,.2),"#b07a4a"),w(n,q(445,150,24,18,.3),"#d8b48a",1.2),ke(n,462,148,26,"rgba(255,80,80,.7)"),w(n,q(462,148,12),"#e0303a",1.2),w(n,q(400,118,7,8),"#2b2224",0),w(n,q(372,100,18,9,-.7),"#8a5a36",1.2);for(let t of[-1,1]){let e=400+t*16;wt(n,[[e,92],[e+t*10,50],[e+t*30,10]],8,"#6a4228"),wt(n,[[e+t*6,62],[e+t*34,52],[e+t*46,30]],6,"#6a4228"),wt(n,[[e+t*14,36],[e-t*6,20],[e-t*10,4]],6,"#6a4228")}wt(n,[[350,250],[380,230],[420,210]],10,"#c92a2a"),w(n,q(372,262,14),"#f0c050",1.4)});ze("candyCanes",300,420,n=>{for(let[t,e]of[[110,1],[210,.85]]){n.save(),n.translate(t,410),n.scale(e,e);let i=new Path2D("M0 0 L0 -300 C0 -380 -100 -380 -100 -300");n.lineWidth=40,n.strokeStyle=ts,n.stroke(i),n.lineWidth=36,n.strokeStyle="#fbfbf8",n.stroke(i),n.setLineDash([22,22]),n.lineWidth=36,n.strokeStyle="#d42a2a",n.stroke(i),n.restore(),n.setLineDash([])}$r(n,120,150,1,"#2f7a45")});ze("xmasGifts",540,380,n=>{fl(n,40,170,200,200,"#d42a2a","#f0c050"),fl(n,250,210,240,160,"#2f7a45","#fbf7f0"),fl(n,150,60,150,112,"#f0c050","#d42a2a"),fl(n,330,110,110,98,"#6aa8e4","#fbf7f0")});Oe.xmasVillage=(n,t)=>{Ts(n,re(n,0,70,0,960,"#0d1838","#1d3566","#4a6aa0")),n.save(),n.globalAlpha=.5;for(let e=0;e<3;e++)w(n,i=>{i.moveTo(70,380+e*40),i.bezierCurveTo(300,250+e*30,600,470+e*20,850,330+e*40),i.lineTo(850,380+e*40),i.bezierCurveTo(600,520,300,300+e*30,70,430+e*40),i.closePath()},["#3fe0a8","#5ab8f0","#9a7ae8"][e],0);n.restore(),ln=211;for(let e=0;e<160;e++)w(n,q(90+zt()*740,90+zt()*520,1+zt()*2.5),"#fff",0);ke(n,640,330,180,"rgba(255,240,190,.55)"),w(n,q(640,330,95),"#fdf3c4",0),n.fillStyle="rgba(20,24,50,.85)",n.save(),n.translate(510,300),n.scale(.9,.9);for(let e=0;e<3;e++){let i=60+e*70;n.beginPath(),n.ellipse(i,30,26,12,0,0,Ze),n.fill(),n.fillRect(i+14,6,6,20),n.beginPath(),n.moveTo(i+16,6),n.lineTo(i+6,-14),n.lineTo(i+24,-4),n.fill(),n.fillRect(i-20,36,4,22),n.fillRect(i+14,36,4,22)}n.beginPath(),n.moveTo(-60,20),n.quadraticCurveTo(-60,60,-10,60),n.lineTo(40,60),n.lineTo(40,30),n.lineTo(-20,30),n.lineTo(-30,0),n.closePath(),n.fill(),n.fillRect(-60,62,110,5),n.strokeStyle="rgba(20,24,50,.85)",n.lineWidth=2,n.beginPath(),n.moveTo(40,34),n.lineTo(200,30),n.stroke(),n.restore(),w(n,e=>{e.moveTo(70,760),e.quadraticCurveTo(260,640,470,740),e.quadraticCurveTo(680,650,850,720),e.lineTo(850,960),e.lineTo(70,960),e.closePath()},"#dce8f6",0),w(n,e=>{e.moveTo(70,840),e.quadraticCurveTo(330,740,560,830),e.quadraticCurveTo(720,780,850,810),e.lineTo(850,960),e.lineTo(70,960),e.closePath()},"#f4f8fd",0);for(let[e,i,s]of[[150,760,.6],[240,720,.45],[720,730,.55],[800,760,.4]])n.fillStyle="#28406a",n.fillRect(e-40*s,i-70*s,80*s,70*s),n.beginPath(),n.moveTo(e-52*s,i-70*s),n.lineTo(e,i-120*s),n.lineTo(e+52*s,i-70*s),n.fill(),n.fillStyle="#ffd877",n.fillRect(e-12*s,i-50*s,24*s,22*s);mu(n,90),Es(n,t.cover,"#fff5d6",200)};Ge.xmasVillage=n=>{ln=223;for(let t=0;t<40;t++){let e=200+t*26,i=760-t*12+Math.sin(t)*20;w(n,q(e+t%2*22,i,9,13,.6),"rgba(160,180,210,.35)",0)}for(let t=0;t<160;t++)w(n,q(zt()*1400,zt()*1e3,2+zt()*3),"rgba(170,200,240,.45)",0)};ze("fireplace",900,660,n=>{w(n,ft(80,120,740,540,8),re(n,0,120,0,660,"#d8c2a8","#b89e80")),n.save(),n.beginPath(),n.rect(84,124,732,532),n.clip();for(let t=150;t<650;t+=44)for(let e=50+t/44%2*40;e<830;e+=80)w(n,ft(e,t,74,38,4),"rgba(160,100,70,.28)",0);n.restore(),w(n,ft(40,100,820,50,8),"#7a4a2e"),w(n,t=>{t.moveTo(250,660),t.lineTo(250,360),t.arc(450,360,200,Math.PI,0),t.lineTo(650,660),t.closePath()},"#2a1a16"),ke(n,450,560,230,"rgba(255,170,60,.85)"),w(n,ft(320,590,260,34,14),"#6a3a1e"),w(n,ft(350,565,220,30,14),"#8a4a26");for(let[t,e,i]of[[390,170,"#f04a1a"],[450,230,"#ff7a1a"],[510,160,"#f04a1a"],[450,150,"#ffd24a"],[420,110,"#ffe68a"],[485,100,"#ffe68a"]])w(n,s=>{s.moveTo(t-40,575),s.quadraticCurveTo(t-46,575-e*.6,t,575-e),s.quadraticCurveTo(t+46,575-e*.6,t+40,575),s.closePath()},i,0);for(let t=70;t<840;t+=30)w(n,q(t,100+Math.sin(t/40)*8,22,14,t/50),t%60?"#2f7a45":"#3f8f52",.8);for(let t of[150,330,570,750])w(n,q(t,96,10),"#d42a2a",1);for(let[t,e]of[[170,"#d42a2a"],[320,"#2f7a45"],[580,"#d42a2a"],[730,"#2f7a45"]]){w(n,i=>{i.moveTo(t-30,150),i.lineTo(t+30,150),i.lineTo(t+30,260),i.quadraticCurveTo(t+30,300,t+70,300),i.quadraticCurveTo(t+96,330,t+60,340),i.lineTo(t-10,340),i.quadraticCurveTo(t-30,330,t-30,290),i.closePath()},e),w(n,ft(t-36,140,72,34,10),"#fbf7f0");for(let i=0;i<3;i++)w(n,q(t-10+i*14,220+i*24,5),"#fbf7f0",0)}for(let t of[200,700])w(n,ft(t-12,40,24,62,4),"#fbf3e0"),ke(n,t,30,40,"rgba(255,210,120,.9)"),w(n,q(t,28,7,14),"#ffb030",0)});ze("xmasTreeBig",600,860,n=>{w(n,Pe([[230,860],[370,860],[390,760],[210,760]]),"#c92a2a"),w(n,ft(200,748,200,26,8),"#e04a3a"),w(n,ft(285,700,30,60,4),"#6a4228");for(let e=0;e<5;e++){let i=720-e*125,s=260-e*46;w(n,r=>{r.moveTo(300,i-190);for(let o=0;o<=8;o++)r.lineTo(300+s-s*2*o/8,i+(o%2?-14:10));r.closePath()},re(n,300-s,0,300+s,0,"#3f8f58","#2a6a44","#184a30"))}for(let e=0;e<4;e++){let i=640-e*125,s=220-e*46;wt(n,[[300-s,i],[300,i+40],[300+s*.9,i-20]],6,"#f0c050")}ln=41;let t=["#e0303a","#f0c050","#6aa8e4","#fbf7f0","#c76ad8"];for(let e=0;e<34;e++){let i=Math.floor(zt()*5),s=700-i*125-zt()*120,r=(260-i*46)*((700-i*125-s+20)/210)*.85,o=300+(zt()*2-1)*r;ke(n,o,s,18,"rgba(255,230,160,.5)"),w(n,q(o,s,11),t[e%t.length],1.2)}ke(n,300,70,90,"rgba(255,230,140,.9)"),yi(n,300,72,52,"#ffd24a")});ze("armchair",480,460,n=>{for(let t of[110,370])w(n,ft(t-10,390,20,64,6),"#5a3220");w(n,ft(100,40,280,280,60),re(n,0,40,0,320,"#b8343c","#8a2028"));for(let t=150;t<360;t+=50)wt(n,[[t,70],[t,290]],2,"rgba(60,10,20,.3)");w(n,ft(80,270,320,130,40),"#a02a32");for(let t of[40,360])w(n,ft(t,180,80,220,36),"#c03a42");n.save(),n.beginPath(),n.moveTo(230,150),n.lineTo(350,160),n.lineTo(366,330),n.lineTo(246,336),n.closePath(),n.fillStyle="#f4e6c8",n.fill(),n.clip();for(let t=0;t<6;t++)n.fillStyle="rgba(47,122,69,.45)",n.fillRect(230+t*26,140,9,210),n.fillRect(220,160+t*30,160,9);n.restore(),n.strokeStyle=ts,n.lineWidth=1.6,n.beginPath(),n.moveTo(230,150),n.lineTo(350,160),n.lineTo(366,330),n.lineTo(246,336),n.closePath(),n.stroke();for(let t=250;t<366;t+=12)wt(n,[[t,334],[t-2,352]],3,"#e8d4b0")});ze("catSleep",400,240,n=>{w(n,q(200,190,180,44),"#6a8ac0"),w(n,q(200,178,160,30),"#86a6d6",0),w(n,q(200,135,110,64),re(n,0,70,0,200,"#f6b46a","#e08a3a"));for(let t=0;t<4;t++)wt(n,[[150+t*30,85],[145+t*30,105],[150+t*30,125]],4,"rgba(160,80,20,.5)");wt(n,[[300,160],[330,110],[270,80]],22,ts),wt(n,[[300,160],[330,110],[270,80]],18,"#e89a4a"),w(n,q(110,140,52,44),"#f6b46a");for(let t of[-1,1])w(n,Pe([[110+t*20,108],[110+t*44,80],[110+t*44,122]]),"#f0a050",1.4);for(let t of[-1,1])wt(n,[[110+t*22,142],[110+t*14,148],[110+t*6,142]],3);w(n,q(110,156,5,4),"#e86a6a",0),n.fillStyle="rgba(80,100,160,.8)",n.font=`700 34px ${Ce}`,n.fillText("z",60,70),n.font=`700 24px ${Ce}`,n.fillText("z",40,40)});ze("cocoa",340,280,n=>{for(let[t,e]of[[90,"#d42a2a"],[230,"#2f7a45"]]){for(let i=0;i<2;i++)wt(n,[[t-14+i*26,110],[t-30+i*26,70],[t-10+i*26,20]],6,"rgba(255,255,255,.7)");w(n,i=>{i.arc(t+64,190,30,-1.2,1.2)},"rgba(0,0,0,0)",10),wt(n,[[t+58,165],[t+96,190],[t+58,220]],12,e),w(n,ft(t-64,120,128,150,22),e),w(n,q(t,124,62,14),"#6a3a1e");for(let i=0;i<4;i++)w(n,ft(t-40+i*20,108+i%2*6,18,16,4),"#fbf7f0",1);for(let i=0;i<6;i++)w(n,q(t-40+i*16,200,4),"#fbf7f0",0)}});Oe.xmasHearth=(n,t)=>{Ts(n,re(n,0,70,0,960,"#2f5a46","#244a3a"));for(let e=90;e<850;e+=60)w(n,ft(e,70,24,890,0),"rgba(255,240,200,.06)",0);ln=233;for(let e=120;e<940;e+=90)for(let i=120+e/90%2*30;i<830;i+=120)yi(n,i,e,8,"rgba(255,214,120,.35)",4);w(n,ft(240,330,440,420,16),"#5a3a26",0),w(n,ft(262,352,396,376,6),re(n,0,352,0,728,"#0e1a3a","#2c4a7a")),ln=241;for(let e=0;e<40;e++)w(n,q(270+zt()*380,360+zt()*360,2+zt()*3),"#fff",0);w(n,q(560,450,40),"#fdf3c4",0),w(n,e=>{e.moveTo(262,640),e.quadraticCurveTo(420,590,658,650),e.lineTo(658,728),e.lineTo(262,728),e.closePath()},"#eef4fb",0),w(n,ft(452,352,16,376,0),"#5a3a26",0),w(n,ft(262,532,396,14,0),"#5a3a26",0),w(n,ft(226,738,468,26,6),"#6a4a30",0);for(let e=90;e<840;e+=28)w(n,q(e,120+Math.sin(e/50)*26,20,13,e/40),e%56?"#2f7a45":"#3f8f52",0);for(let e=120;e<840;e+=90)ke(n,e,130+Math.sin(e/50)*26,26,"rgba(255,220,140,.7)"),w(n,q(e,130+Math.sin(e/50)*26,8,11),["#ff6b6b","#ffd24a","#6bd0ff"][e/90%3|0],0);Es(n,t.cover,"#ffe9b0",250)};Ge.xmasHearth=n=>{for(let t=0;t<1e3;t+=90)for(let e=t/90%2?-100:0;e<1400;e+=260)w(n,ft(e,t,256,86,4),"rgba(140,90,50,.16)",0);w(n,q(700,620,420,230),"rgba(170,40,50,.55)",0),w(n,q(700,620,360,190),"rgba(240,220,180,.35)",0),w(n,q(700,620,290,150),"rgba(170,40,50,.45)",0)};function Qh(n,t,e,i,s,r){for(let o=0;o<14;o++){let a=o/14*Ze;w(n,q(t+Math.cos(a)*i*.55,e+Math.sin(a)*i*.55,i*.5,i*.36,a),s,.6)}w(n,q(t,e,i*.55),r,.8)}function Lg(n,t,e,i,s){w(n,Pe([[t-i/2,e],[t+i/2,e],[t+i*.38,e+s],[t-i*.38,e+s]]),"#c8643a"),w(n,ft(t-i/2-6,e-8,i+12,22,6),"#d8784a")}function ul(n,t,e,i,s,r){wt(n,[[t,e],[(t+i)/2+20,(e+s)/2],[i,s]],8,"#5e3a24");for(let o=0;o<16;o++){let a=.3+o/16*.7,l=t+(i-t)*a+zt()*50-25,c=e+(s-e)*a+zt()*50-25;for(let h=0;h<5;h++)w(n,q(l+Math.cos(h*1.26)*9,c+Math.sin(h*1.26)*9,8),r[o%r.length],0);w(n,q(l,c,4),"#c2185b",0)}}ze("flowerBike",820,600,n=>{for(let t of[190,630]){w(n,q(t,480,108),"rgba(0,0,0,0)",0),n.strokeStyle=ts,n.lineWidth=14,n.beginPath(),n.arc(t,480,104,0,Ze),n.stroke(),n.strokeStyle="#3a3a3a",n.lineWidth=10,n.beginPath(),n.arc(t,480,104,0,Ze),n.stroke();for(let e=0;e<12;e++){let i=e/12*Ze;wt(n,[[t,480],[t+Math.cos(i)*100,480+Math.sin(i)*100]],1.5,"#888")}w(n,q(t,480,12),"#c8c8c8",1.2)}for(let[t,e]of[[[190,480],[380,470]],[[380,470],[330,320]],[[330,320],[190,480]],[[330,320],[560,330]],[[560,330],[380,470]],[[560,330],[630,480]],[[560,330],[585,260]]])wt(n,[t,e],14,ts),wt(n,[t,e],10,"#2f6aa8");wt(n,[[560,250],[600,250],[620,230]],8,"#3a3a3a"),w(n,q(326,306,34,12),"#3a2a22"),w(n,ft(80,280,200,20,4),"#7a4a2e"),ul(n,170,290,40,60,["#f48fb1","#f8bbd0","#ec6f98"]),ul(n,200,290,250,20,["#f48fb1","#f8bbd0","#ec6f98"]),ul(n,230,290,360,70,["#ffd21f","#ffe45c","#f9b800"]),w(n,Pe([[600,260],[780,260],[760,390],[620,390]]),"#c89a5a");for(let t=280;t<390;t+=22)wt(n,[[606,t],[774,t]],2,"rgba(90,60,30,.4)");for(let[t,e,i]of[[630,230,34],[690,215,38],[750,230,34],[660,250,30],[725,250,30]])Qh(n,t,e,i,"#f9a51a","#e8780a");w(n,ft(680,140,60,40,6),"#d42a2a"),n.fillStyle="#ffe27a",n.font=`700 26px ${Ce}`,n.textAlign="center",n.fillText("Xuân",710,168)});ze("kumquat",480,660,n=>{w(n,Pe([[150,540],[330,540],[310,650],[170,650]]),"#f6f2ea");for(let t=0;t<3;t++)wt(n,[[160+t*6,560+t*30],[320-t*6,560+t*30]],4,"#2a5a9a");w(n,ft(140,528,200,24,8),"#2a5a9a"),wt(n,[[240,530],[230,440],[240,360]],18,"#6a4228"),ln=77;for(let t=0;t<130;t++){let e=zt()*Ze,i=Math.sqrt(zt());w(n,q(240+Math.cos(e)*190*i,250+Math.sin(e)*200*i,22,12,zt()*3),["#2f7a45","#3f8f52","#245e38"][t%3],.6)}for(let t=0;t<46;t++){let e=zt()*Ze,i=Math.sqrt(zt())*.95,s=240+Math.cos(e)*180*i,r=250+Math.sin(e)*190*i;w(n,q(s,r,13),re(n,s-10,r-10,s+10,r+10,"#ffb84a","#f07a10"),1),w(n,q(s-4,r-4,3),"rgba(255,255,255,.6)",0)}for(let[t,e]of[[120,230],[330,180],[200,330],[360,320]])wt(n,[[t+16,e-30],[t+16,e]],2,"#f0c050"),w(n,ft(t,e,32,46,4),"#d42a2a",1.4),w(n,q(t+16,e+20,7),"#f0c050",0)});ze("marigolds",560,320,n=>{for(let[t,e]of[[110,1],[280,1.15],[450,1]]){Lg(n,t,200,150*e,110);for(let[i,s,r]of[[-42,-6,34],[0,-30,40],[42,-6,34],[-20,10,30],[22,12,30]])Qh(n,t+i*e,190+s*e,r*e,t===280?"#ffcf1f":"#f9a51a",t===280?"#f0a000":"#e8780a")}});ze("aoDai",380,660,n=>{ul(n,260,260,360,40,["#f48fb1","#f8bbd0","#ec6f98"]);for(let t of[-1,1])w(n,ft(180+t*22-14,500,28,150,10),"#fbf7f0");w(n,t=>{t.moveTo(150,250),t.lineTo(230,250),t.quadraticCurveTo(250,420,280,620),t.lineTo(200,600),t.closePath()},"#e0303a"),w(n,t=>{t.moveTo(150,250),t.lineTo(230,250),t.quadraticCurveTo(200,430,120,630),t.lineTo(110,590),t.quadraticCurveTo(140,420,150,250)},re(n,0,250,0,630,"#d42a2a","#a81e22")),w(n,ft(140,170,100,120,30),"#d42a2a");for(let t=0;t<6;t++)Qh(n,160+t%3*30,200+Math.floor(t/3)*40,9,"#f0c050","#e89a10");w(n,ft(240,180,30,110,14),"#d42a2a"),w(n,q(260,286,15),"#f6cdb2"),w(n,ft(120,180,30,110,14),"#d42a2a"),w(n,q(140,290,15),"#f6cdb2"),w(n,ft(176,140,28,34,8),"#f6cdb2"),w(n,q(190,100,48,54),"#f6cdb2"),w(n,t=>{t.moveTo(140,100),t.quadraticCurveTo(140,30,190,40),t.quadraticCurveTo(250,30,242,100),t.quadraticCurveTo(250,220,228,260),t.lineTo(212,120),t.quadraticCurveTo(190,70,160,110),t.lineTo(150,180),t.closePath()},"#2b2224");for(let t of[-1,1])wt(n,[[190+t*18-6,104],[190+t*18,100],[190+t*18+6,104]],3);wt(n,[[180,128],[190,134],[200,128]],3,"#c44a4a");for(let t of[-1,1])w(n,q(190+t*26,120,9,5),"rgba(240,120,110,.4)",0);w(n,q(232,66,10),"#ffd21f",1)});Oe.tetMarket=(n,t)=>{Ts(n,re(n,0,70,0,960,"#ffe9c4","#fcd2a6","#f7b98a")),ke(n,460,330,260,"rgba(255,240,200,.9)");let e=[["#f6d36a",90],["#9fd0c8",230],["#f4a48a",370],["#f6d36a",510],["#b8c8f0",650],["#f4a48a",790]];for(let[i,s]of e){let r=430+s/140%2*50;w(n,ft(s-66,r,132,960-r,2),i,1.2),w(n,Pe([[s-76,r],[s,r-40],[s+76,r]]),"#a43a28",1.2);for(let o of[50,170])w(n,ft(s-44,r+o,34,60,3),"#4a6a5a",1),w(n,ft(s+10,r+o,34,60,3),"#4a6a5a",1);w(n,ft(s-56,r+128,112,10,2),"#7a4a2e",0),w(n,Pe([[s+50,r+20],[s+50,r+70],[s+92,r+45]]),"#d42a2a",.8),yi(n,s+64,r+45,7,"#ffd24a")}for(let i=0;i<2;i++){let s=380+i*40;wt(n,[[70,s],[460,s+50],[850,s]],2,"#6a4a2a");for(let r=1;r<12;r++){let o=r/12,a=70+780*o,l=s+200*o*(1-o)*1;w(n,q(a,l+18,14,18),i?"#ffb020":"#d42a2a",1)}}ln=251;for(let i=0;i<60;i++)w(n,q(90+zt()*740,260+zt()*600,6,4,zt()*3),["#f48fb1","#ffd21f"][i%2],0);Es(n,t.cover,"#b3201c",220)};Ge.tetMarket=n=>{for(let t=0;t<1e3;t+=100)for(let e=t/100%2?-60:0;e<1400;e+=120)w(n,ft(e+3,t+3,114,94,6),"rgba(160,90,60,.14)",0);ln=263;for(let t=0;t<120;t++)w(n,q(zt()*1400,zt()*1e3,9,6,zt()*3),["rgba(244,143,177,.8)","rgba(255,210,31,.8)"][t%2],0)};function Dg(n,t,e,i,s,r){for(let o=e;o<s;o+=22)for(let a=t+(o-e)/22%2*14;a<i;a+=28)n.strokeStyle=r,n.lineWidth=3,n.beginPath(),n.arc(a,o,12,0,Math.PI),n.stroke()}ze("lionDance",900,600,n=>{for(let t of[520,600,760,840]){w(n,ft(t-26,420,52,150,20),"#ffd24a"),w(n,q(t,572,40,22),"#fbf7f0");for(let e=0;e<4;e++)w(n,q(t-26+e*17,560,12),"#fbf7f0",.8)}w(n,t=>{t.moveTo(330,200),t.quadraticCurveTo(560,150,880,280),t.quadraticCurveTo(900,380,860,440),t.lineTo(440,450),t.closePath()},re(n,0,150,0,450,"#ffcf3a","#f07a10")),Dg(n,450,230,860,420,"rgba(200,40,30,.55)");for(let t=440;t<870;t+=22)w(n,q(t,450,14,22),t%44?"#fbf7f0":"#ff8ab0",.8);for(let[t,e]of[[880,300],[870,340],[884,380]])w(n,q(t,e,22,16,.6),"#fbf7f0",.8);w(n,q(250,270,230,210),re(n,0,60,0,480,"#e83a2a","#b81e1e")),w(n,t=>{t.moveTo(60,360),t.quadraticCurveTo(250,520,440,360),t.quadraticCurveTo(250,440,60,360)},"#fbf7f0");for(let t=0;t<7;t++)w(n,Pe([[110+t*44,380+Math.sin(t/6*Math.PI)*30],[132+t*44,380+Math.sin(t/6*Math.PI)*30],[121+t*44,410+Math.sin(t/6*Math.PI)*30]]),"#fbf7f0",1);w(n,q(250,120,160,70),"#2f8f52");for(let t=0;t<18;t++){let e=Math.PI+t/17*Math.PI;w(n,q(250+Math.cos(e)*200,260+Math.sin(e)*190,26,18,e),t%2?"#fbf7f0":"#ff8ab0",1)}w(n,q(250,90,34),re(n,220,60,280,120,"#e8f4ff","#8ab0d8"),2),ke(n,240,80,20,"rgba(255,255,255,.9)"),w(n,t=>{t.moveTo(240,58),t.quadraticCurveTo(246,16,272,6),t.quadraticCurveTo(262,34,262,58),t.closePath()},"#ffd24a");for(let t of[-1,1]){let e=250+t*90;w(n,q(e,220,58,52),"#fbf7f0",2),w(n,q(e+t*6,226,30,34),"#2b2224"),w(n,q(e+t*14,212,10),"#fff",0);for(let i=0;i<6;i++)wt(n,[[e-50+i*20,172],[e-54+i*20,150]],5,"#2b2224");w(n,i=>{i.moveTo(e-64,168),i.quadraticCurveTo(e,130,e+64,168),i.quadraticCurveTo(e,150,e-64,168)},"#ffd24a")}for(let t=0;t<9;t++)w(n,q(130+t*30,452+Math.sin(t/8*Math.PI)*26,13,28),"#fbf7f0",1);w(n,t=>{t.moveTo(196,262),t.quadraticCurveTo(250,236,304,262),t.quadraticCurveTo(330,318,286,334),t.lineTo(214,334),t.quadraticCurveTo(170,318,196,262)},"#ffd24a"),w(n,ft(236,254,28,60,12),"#f07a10",0);for(let t of[-1,1])w(n,q(250+t*26,318,11,8),"#a81e1e",1);for(let t=0;t<6;t++)w(n,q(150+t*40,340,8),"#ffd24a",.8)});ze("ongDia",400,600,n=>{for(let t of[-1,1])w(n,ft(200+t*40-22,490,44,100,12),"#2b2224");w(n,q(200,400,150,130),re(n,0,270,0,530,"#f6c84a","#d89a1a")),w(n,q(200,420,90,90),"#f8d8b8"),wt(n,[[200,380],[200,470]],2,"rgba(160,100,80,.4)"),w(n,ft(60,330,280,26,10),"#d42a2a"),w(n,Pe([[330,230],[400,150],[400,320]]),"#e8d29a");for(let t=0;t<6;t++)wt(n,[[330,240+t*4],[398,160+t*30]],2,"rgba(140,100,40,.6)");w(n,q(330,250,22,18),"#f8d8b8"),w(n,q(200,170,116,112),re(n,0,60,0,280,"#ffc0b0","#f49a8a"));for(let t of[-1,1])wt(n,[[200+t*56-24,140],[200+t*56,124],[200+t*56+24,140]],7),w(n,q(200+t*66,190,22,14),"rgba(240,80,90,.4)",0);w(n,t=>{t.moveTo(130,200),t.quadraticCurveTo(200,300,270,200),t.quadraticCurveTo(200,230,130,200)},"#b8303a"),w(n,t=>{t.moveTo(150,210),t.quadraticCurveTo(200,240,250,210),t.lineTo(245,220),t.quadraticCurveTo(200,245,155,220),t.closePath()},"#fbf7f0",0),w(n,q(200,100,70,20),"rgba(255,255,255,.3)",0)});ze("lionDrum",440,420,n=>{for(let[t,e]of[[[100,400],[160,230]],[[340,400],[280,230]],[[220,410],[220,260]]])wt(n,[t,e],18,ts),wt(n,[t,e],14,"#7a4a2e");w(n,ft(80,130,280,170,30),re(n,0,130,0,300,"#e03a2a","#a81e1e")),w(n,q(220,130,140,40),"#f4e2c0"),w(n,q(220,130,90,24),"rgba(200,160,100,.35)",0);for(let t=96;t<350;t+=22)w(n,q(t,150,5),"#f0c050",.8),w(n,q(t,282,5),"#f0c050",.8);w(n,q(220,215,36),"#f0c050",1.4),n.fillStyle="#b81e1e",n.font=`700 40px ${Ce}`,n.textAlign="center",n.fillText("福",220,230),wt(n,[[300,40],[250,110]],10,"#7a4a2e"),wt(n,[[150,30],[200,108]],10,"#7a4a2e"),w(n,q(300,36,12),"#d42a2a",1),w(n,q(150,26,12),"#d42a2a",1)});Oe.tetLion=(n,t)=>{Ts(n,re(n,0,70,0,960,"#2a0e2e","#6a1430","#b8302a")),ln=271;for(let[e,i,s,r]of[[200,330,110,"#ffd24a"],[650,280,130,"#ff7aa8"],[430,470,90,"#7ad8ff"],[760,520,80,"#ffd24a"],[140,560,70,"#ff9a4a"]]){ke(n,e,i,s*.8,"rgba(255,230,180,.35)");for(let o=0;o<24;o++){let a=o/24*Ze,l=s*(.75+zt()*.3);wt(n,[[e+Math.cos(a)*s*.2,i+Math.sin(a)*s*.2],[e+Math.cos(a)*l,i+Math.sin(a)*l]],3,r),w(n,q(e+Math.cos(a)*(l+8),i+Math.sin(a)*(l+8),4),r,0)}}n.fillStyle="#3a0e1e";for(let[e,i,s]of[[160,220,170],[460,300,230],[760,220,160]]){let r=840-s;n.fillRect(e-i/2+20,r+40,i-40,s+120),n.beginPath(),n.moveTo(e-i/2-20,r+50),n.quadraticCurveTo(e-i/4,r+30,e,r),n.quadraticCurveTo(e+i/4,r+30,e+i/2+20,r+50),n.closePath(),n.fill(),n.fillStyle="#ffcf6a";for(let o=0;o<3;o++)n.fillRect(e-50+o*40,r+80,22,30);n.fillStyle="#3a0e1e"}for(let e=1;e<9;e++){let i=70+e*87,s=760+Math.sin(e)*10;ke(n,i,s,34,"rgba(255,120,80,.6)"),w(n,q(i,s,18,22),"#e83a2a",1)}Es(n,t.cover,"#ffe27a",200)};Ge.tetLion=n=>{ln=281;for(let t=0;t<260;t++)w(n,ft(zt()*1400,zt()*1e3,14,7,2),["rgba(220,40,30,.55)","rgba(240,190,60,.55)"][t%2],0);for(let t=120;t<1400;t+=240)for(let e=120;e<1e3;e+=240)n.strokeStyle="rgba(180,60,30,.25)",n.lineWidth=6,n.beginPath(),n.arc(t,e,60,0,Ze),n.stroke()};var dn=["#e8403a","#f0c040","#3a7ad8","#4ab870","#a858d0","#ff8a3a"];function Kh(n,t,e,i,s,r){w(n,a=>{a.moveTo(t,e+s),a.lineTo(t,e+i/2),a.arc(t+i/2,e+i/2,i/2,Math.PI,0),a.lineTo(t+i,e+s),a.closePath()},re(n,0,e,0,e+s,...r),2.4),wt(n,[[t+i/2,e+4],[t+i/2,e+s]],2,"rgba(60,40,40,.6)");for(let a=1;a<3;a++)wt(n,[[t,e+i/2+(s-i/2)*a/3],[t+i,e+i/2+(s-i/2)*a/3]],2,"rgba(60,40,40,.6)")}function Ug(n,t,e,i){ke(n,t,e,i*1.8,"rgba(255,220,150,.7)"),w(n,q(t,e,i+10),"#e8dcc4",2);for(let s=0;s<12;s++){let r=s/12*Ze,o=(s+1)/12*Ze;w(n,a=>{a.moveTo(t,e),a.arc(t,e,i,r,o),a.closePath()},dn[s%dn.length],1.6)}for(let s=0;s<12;s++){let r=(s+.5)/12*Ze;w(n,q(t+Math.cos(r)*i*.62,e+Math.sin(r)*i*.62,i*.13),"rgba(255,255,255,.55)",0)}w(n,q(t,e,i*.3),"#f0c040",1.6),yi(n,t,e,i*.2,"#fff6d0")}function Xr(n,t,e=26){for(let i=0;i<t.length-1;i++){let[s,r]=t[i],[o,a]=t[i+1],l=Math.max(1,Math.round(Math.hypot(o-s,a-r)/e));for(let c=0;c<l;c++){let h=s+(o-s)*c/l,f=r+(a-r)*c/l;ke(n,h,f,14,"rgba(255,230,150,.75)"),w(n,q(h,f,5,6),dn[(i*7+c)%dn.length],.8)}}}function pu(n,t,e,i,s="#f0c040"){w(n,ft(t-4*i,e,8*i,40*i,2),s,1.2),w(n,ft(t-14*i,e+10*i,28*i,8*i,2),s,1.2)}function qr(n,t,e,i,s="smile"){w(n,q(t,e,i),"#f8d2b8",1.4);for(let r of[-1,1])w(n,q(t+r*i*.36,e-i*.05,i*.09,i*.12),"#2b2224",0);for(let r of[-1,1])w(n,q(t+r*i*.55,e+i*.3,i*.18,i*.11),"rgba(240,120,110,.45)",0);s==="sing"?w(n,q(t,e+i*.42,i*.16,i*.2),"#a83a3a",0):wt(n,[[t-i*.22,e+i*.35],[t,e+i*.5],[t+i*.22,e+i*.35]],2.4,"#a83a3a")}ze("church",900,900,n=>{w(n,ft(290,846,320,54,4),"#cfc8bc"),w(n,ft(320,820,260,30,4),"#ddd6ca");for(let t of[130,650])w(n,ft(t,330,120,530,4),re(n,0,330,0,860,"#f8f0e0","#e4d6bc")),w(n,Pe([[t-12,340],[t+60,170],[t+132,340]]),re(n,t,0,t+120,0,"#5a7ac0","#2e4a8a")),pu(n,t+60,128,1,"#f0c040"),Kh(n,t+34,390,52,130,["#3a7ad8","#a858d0","#e8403a"]),Kh(n,t+34,580,52,130,["#f0c040","#4ab870","#3a7ad8"]),w(n,q(t+60,365,16),"#f0c040",1.4);w(n,ft(240,430,420,430,4),re(n,0,430,0,860,"#fbf4e6","#eadcc2")),w(n,Pe([[226,440],[450,286],[674,440]]),re(n,0,286,0,440,"#d4605a","#a8383a")),w(n,ft(370,160,160,290,4),re(n,0,160,0,450,"#fbf4e6","#eadcc2")),w(n,Pe([[356,172],[450,24],[544,172]]),re(n,356,0,544,0,"#6a8ad0","#2e4a8a")),pu(n,450,-12,1.1,"#ffd24a"),ke(n,450,6,50,"rgba(255,230,140,.8)"),w(n,q(450,236,30),"#fbf4e6",1.6),w(n,q(450,236,24),"#f6e8c8",0),wt(n,[[450,236],[450,218]],3,"#2b2224"),wt(n,[[450,236],[464,240]],3,"#2b2224"),w(n,t=>{t.moveTo(418,440),t.lineTo(418,330),t.arc(450,330,32,Math.PI,0),t.lineTo(482,440),t.closePath()},"#2b3a5a"),w(n,q(450,360,20,24),"#f0c040",1.4),wt(n,[[450,384],[450,398]],4,"#a8781a"),Ug(n,450,560,74),ke(n,450,760,140,"rgba(255,200,110,.8)"),w(n,t=>{t.moveTo(384,820),t.lineTo(384,720),t.arc(450,720,66,Math.PI,0),t.lineTo(516,820),t.closePath()},re(n,0,660,0,820,"#ffe6a0","#ffb84a"),3),wt(n,[[450,660],[450,820]],3,"#a8681a");for(let t=0;t<14;t++){let e=t/14*Ze;w(n,q(450+Math.cos(e)*26,636+Math.sin(e)*26,10,7,e),t%2?"#2f7a45":"#3f8f52",.8)}$r(n,450,660,.7,"#d42a2a");for(let t of[270,590])Kh(n,t,640,50,120,["#e8403a","#f0c040","#4ab870"]);Xr(n,[[226,440],[450,286],[674,440]]),Xr(n,[[356,172],[450,24],[544,172]],24),Xr(n,[[118,340],[190,170],[262,340]],24),Xr(n,[[638,340],[710,170],[782,340]],24)});ze("starLanterns",380,540,n=>{for(let[t,e,i,s,r]of[[120,210,92,"#e8403a","#ffb0a0"],[270,360,78,"#f0c040","#fff0a0"],[110,440,50,"#3a7ad8","#a8d0ff"]]){wt(n,[[t,0],[t,e-i]],2.4,"#6a4a2a"),ke(n,t,e,i*1.5,"rgba(255,220,140,.6)"),yi(n,t,e,i,s),yi(n,t,e,i*.58,r),w(n,q(t,e,i*.16),"#fff6d0",1);for(let o=-2;o<=2;o++)wt(n,[[t+o*5,e+i*.5],[t+o*7,e+i*.5+60]],2.5,s)}});ze("choirKids",560,500,n=>{let t=(e,i,s,r)=>{n.save(),n.translate(e,500),n.scale(i,i),w(n,Pe([[-70,0],[-48,-230],[48,-230],[70,0]]),s),w(n,Pe([[-58,-170],[-46,-240],[46,-240],[58,-170],[0,-140]]),"#fbf7f0"),w(n,ft(-46,-210,92,62,6),"#d42a2a"),w(n,ft(-42,-206,40,54,3),"#fbf7f0",1),w(n,ft(2,-206,40,54,3),"#fbf7f0",1);for(let o of[-1,1])w(n,q(o*50,-182,14,12),"#f8d2b8",1.2);w(n,q(0,-296,58,56),r),qr(n,0,-282,48,"sing"),w(n,o=>{o.moveTo(-52,-300),o.quadraticCurveTo(0,-360,52,-300),o.quadraticCurveTo(0,-318,-52,-300)},r,0),n.restore()};t(110,1,"#c92a2a","#3a2a22"),t(280,1.12,"#2a5aa8","#6a3a1e"),t(450,.96,"#2f7a45","#2b2224"),n.textAlign="center";for(let[e,i,s,r]of[[60,70,"#e8403a","♪"],[200,40,"#3a7ad8","♫"],[360,60,"#a858d0","♪"],[500,90,"#f0a020","♫"]])n.fillStyle=s,n.font=`700 54px ${Ce}`,n.fillText(r,e,i+40)});ze("poinsettia",320,340,n=>{w(n,Pe([[90,240],[230,240],[214,336],[106,336]]),re(n,0,240,0,336,"#f0c040","#c8901a")),w(n,ft(80,230,160,24,8),"#d8a830"),$r(n,160,282,.8,"#d42a2a");for(let[t,e,i,s]of[[110,7,"#2f7a45",.2],[92,7,"#d42a2a",0],[64,6,"#e8403a",.5]])for(let r=0;r<e;r++){let o=s+r/e*Ze;w(n,q(160+Math.cos(o)*t*.5,130+Math.sin(o)*t*.42,t*.52,t*.2,o),i,1.2)}for(let t=0;t<6;t++)w(n,q(150+t%3*10,124+Math.floor(t/3)*10,5),"#f0c040",.6)});Oe.xmasChurch=(n,t)=>{Ts(n,re(n,0,70,0,960,"#120f3a","#2a2470","#5a3a8a")),ln=301;for(let e=0;e<140;e++)w(n,q(90+zt()*740,90+zt()*600,1+zt()*2.4),"#fff",0);for(let e=0;e<40;e++){let i=90+zt()*740,s=500+zt()*300;ke(n,i,s,20+zt()*30,["rgba(255,120,120,.45)","rgba(255,220,120,.45)","rgba(120,180,255,.45)","rgba(140,255,170,.4)"][e%4])}ke(n,640,330,170,"rgba(255,240,190,.6)");for(let e=0;e<8;e++){let i=e/8*Ze;wt(n,[[640,330],[640+Math.cos(i)*(e%2?70:140),330+Math.sin(i)*(e%2?70:140)]],3,"rgba(255,240,190,.8)")}wt(n,[[640,330],[430,470],[180,520]],6,"rgba(255,240,200,.5)"),yi(n,640,330,34,"#fff6d0",4),n.fillStyle="#1a1840";for(let e=0;e<14;e++){let i=70+e*58,s=60+e*37%90;n.fillRect(i,900-s,50,s+60),n.fillStyle="#ffd877";for(let r=0;r<3;r++)(e+r)%2&&n.fillRect(i+10+r*12,900-s+16,8,10);n.fillStyle="#1a1840"}w(n,ft(70,890,780,70,0),"#2a2458",0),Xr(n,[[70,120],[250,170],[460,130],[670,175],[850,125]],30),Es(n,t.cover,"#ffe9a8",250)};Ge.xmasChurch=n=>{for(let t=0;t<1e3;t+=60)for(let e=t/60%2?-40:0;e<1400;e+=80)w(n,ft(e+4,t+4,72,52,14),"rgba(110,100,140,.16)",0);w(n,Pe([[600,0],[800,0],[900,1e3],[500,1e3]]),"rgba(180,40,50,.5)",0),w(n,Pe([[620,0],[780,0],[870,1e3],[530,1e3]]),"rgba(200,60,60,.35)",0),ln=311;for(let t=0;t<50;t++)ke(n,zt()*1400,zt()*1e3,30,["rgba(255,200,120,.35)","rgba(150,180,255,.3)"][t%2])};ze("nativity",900,640,n=>{ke(n,450,30,70,"rgba(255,240,180,.95)"),yi(n,450,34,28,"#ffe27a"),w(n,ft(150,220,600,420,4),re(n,0,220,0,640,"#8a5a36","#5e3a22"));for(let t=170;t<740;t+=40)wt(n,[[t,230],[t,630]],3,"rgba(50,30,20,.35)");ke(n,450,500,300,"rgba(255,214,120,.85)");for(let t of[120,750])w(n,ft(t,190,32,450,6),"#6a4228");w(n,Pe([[50,230],[450,70],[850,230],[820,262],[450,118],[80,262]]),re(n,0,70,0,262,"#e8c46a","#b8893a"));for(let t=0;t<30;t++){let e=70+t*26;wt(n,[[e,240-Math.abs(450-e)*.38+12],[e+6,262-Math.abs(450-e)*.38+30]],3,"#a87a2a")}w(n,q(450,620,360,40),"#e8c46a",1.2);for(let t=0;t<40;t++)wt(n,[[120+t*17,610],[126+t*17,586+t%3*6]],3,"#c89a3a");w(n,t=>{t.moveTo(230,610),t.quadraticCurveTo(200,430,280,330),t.quadraticCurveTo(350,420,340,610),t.closePath()},re(n,0,330,0,610,"#4a7ad8","#2a4a9a")),w(n,ft(262,440,40,60,16),"#fbf7f0",1.2),qr(n,282,368,32),w(n,t=>{t.moveTo(246,380),t.quadraticCurveTo(250,320,282,322),t.quadraticCurveTo(318,320,320,384),t.quadraticCurveTo(300,340,282,344),t.quadraticCurveTo(262,340,246,380)},"#4a7ad8"),ke(n,282,340,50,"rgba(255,240,160,.6)"),wt(n,[[690,300],[690,612]],8,"#6a4228"),w(n,t=>{t.moveTo(560,612),t.quadraticCurveTo(560,400,610,330),t.lineTo(670,330),t.quadraticCurveTo(700,420,680,612),t.closePath()},re(n,0,330,0,612,"#b8783a","#8a5226")),w(n,ft(590,420,90,20,6),"#5e8a4a",1),qr(n,640,290,36),w(n,t=>{t.moveTo(612,300),t.quadraticCurveTo(640,360,668,300),t.quadraticCurveTo(640,320,612,300)},"#7a5236"),w(n,t=>{t.moveTo(598,298),t.quadraticCurveTo(604,240,640,242),t.quadraticCurveTo(676,240,682,298),t.quadraticCurveTo(660,262,640,264),t.quadraticCurveTo(620,262,598,298)},"#e8d8b0"),w(n,q(682,400,14),"#f8d2b8",1),w(n,Pe([[370,520],[530,520],[510,590],[390,590]]),"#8a5a36");for(let t of[390,500])wt(n,[[t,580],[t-14,618]],8,"#6a4228");for(let t=0;t<18;t++)wt(n,[[376+t*9,524],[372+t*9,500+t%3*6]],3,"#e8c46a");ke(n,450,500,70,"rgba(255,250,210,.9)"),w(n,q(456,508,50,22),"#fbf7f0",1.4),qr(n,418,502,18),w(n,q(418,492,30,8),"rgba(255,220,100,.6)",0)});ze("sheep",420,280,n=>{let t=(e,i,s,r)=>{n.save(),n.translate(e,i),n.scale(s*r,s);for(let o of[-50,-20,30,56])w(n,ft(o-8,40,16,60,6),"#3a3434");for(let[o,a,l]of[[-60,0,40],[-20,-24,44],[26,-20,42],[60,4,38],[0,22,46],[-40,28,36],[44,28,36]])w(n,q(o,a,l),"#fbfbf8",1.2);w(n,q(-96,-10,30,36,.3),"#4a4444"),w(n,q(-112,-36,16,8,-.6),"#4a4444",1),w(n,q(-90,-40,22,14),"#fbfbf8",1),w(n,q(-104,-14,4),"#fff",0),n.restore()};t(150,160,1,1),t(310,200,.72,-1)});ze("angel",400,480,n=>{for(let t of[-1,1]){w(n,q(200+t*100,190,120,60,t*-.6),re(n,200,100,200+t*200,260,"#ffffff","#ffe6a8"),1.6);for(let e=0;e<4;e++)wt(n,[[200+t*40,210-e*10],[200+t*(140+e*10),150-e*22]],2,"rgba(200,160,80,.5)")}w(n,Pe([[120,470],[170,220],[230,220],[280,470]]),re(n,0,220,0,470,"#fbf7f0","#e8dcf8")),w(n,ft(160,300,80,16,6),"#f0c040",1),wt(n,[[230,250],[300,200],[330,150]],10,"#e8b030"),w(n,Pe([[320,160],[370,110],[352,176]]),"#f0c040"),w(n,q(250,260,14),"#f8d2b8",1),w(n,q(200,170,50,46),"#f6c84a"),qr(n,200,176,38),w(n,t=>{t.ellipse(200,106,46,12,0,0,Ze)},"rgba(0,0,0,0)",0),n.strokeStyle="#f0c040",n.lineWidth=9,n.beginPath(),n.ellipse(200,104,44,11,0,0,Ze),n.stroke(),ke(n,200,104,60,"rgba(255,230,140,.6)");for(let[t,e]of[[60,80],[340,300],[90,380],[350,60]])yi(n,t,e,12,"#ffe27a",4)});Oe.xmasNativity=(n,t)=>{Ts(n,re(n,0,70,0,960,"#1a1650","#5a3a8a","#e8789a","#ffc08a")),ln=321;for(let e=0;e<120;e++)w(n,q(90+zt()*740,90+zt()*420,1+zt()*2.2),"#fff",0);ke(n,460,330,230,"rgba(255,245,200,.75)");for(let e=0;e<16;e++){let i=e/16*Ze;wt(n,[[460,330],[460+Math.cos(i)*(e%2?90:220),330+Math.sin(i)*(e%2?90:220)]],e%2?2:4,"rgba(255,245,210,.75)")}yi(n,460,330,40,"#fffbe6",4),w(n,e=>{e.moveTo(70,760),e.quadraticCurveTo(300,640,520,730),e.quadraticCurveTo(700,680,850,720),e.lineTo(850,960),e.lineTo(70,960),e.closePath()},"#7a4a7a",0),w(n,e=>{e.moveTo(70,850),e.quadraticCurveTo(360,760,600,840),e.quadraticCurveTo(760,810,850,830),e.lineTo(850,960),e.lineTo(70,960),e.closePath()},"#4a2a5a",0),n.fillStyle="#3a2048",n.fillRect(640,600,90,100),n.beginPath(),n.moveTo(630,604),n.lineTo(685,560),n.lineTo(740,604),n.fill(),n.fillRect(670,520,30,60),n.beginPath(),n.moveTo(664,524),n.lineTo(685,476),n.lineTo(706,524),n.fill(),n.fillRect(682,452,6,26),n.fillRect(674,460,22,6),n.fillStyle="#ffd877",n.beginPath(),n.arc(685,630,12,0,Ze),n.fill(),n.fillRect(676,660,18,40);for(let[e,i]of[[150,160],[210,120],[800,140]]){n.fillStyle="#2a1a3a",n.fillRect(e-5,900-i,10,i);for(let s=0;s<6;s++)n.beginPath(),n.ellipse(e+Math.cos(s*1.05)*30,900-i+Math.sin(s*1.05)*12,40,10,s*1.05,0,Ze),n.fill()}Es(n,t.cover,"#fff3d6",200)};Ge.xmasNativity=n=>{ln=331;for(let t=0;t<420;t++){let e=zt()*1400,i=zt()*1e3,s=zt()*3;wt(n,[[e,i],[e+Math.cos(s)*30,i+Math.sin(s)*30]],3,["rgba(200,150,60,.45)","rgba(170,120,50,.4)"][t%2])}};function Ng(n,t,e,i){w(n,q(t,e,i),"#fbfbf8",1.4);for(let s=0;s<8;s+=2)w(n,r=>{r.moveTo(t,e),r.arc(t,e,i,s/8*Ze,(s+1)/8*Ze),r.closePath()},"#e8403a",0)}ze("gingerHouse",640,660,n=>{w(n,ft(440,90,60,140,4),"#a85a28"),w(n,ft(430,80,80,20,8),"#fbfbf8",1.2),w(n,ft(100,320,440,330,8),re(n,0,320,0,650,"#c87a3a","#a85a28")),w(n,Pe([[50,340],[320,110],[590,340]]),re(n,0,110,0,340,"#9a4e22","#7a3a18"));for(let t=0;t<=14;t++){let e=t/14;w(n,q(50+270*e,340-230*e,16),"#fbfbf8",1),w(n,q(320+270*e,110+230*e,16),"#fbfbf8",1)}ln=351;for(let t=0;t<12;t++){let e=.15+zt()*.7,i=t%2?1:-1,s=320+i*270*e*.85,r=110+230*e*.85+30;w(n,q(s,r,15,12),dn[t%dn.length],1.2)}for(let t=110;t<530;t+=30)wt(n,[[t,336],[t+15,356],[t+30,336]],5,"#fbfbf8");w(n,t=>{t.moveTo(260,650),t.lineTo(260,520),t.arc(320,520,60,Math.PI,0),t.lineTo(380,650),t.closePath()},"#f48fb1",2),wt(n,[[268,520],[320,468],[372,520]],8,"#fbfbf8"),w(n,q(358,590,8),"#f0c040",1);for(let t of[130,420]){w(n,ft(t,420,90,80,10),"#ffe08a",2),wt(n,[[t+45,420],[t+45,500]],6,"#fbfbf8"),wt(n,[[t,460],[t+90,460]],6,"#fbfbf8");for(let e=0;e<5;e++)w(n,q(t+9+e*18,506,9,7),"#fbfbf8",0)}for(let[t,e]of[[200,600],[440,600],[120,560],[520,560]])Ng(n,t,e,24);for(let t=130;t<520;t+=46)w(n,q(t,400,8),dn[(t/46|0)%dn.length],.8)});ze("lollipops",320,560,n=>{for(let[t,e,i,s]of[[100,150,90,0],[230,270,70,2],[110,360,54,4]]){wt(n,[[t,e],[t,560]],12,ts),wt(n,[[t,e],[t,560]],9,"#fbfbf8"),w(n,q(t,e,i),"#fbfbf8",1.6);for(let r=0;r<10;r++)w(n,o=>{o.moveTo(t,e),o.arc(t,e,i,r/10*Ze+r*.05,(r+.5)/10*Ze+r*.05+.3),o.closePath()},dn[(r+s)%dn.length],0);w(n,q(t,e,i*.25),"#fbfbf8",1),w(n,q(t-i*.35,e-i*.4,i*.18,i*.1,-.6),"rgba(255,255,255,.7)",0),$r(n,t,e+i+16,.7,dn[(s+3)%dn.length])}});ze("toySoldier",280,640,n=>{w(n,q(140,620,110,18),"#4ab870",1.6);for(let t of[-1,1])w(n,ft(140+t*26-18,420,36,180,8),"#2a4a9a"),wt(n,[[140+t*26,424],[140+t*26,596]],5,"#fbfbf8"),w(n,ft(140+t*26-22,586,44,30,8),"#2b2224");w(n,ft(84,250,112,190,20),re(n,0,250,0,440,"#e03a36","#b21f22")),wt(n,[[92,260],[188,430]],10,"#fbfbf8"),wt(n,[[188,260],[92,430]],10,"#fbfbf8");for(let t=0;t<4;t++)w(n,q(140,280+t*40,6),"#f0c040",1);for(let t of[-1,1])w(n,ft(140+t*66-16,260,32,150,14),"#d42a2a"),w(n,q(140+t*66,414,16),"#fbfbf8",1.2),w(n,ft(140+t*66-20,250,40,24,10),"#f0c040",1.2);qr(n,140,210,46),w(n,t=>{t.moveTo(110,226),t.quadraticCurveTo(140,216,170,226),t.quadraticCurveTo(140,240,110,226)},"#fbfbf8"),w(n,ft(92,40,96,136,30),"#2b2224"),w(n,ft(88,160,104,22,6),"#f0c040",1.2),w(n,q(176,70,14,30,.3),"#e8403a",1.2),wt(n,[[96,180],[140,252],[184,180]],4,"#f0c040")});Oe.xmasCandy=(n,t)=>{Ts(n,re(n,0,70,0,960,"#ffd6e8","#e8f4ff","#d8f6ea")),ln=361;for(let e=0;e<9;e++){let i=80+e*92;n.save(),n.globalAlpha=.28,w(n,ft(i,70,30,890,0),dn[e%dn.length],0),n.restore()}for(let[e,i,s]of[[150,360,1],[620,300,1.3],[400,470,.8]])for(let[r,o,a]of[[0,0,40],[42,-18,46],[88,0,36],[44,12,48]])w(n,q(e+r*s,i+o*s,a*s,a*.72*s),"rgba(255,255,255,.95)",0);for(let e=0;e<7;e++){let i=130+e*110,s=560+e%2*60;wt(n,[[i,s+50],[i+10,s+140]],2,"#6a4a6a"),w(n,q(i,s,34,42),dn[e%dn.length],1.4),w(n,q(i-10,s-14,8,12,-.4),"rgba(255,255,255,.6)",0)}for(let e=0;e<160;e++)w(n,ft(90+zt()*740,90+zt()*860,14,5,2),dn[e%dn.length],0);for(let e=0;e<40;e++)yi(n,90+zt()*740,90+zt()*860,5+zt()*6,"#ffffff",6);w(n,e=>{e.moveTo(70,860);for(let i=70;i<=850;i+=60)e.quadraticCurveTo(i+30,820,i+60,860);e.lineTo(850,960),e.lineTo(70,960),e.closePath()},"#fbfbf8",0),Es(n,t.cover,"#c2386a",220)};Ge.xmasCandy=n=>{for(let t=0;t<1e3;t+=100)for(let e=0;e<1400;e+=100)(e+t)/100%2&&w(n,ft(e,t,100,100,0),"rgba(244,143,177,.28)",0);ln=371;for(let t=0;t<220;t++)n.save(),n.translate(zt()*1400,zt()*1e3),n.rotate(zt()*3),w(n,ft(-9,-3,18,6,3),dn[t%dn.length],0),n.restore()};Oe.christmas=(n,t)=>{Ts(n,re(n,0,70,0,960,"#0b1e3a","#16365e","#2d5d7c")),n.save(),n.globalAlpha=.45;for(let e=0;e<2;e++)w(n,i=>{i.moveTo(70,330+e*50),i.bezierCurveTo(330,200+e*40,560,440,850,300+e*50),i.lineTo(850,350+e*50),i.bezierCurveTo(560,500,330,260+e*40,70,380+e*50),i.closePath()},["#3fe0a8","#7a9af0"][e],0);n.restore(),ln=381;for(let e=0;e<200;e++)w(n,q(90+zt()*740,90+zt()*640,1+zt()*2.6),"#fff",0);ke(n,700,250,120,"rgba(255,240,190,.5)"),w(n,q(700,250,62),"#fdf3c4",0);for(let e=0;e<13;e++){let i=90+e*62,s=120+zt()*140;w(n,Pe([[i-48,900],[i,900-s],[i+48,900]]),e%2?"#12402e":"#1a5238",0),w(n,Pe([[i-14,900-s*.72],[i,900-s],[i+14,900-s*.72]]),"#eef6ff",0)}w(n,ft(70,860,780,100,20),"#e8f3fa",0),Xr(n,[[70,120],[270,175],[460,130],[660,180],[850,120]],28),mu(n,70),Es(n,t.cover,"#fff5d6",330)};var Et=(n,t=.8)=>new ce({color:n,roughness:t});function xu(n){let t=new WeakMap;return(e,i=!1)=>{if(t.has(e))return t.get(e);let s=new Tn(e);return s.colorSpace=Qe,s.anisotropy=n,i&&(s.userData.keep=!0,t.set(e,s)),s}}var _u=.075,tf=6;function nf(n,t,e,i=0,s=!1){let r=e*(n.width/n.height),o=new Nn(r,e,i?48:1,1).translate(0,e/2,0);if(i){let u=o.attributes.position;for(let p=0;p<u.count;p++)u.setZ(p,i*u.getX(p)**2);o.computeVertexNormals()}let a=new at(o,new ce({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82}));a.position.z=_u,a.receiveShadow=!0;let l=new ce({map:t,alphaTest:.5,side:We,roughness:1});l.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(0.9, 0.84, 0.74);`)};let c=new En(o,l,tf),h=new Me;for(let u=0;u<tf;u++)c.setMatrixAt(u,h.makeTranslation(0,0,_u*u/tf));c.castShadow=!0,c.receiveShadow=!0;let f=new ae;if(f.add(a,c),s){let u=new at(o,new ce({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82,side:fn}));u.position.z=-.004,f.add(u)}return f.userData={front:a,width:r,height:e,source:n},f}var[gu,ef]=Kn(1,1);function sf(n,t){return ef.clearRect(0,0,1,1),ef.drawImage(n,Math.floor(t.x*(n.width-1)),Math.floor((1-t.y)*(n.height-1)),1,1,0,0,gu.width,gu.height),ef.getImageData(0,0,1,1).data[3]>100}var dl=null;function pl(n){if(!dl){let[e,i]=Kn(128,128),s=i.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(50,25,15,.55)"),s.addColorStop(1,"rgba(50,25,15,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),dl=new Tn(e),dl.userData.keep=!0}let t=new at(new Nn(1,1),new un({map:dl,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.scale.set(n*.95,.75,1),t}function yu(n,t,e){let i=l=>{let c=e(df());return c.repeat.set(.5,.5),new ce({map:c,color:l,roughness:.5})},s=i("#c4743c"),r=i("#8a4a26"),o=new ae,a=(l,c,h,f,u,p,_)=>{let g=new at(new De(l,c,h),f);return g.position.set(u,p,_),g.castShadow=g.receiveShadow=!0,o.add(g),g};a(n,.12,.95,s,0,t,0),a(n*.9,t*.72,.08,r,0,t*.6,.3),a(n*.72,t*.4,.03,s,0,t*.6,.35);for(let l of[-1,1])a(.1,t,.8,r,l*(n/2-.12),t/2,0);return a(.55,.025,.4,Et("#fffaf0"),n*.18,t+.075,.1).rotation.y=.2,o}function vu(n){let t=new ae,e=new ce({color:"#d8ae55",metalness:.75,roughness:.3});for(let h of[3.9,3.62]){let f=new at(new Ii(h,.055,12,96,Math.PI),e);f.castShadow=!0,t.add(f)}let i=new ni(new wn([new it(-.17,0),new it(.17,0),new it(0,-.4)]));for(let h=1;h<16;h++){let f=h/16*Math.PI,u=new at(i,new ce({color:n[h%n.length],side:We,roughness:.9}));u.position.set(Math.cos(f)*3.55,Math.sin(f)*3.55,.02),u.castShadow=!0,t.add(u)}let s=new En(new xn(.075,12,10),new ce({color:"#fff6e4",metalness:.1,roughness:.15}),41),r=new Me;for(let h=0;h<=40;h++)s.setMatrixAt(h,r.makeTranslation(Math.cos(h/40*Math.PI)*3.76,Math.sin(h/40*Math.PI)*3.76,0));t.add(s);let o=new xn(.16,10,8).scale(1,1,.55),a=new xn(.06,8,6),l=Et("#ffd45a"),c=n.map(h=>Et(h,.7));for(let h=0;h<30;h++){let f=h/30*.6,u=h%2?f:Math.PI-f,p=3.76+Math.sin(h*2.4)*.2,_=new ae;for(let m=0;m<5;m++){let d=new at(o,c[h%c.length]);d.position.set(Math.cos(m*1.256)*.13,Math.sin(m*1.256)*.13,0),d.castShadow=!0,_.add(d)}let g=new at(a,l);g.position.z=.1,_.add(g),_.position.set(Math.cos(u)*p,Math.sin(u)*p+.1,.1+h%3*.05),_.scale.setScalar(.6+h%4*.12),t.add(_)}return t}function Mu(){let[n,t]=Kn(64,128),e=t.createRadialGradient(32,84,2,32,74,46);e.addColorStop(0,"#fffbe0"),e.addColorStop(.35,"rgba(255,190,80,.95)"),e.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(32,4),t.bezierCurveTo(70,70,56,120,32,122),t.bezierCurveTo(8,120,-6,70,32,4),t.fill();let i=new Pi({map:new Tn(n),blending:ys,depthWrite:!1}),s=new ce({color:"#fff3dc",roughness:.5,emissive:"#ff9a40",emissiveIntensity:.22}),r=new ce({color:"#c89a48",metalness:.8,roughness:.3}),o=new ae;o.userData.flames=[],o.userData.wax=s;let a=[];for(let[h,f,u]of[[-6.4,4.6,1.5],[-7.2,5.6,1],[6.4,4,1.7],[7.1,5.2,1.1]]){let p=new at(new on(.3,.32,u,24),s);p.position.set(h,u/2,f),p.castShadow=!0;let _=new at(new on(.6,.5,.1,28),r);_.position.set(h,.05,f);let g=new Ki(i);g.position.set(h,u+.36,f),g.scale.set(.42,.84,1),o.add(p,_,g),o.userData.flames.push(g),a.push([p,_,g])}let l=[[-6.4,4.6],[-7.2,5.6],[6.4,4],[7.1,5.2]],c=[[-3.5,8.3],[-2.1,8.9],[3.4,8.2],[2.2,8.9]];return o.userData.arrange=h=>(h?c:l).forEach(([f,u],p)=>{for(let _ of a[p])_.position.x=f,_.position.z=u}),o}function bu(n){let[t,e]=Kn(n.width,n.height);e.drawImage(n,0,0);let i=e.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r+=4){let o=s[r]>150&&s[r+1]>120&&s[r]-s[r+2]>45&&s[r]-s[r+1]<70;s[r]=0,s[r+1]=o?82:190,s[r+2]=o?215:0}return e.putImageData(i,0,0),t}function Ui(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}var ue=n=>(n.castShadow=n.receiveShadow=!0,n);function es(n){return new wn(n.map(([t,e])=>new it(t,e)))}function Li(n,t,e){let i=[],s=t*10;for(let r=0;r<s;r++){let o=r/s*Math.PI*2,a=n+e*Math.abs(Math.sin(o*t/2));i.push([Math.cos(o)*a,Math.sin(o)*a])}return es(i)}function Di(n,t,e,i){let s=ue(new at(new An(n,{depth:t,bevelEnabled:!1,curveSegments:8}),e));return s.rotation.x=-Math.PI/2,s.position.y=i,s}function ml(n){let t=new wn;return t.moveTo(0,-n),t.bezierCurveTo(-n*1.7,n*.1,-n*.9,n*1.15,0,n*.45),t.bezierCurveTo(n*.9,n*1.15,n*1.7,n*.1,0,-n),t}function Yr(n,t=5){let e=[];for(let i=0;i<t*2;i++){let s=Math.PI/2+i*Math.PI/t,r=i%2?n*.46:n;e.push([Math.cos(s)*r,Math.sin(s)*r])}return es(e)}function Og(n){let[t,e]=Kn(2048,160),i=Ui(9);e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(0,60);for(let r=0;r<2048;r+=64){let o=78+i()*66;e.bezierCurveTo(r+6,o+8,r+12,o+14,r+24,o+14),e.bezierCurveTo(r+44,o+14,r+40,52,r+64,60)}e.lineTo(2048,0),e.fill(),e.globalCompositeOperation="source-atop",e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=5;for(let r=14;r<2048;r+=64)e.beginPath(),e.moveTo(r,24),e.lineTo(r,62),e.stroke();let s=new Tn(t);return s.colorSpace=Qe,s}function Su(n){let t=new ae,e=Et("#fffaf4",.95),i=Et(n.main,.9),s=Et(n.deep,.9),r=Et(n.cream,.9);t.add(Di(Li(2.62,26,.2),.03,e,.02)),t.add(Di(Li(2.34,22,.1),.03,Et(n.pale,.95),.05));let o=new En(new Or(.06,14).rotateX(-Math.PI/2),i,26),a=new En(new ni(ml(.12)).rotateX(-Math.PI/2),s,22),l=new qe;for(let C=0;C<26;C++){let E=(C+.5)/26*Math.PI*2;l.position.set(Math.cos(E)*2.64,.056,Math.sin(E)*2.64),l.rotation.set(0,0,0),l.updateMatrix(),o.setMatrixAt(C,l.matrix)}for(let C=0;C<22;C++){let E=(C+.5)/22*Math.PI*2;l.position.set(Math.cos(E)*2.2,.085,Math.sin(E)*2.2),l.rotation.set(0,-E+Math.PI/2,0),l.updateMatrix(),a.setMatrixAt(C,l.matrix)}t.add(o,a);function c(C,E,A,I){let S=new at(new on(E-.2,E-.2,A,48),Et(n.core,1));S.position.y=C+A/2,S.receiveShadow=!0,t.add(S);let M=ue(new En(new De(.26,A,.036),Et("#ffffff",.95),I)),L=new Kt;for(let z=0;z<I;z++){let J=z/I*Math.PI*2;l.position.set(Math.cos(J)*(E-.1),C+A/2,Math.sin(J)*(E-.1)),l.rotation.set(0,-J,0),l.updateMatrix(),M.setMatrixAt(z,l.matrix),M.setColorAt(z,L.set(z%2?"#fffaf4":n.pale))}t.add(M),t.add(Di(Li(E+.07,Math.round(E*15),.05),.07,i,C+A)),t.add(Di(Li(E-.2,Math.round(E*13),.06),.03,r,C+A+.07));let G=ue(new at(new on(E+.09,E+.09,.46,72,1,!0),new ce({map:Og(n.main),alphaTest:.5,side:We,roughness:.75})));G.position.y=C+A-.17,t.add(G);let k=ue(new En(new xn(.07,12,9),Et("#fffdf8",.35),Math.round(E*24)));for(let z=0;z<k.count;z++){let J=z/k.count*Math.PI*2;l.position.set(Math.cos(J)*(E+.06),C+.06,Math.sin(J)*(E+.06)),l.rotation.set(0,0,0),l.updateMatrix(),k.setMatrixAt(z,l.matrix)}t.add(k)}c(.08,1.95,1.15,92),c(1.33,1.36,.95,66),c(2.38,.74,.62,40);let h=ue(new En(new xn(.15,16,12).scale(1,1.15,1),Et(n.berry,.35),18)),f=new En(new ni(Yr(.13,6)).rotateX(-Math.PI/2),Et(n.leaf,.9),18),u=0;for(let[C,E,A]of[[1.64,1.46,11],[1.05,2.5,7]])for(let I=0;I<A;I++,u++){let S=I/A*Math.PI*2+.3;l.rotation.set(0,I,0),l.position.set(Math.cos(S)*C,E,Math.sin(S)*C),l.updateMatrix(),h.setMatrixAt(u,l.matrix),l.position.y+=.165,l.updateMatrix(),f.setMatrixAt(u,l.matrix)}t.add(h,f);let p=ue(new at(new on(2.03,2.03,.22,72,1,!0),new ce({color:n.ribbon,side:We,roughness:.5})));p.position.y=.46,t.add(p);let _=new ce({color:n.ribbon,side:We,roughness:.5}),g=new wn;g.moveTo(0,0),g.bezierCurveTo(.2,.42,.75,.46,.78,.06),g.bezierCurveTo(.75,-.36,.2,-.32,0,0);let m=es([[0,0],[.34,-.66],[.5,-.5],[.66,-.6],[.14,0]]),d=new ae;for(let C of[1,-1])for(let[E,A]of[[m,0],[g,.05]]){let I=ue(new at(new An(E,{depth:.04,bevelEnabled:!1}),_));I.scale.x=C,I.position.z=A,d.add(I)}let v=ue(new at(new xn(.15,18,14),_));v.position.z=.1,d.add(v),d.position.set(0,.5,2.06),t.add(d);for(let[C,E]of[[-.32,.12],[.32,.12]]){let A=ue(new at(new on(.05,.05,.5,12),Et(n.deep,.6)));A.position.set(C,3.34,E);let I=new at(new xn(.075,10,10).scale(1,1.9,1),new un({color:"#ffc24a"}));I.position.set(C,3.72,E),t.add(A,I)}let y=ue(new at(new An(Yr(.36),{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}),Et("#ffd45e",.4)));y.position.set(0,3.62,-.04);let x=new at(new on(.025,.025,.4,8),Et("#fff6e0"));return x.position.set(0,3.2,0),t.add(y,x),t}var Zr=.075;function rf(n,t,e){let i=ue(new at(new An(es(n),{depth:Zr*.82,bevelEnabled:!1}),Et(e,1)));return i.position.z=t,i}function Fg(n,t){let e=Ui(31+t*17),i=s=>{let r=[];for(let o=0;o<=1.75;o+=.125){let a=.52+.95*Math.exp(-o*3.1)+.1*Math.sin(o*5+s),l=a*a-n*n,c=o<.4?.2*Math.sin(n*8+s*2)*(.4-o)*2.5:0;r.push([s*Math.max(.05,Math.sqrt(Math.max(0,l))+c+(e()-.5)*.07),o])}return r};return[...i(-1),...i(1).reverse()]}function Bg(){let n=new ae,t=["#c9a36a","#b98f58","#d4b27c","#a97f4c"];for(let d=0,v=-1.05;v<1.1;v+=Zr,d++)n.add(rf(Fg(v,d),v,t[d%4]));for(let d=0;d<7;d++){let v=-.2+d*Zr,y=.16-Math.abs(d-3)*.025;n.add(rf([[.3,1.25],[.8,1.42+y],[1.5,1.36+y],[2.15,1.7+y],[2.2,1.6],[1.6,1.2-y],[.8,1.15-y],[.3,.95]],v,t[(d+1)%4]))}for(let[d,v]of[[1.5,.02],[1.78,.02]]){let y=new at(new on(.014,.014,.72,6),Et("#7a5a38"));y.position.set(d,.98,v),n.add(y)}let e=ue(new at(new De(.46,.05,.22),Et("#a86a3c")));e.position.set(1.64,.62,.02),n.add(e);let i=["#e6cf9c","#dcc08a","#efdcb0"];for(let d=0;d<24;d++){let v=-.75+d*Zr;n.add(rf([[-1.05,1.62],[1.05,1.62],[1.12,1.76],[-1.12,1.76]],v,i[d%3]))}for(let d=0;d<18;d++){let v=-.62+d*Zr,y=d===17,x=es([[-.72,1.76],[.72,1.76],[.72,2.6],[0,3.1],[-.72,2.6]]);if(y){let E=A=>x.holes.push(new Ms(A.map(([I,S])=>new it(I,S))));E([[-.52,1.8],[-.12,1.8],[-.12,2.42],[-.52,2.42]]),E([[.16,2.08],[.52,2.08],[.52,2.44],[.16,2.44]])}let C=ue(new at(new An(x,{depth:Zr*.82,bevelEnabled:!1}),Et(i[d%3],1)));C.position.z=v,n.add(C)}let s=new at(new Nn(1.3,.8),new ce({color:"#ffd98a",emissive:"#ffb648",emissiveIntensity:.55}));s.position.set(0,2.14,.652),n.add(s);for(let[d,v,y,x]of[[.34,2.26,.04,.36],[.34,2.26,.36,.04]]){let C=new at(new De(y,x,.03),Et("#7a4f30"));C.position.set(d,v,.7),n.add(C)}let r=["#3f6f94","#4c80a6","#34607f"];for(let d of[-1,1])for(let v=0;v<9;v++){let y=v/8,x=ue(new at(new De(.2,.055,1.72),Et(r[v%3],.9)));x.position.set(d*(.06+y*.92),3.16-y*.64,.05),x.rotation.z=-d*.3,n.add(x)}let o=ue(new at(new De(.2,.46,.22),Et("#b86a54")));o.position.set(.5,3.12,-.3),n.add(o);for(let d=0;d<11;d++){let v=ue(new at(new De(.05,.32,.05),Et("#c79d62")));v.position.set(-1+d*.2,1.92,1),!(d===2||d===3)&&n.add(v)}for(let[d,v]of[[.32,1.4],[-.9,.3]]){let y=ue(new at(new De(v,.05,.06),Et("#b88a50")));y.position.set(d,2.08,1),n.add(y)}for(let d of[-.62,-.28]){let v=ue(new at(new De(.05,1.85,.06),Et("#b88a50")));v.position.set(d,.88,1.28),v.rotation.x=-.24,n.add(v)}for(let d=0;d<8;d++){let v=new at(new De(.36,.045,.06),Et("#d2ab70"));v.position.set(-.45,.14+d*.21,1.46-d*.05),n.add(v)}let a=new wn;for(let d=0;d<5;d++){let v=d/5*Math.PI*2+Math.PI/2,y=(x,C)=>[Math.cos(v+C)*x,Math.sin(v+C)*x];d||a.moveTo(...y(.045,-.62)),a.lineTo(...y(.12,-.42)),a.lineTo(...y(.155,-.14)),a.lineTo(...y(.125,0)),a.lineTo(...y(.155,.14)),a.lineTo(...y(.12,.42)),a.lineTo(...y(.045,.62))}let l=new ni(a),c=[[0,4.35,-.35,1.5,.85,.9],[-1.25,3.65,-.2,1.15,.72,.85],[1.3,3.7,-.25,1.2,.72,.85],[-1.95,2.85,0,.85,.6,.7],[1.95,2.75,.1,.85,.62,.7],[0,3.75,-.75,1.7,.8,.5],[-.95,4.1,.25,.8,.5,.5],[.95,4.1,.2,.8,.5,.5],[2.1,2.1,.15,.5,.4,.45]],h=Ui(77),f=[];for(;f.length<1500;){let[d,v,y,x,C,E]=c[Math.floor(h()*c.length)],A=h()*Math.PI*2,I=h()*2-1,S=.62+.38*h(),M=Math.sqrt(1-I*I),L=d+Math.cos(A)*M*x*S,G=v+Math.sin(A)*M*C*S,k=Math.round((y+I*E*S)/.09)*.09;Math.abs(L)<.95&&G<3.05&&k>-.5||f.push([L,G,k])}let u=ue(new En(l,new ce({color:"#ffffff",roughness:.95,side:We}),f.length)),p=["#f7b7c8","#f29cb4","#fbd2dc","#ea86a4","#ffe6ea"],_=new qe,g=new Kt;f.forEach(([d,v,y],x)=>{_.position.set(d,v,y),_.rotation.set((h()-.5)*.5,(h()-.5)*.7,h()*6),_.scale.setScalar(.9+h()*.75),_.updateMatrix(),u.setMatrixAt(x,_.matrix),u.setColorAt(x,g.set(p[Math.floor(h()*5)]))}),n.add(u);let m=Et("#a97f4c",1);for(let[d,v,y,x,C]of[[-.6,1.7,-1.5,3.4,-.4],[.6,1.7,1.5,3.4,-.4],[0,1.8,0,4.1,-.72],[-1.2,2.8,-1.95,2.9,-.2],[1.2,2.8,1.95,2.8,-.2]]){let E=Math.hypot(y-d,x-v),A=ue(new at(new on(.06,.15,E,8),m));A.position.set((d+y)/2,(v+x)/2,C),A.rotation.z=Math.atan2(x-v,y-d)-Math.PI/2,n.add(A)}return n}function of(){let n=new ae,t=new ce({color:"#ffffff",roughness:.6,transparent:!0,opacity:.82});for(let[e,i,s,r]of[[1.62,1.04,.02,17],[1.5,.94,.06,15]]){let o=Di(Li(2.7,r,.22),.03,t,s);o.scale.set(e,i,1),n.add(o)}return n}var _l={cakePink:{make:()=>Su({main:"#f48fa8",deep:"#dc5878",pale:"#ffd9e2",cream:"#fff1f0",core:"#f7b4c4",berry:"#d8283e",leaf:"#5f9c50",ribbon:"#b83252"}),x:-1.3,z:3.1,height:4},cakeBlue:{make:()=>Su({main:"#7db8ea",deep:"#3f7fc4",pale:"#d6eafc",cream:"#f4faff",core:"#a8d0f2",berry:"#4a68c8",leaf:"#6aa889",ribbon:"#58a8e4"}),x:-1.3,z:3.1,height:4},sakura:{make:Bg,x:-1.5,z:3.3,height:5},dalat:{make:of,x:0,z:3.4,height:.2}};var vi=(n,t,e,i,s,r,o)=>{let a=ue(new at(new De(n,t,e),i));return a.position.set(s,r,o),a},Mi=(n,t,e,i,s,r,o,a=24)=>{let l=ue(new at(new on(n,t,e,a),i));return l.position.set(s,r,o),l},gl=n=>new un({color:n}),ws=()=>new ce({color:"#f0c468",metalness:.35,roughness:.35});function Cn(n,t,e){let i=ue(new En(n,t,e.length)),s=new qe,r=new Kt;return e.forEach(([o,a,l,c=0,h=0,f=0,u=1,p],_)=>{s.position.set(o,a,l),s.rotation.set(c,h,f,"YXZ"),s.scale.setScalar(u),s.updateMatrix(),i.setMatrixAt(_,s.matrix),p&&i.setColorAt(_,r.set(p))}),i}var ns=(n,t,e,i)=>Array.from({length:n},(s,r)=>{let o=r/n*Math.PI*2;return i(Math.cos(o)*t,e,Math.sin(o)*t,o,r)});function af(n,t,e,i=.035){let s=[...n,...n.slice().reverse().map(([o,a])=>[-o,a])],r=new An(es(s),{depth:i,bevelEnabled:!1}).translate(0,0,-i/2);return Cn(r,Et("#ffffff",.9),Array.from({length:t},(o,a)=>[0,0,0,0,a/t*Math.PI,0,1,e[a%e.length]]))}function Hg({piece:n}){let t=new ae,e=Et("#f3a3b8"),i=Et("#fff6e6"),s=Et("#9fd8cc"),r=ws();t.add(Di(Li(2.35,24,.14),.1,i,.02),Di(Li(2.15,20,.06),.12,e,.12),Di(Li(1.98,8,0),.06,Et("#fbe3d0"),.24)),t.add(Cn(new xn(.055,10,8),r,ns(40,2.2,.28,(f,u,p)=>[f,u,p])));let o=new ae,a=new ae;a.position.y=.45,o.add(Mi(.34,.4,3,i,0,1.75,0,12));for(let[f,,u,p]of ns(12,.4,0,(_,g,m,d)=>[_,g,m,d])){let _=vi(.17,2.7,.03,f>0?e:s,f,1.72,u);_.rotation.y=-p+Math.PI/2,o.add(_)}for(let[f,u]of[[e,0],[i,1]]){let p=[];for(let m=0;m<16;m++){if(m%2!==u)continue;let d=m/16*Math.PI*2,v=(m+1)/16*Math.PI*2;for(let[y,x,C,E]of[[2.25,2.78,1.1,3.35],[1.1,3.35,.06,4.25]]){let A=(I,S,M)=>[Math.cos(M)*I,S,Math.sin(M)*I];p.push(...A(y,x,d),...A(C,E,d),...A(C,E,v),...A(y,x,d),...A(C,E,v),...A(y,x,v))}}let _=new Ye().setAttribute("position",new rn(new Float32Array(p),3));_.computeVertexNormals();let g=f.clone();g.side=We,a.add(ue(new at(_,g)))}let l=new wn;l.moveTo(-.21,.14),l.lineTo(.21,.14),l.lineTo(.21,-.1),l.quadraticCurveTo(0,-.36,-.21,-.1),a.add(Cn(new An(l,{depth:.04,bevelEnabled:!1}),Et("#ffffff"),ns(34,2.24,2.72,(f,u,p,_,g)=>[f,u,p,0,-_+Math.PI/2,0,1,["#f3a3b8","#fff6e6","#9fd8cc"][g%3]]))),a.add(Cn(new xn(.06,10,8),gl("#ffe08a"),[...ns(34,2.3,2.84,(f,u,p)=>[f,u,p]),...ns(18,1.15,3.4,(f,u,p)=>[f,u,p])]));let c=ue(new at(new An(Yr(.3),{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),r));c.position.set(0,4.55,-.03),a.add(c,Mi(.02,.02,.4,r,0,4.3,0,8)),o.add(a);let h=ns(6,1.55,0,(f,u,p,_,g)=>{let m=n(["horsePink","horseBlue"][g%2],1.5,!0),d=new ae;return d.position.set(f,.75,p),d.rotation.y=-_,m.position.y=-.2,d.add(m,Mi(.028,.028,2.9,r,0,.92,.03,8)),o.add(d),{h:m,phase:g*1.6}});return t.add(o),t.userData.animate=f=>{o.rotation.y=f*.32;for(let{h:u,phase:p}of h)u.position.y=-.2+Math.sin(f*1.7+p)*.17},t}function Eu(n,t,e){let i=new ae,s=[];for(let o=0;o<=26;o++){let a=o/26,l=-1.25+a*2.3,c=l>0?Math.sqrt(Math.max(0,1-(l/1.05)**2)):1-.72*(l/-1.25)**1.7;s.push([Math.max(.01,c)*n,l*n])}i.add(af(s,e,t));let r=ue(new at(new Ii(n*.3,n*.035,8,30),ws()));return r.rotation.x=Math.PI/2,r.position.y=-1.24*n,i.add(r),i}function kg({piece:n}){let t=new ae,e=new ae,i=Eu(1.75,["#f58a8a","#ffd28a","#fff3d6","#8fd0d8","#f7a8c4"],20);i.position.y=3.55,e.add(i);let s=["#c98f52","#b57d42","#d8a468"];for(let l=0;l<8;l++){let c=ue(new at(new Ii(.5-.012*(7-l),.055,6,28).rotateX(Math.PI/2),Et(s[l%3])));c.position.y=.18+l*.085,e.add(c)}e.add(Mi(.5,.42,.66,Et("#a87038"),0,.5,0));for(let[l,,c]of ns(8,.5,0,(h,f,u)=>[h,f,u])){let h=new at(new on(.013,.013,.66,5),Et("#8a5a34"));h.position.set(l,1.12,c),e.add(h)}for(let[l,c]of[[-.26,.14],[.26,.14]]){let h=n(l<0?"bunnyCake":"bearGift",.86);h.position.set(l,.46,c),e.add(h)}e.add(Cn(new ni(ml(.13)),new ce({color:"#e05a78",side:We}),ns(7,.57,.48,(l,c,h,f)=>[l,c,h,0,-f+Math.PI/2,0]))),e.position.y=.55,t.add(e);let r=[[-2.6,3,-1.3,.5,["#9fc6f2","#ffffff"]],[2.7,2.55,-1.4,.55,["#f9c0d0","#fff0c8","#c8e6c0"]]].map(([l,c,h,f,u],p)=>{let _=Eu(f,u,12);_.position.set(l,c,h);let g=vi(f*.5,f*.36,f*.5,Et("#b57d42"),0,-1.72*f,0);return _.add(g),t.add(_),{b:_,y:c,i:p}}),o=[],a=Ui(21);for(let l=0;l<46;l++){let c=a()*6.28,h=.9+a()*1.6;o.push([Math.cos(c)*h,.12+a()*.22+(h<1.4?.12:0),Math.sin(c)*h,0,0,0,.7+a()*.9])}return t.add(Cn(new xn(.34,18,12).scale(1.25,.72,1),Et("#ffffff",1),o)),t.add(Mi(.03,.03,.9,ws(),0,.4,0,8)),t.userData.animate=l=>{e.position.y=.6+Math.sin(l*.8)*.12,i.rotation.y=l*.18;for(let{b:c,y:h,i:f}of r)c.position.y=h+Math.sin(l*.9+f*2)*.16,c.rotation.y=-l*.25},t}function zg(){let n=new ae,t=(C,E,A,I,S)=>{let G=[],k=[];for(let J=0;J<=6;J++)for(let W=0;W<=8;W++){let et=J/6,X=W/8*2-1,ht=1-.16*X*X*et,_t=C+E*et**1.6+S*Math.max(0,et-.75)*4*.25,At=A*et*ht-S*Math.max(0,et-.78)*1.6;G.push(Math.sin(X*I)*_t,At,Math.cos(X*I)*_t)}for(let J=0;J<6;J++)for(let W=0;W<8;W++){let et=J*9+W;k.push(et,et+1,et+8+1,et+1,et+8+2,et+8+1)}let z=new Ye().setAttribute("position",new rn(new Float32Array(G),3));return z.setIndex(k),z.computeVertexNormals(),z},e=[[t(.03,.03,.4,1.5,0),3],[t(.07,.07,.4,1.05,.06),4],[t(.1,.16,.36,.85,.14),5],[t(.12,.28,.3,.72,.2),6],[t(.13,.4,.2,.62,.24),7]],i=Ui(45),s=[],r=[],o=[["#c8213c","#dc3c54","#ee5a70"],["#f48fa8","#f8aebf","#fcccd6"],["#fff0e4","#ffe0d0","#fff8f0"],["#e86a7c","#f28a98","#f9aab2"]],a=[[0,.62,0]];for(let C=0;C<6;C++){let E=C/6*6.283;a.push([Math.cos(E)*.62,.42,Math.sin(E)*.62])}for(let C=0;C<11;C++){let E=C/11*6.283+.2;a.push([Math.cos(E)*1.18,.1,Math.sin(E)*1.18])}a.forEach(([C,E,A],I)=>r.push([C*1.02,2.7+E,A*1.02,o[I%4]]));let l=new Me,c=new qe,h=new qe,f=e.map(()=>[]);for(let[C,E,A,I]of r)h.position.set(C,E-.1,A),h.rotation.set(A*.46,i()*6,-C*.46),h.scale.set(.7+i()*.1,1.15,.7+i()*.1),h.updateMatrix(),e.forEach(([,S],M)=>{for(let L=0;L<S;L++)c.position.set(0,0,0),c.rotation.set(0,L/S*6.283+M*.8,0),c.updateMatrix(),f[M].push([l.multiplyMatrices(h.matrix,c.matrix).clone(),I[[0,0,1,1,2][M]]])});let u=new Kt;e.forEach(([C],E)=>{let A=ue(new En(C,new ce({side:We,roughness:.85}),f[E].length));f[E].forEach(([I,S],M)=>{A.setMatrixAt(M,I),A.setColorAt(M,u.set(S))}),n.add(A)});let p=new wn;p.moveTo(0,0),p.quadraticCurveTo(-.3,.42,0,.95),p.quadraticCurveTo(.3,.42,0,0);for(let C=0;C<22;C++){let E=C/22*6.283,A=1+i()*.28;s.push([Math.cos(E)*A,2.15+i()*.2,Math.sin(E)*A,.75+i()*.4,-E+Math.PI/2,0,.9+i()*.5,["#4f8a4a","#6aa85a","#3c7040"][C%3]])}n.add(Cn(new ni(p),new ce({side:We,roughness:.9}),s));let _=[];for(let C=0;C<90;C++){let E=i()*6.283,A=.35+i()*1.35;_.push([Math.cos(E)*A,3.25-A*.42+i()*.3,Math.sin(E)*A,0,0,0,.6+i()*.7])}n.add(Cn(new xn(.055,8,6),Et("#fffdf6"),_));let g=(C,E,A,I,S,M)=>{let L=[],G=[],k=M*4;for(let J=0;J<=k;J++){let W=J/k*Math.PI*2,et=1+I*Math.cos(W*M);for(let X=0;X<=5;X++){let ht=X/5,_t=(E+(C-E)*ht**.85)*(1+(et-1)*ht);L.push(Math.cos(W)*_t,.1+(A+(X===5?.16*Math.cos(W*M):0))*ht,Math.sin(W)*_t)}}for(let J=0;J<k;J++)for(let W=0;W<5;W++){let et=J*6+W;G.push(et,et+1,et+6,et+1,et+7,et+6)}let z=new Ye().setAttribute("position",new rn(new Float32Array(L),3));return z.setIndex(G),z.computeVertexNormals(),ue(new at(z,new ce({color:S,side:We,roughness:.9})))};n.add(g(1.62,.4,2.45,.1,"#fff4ea",14),g(1.78,.46,2.05,.12,"#f3b8c6",11));let m=Mi(.8,.72,.2,Et("#b3203e",.5),0,.82,0,40);n.add(m);let d=new ce({color:"#b3203e",side:We,roughness:.5}),v=new wn;v.moveTo(0,0),v.bezierCurveTo(.2,.45,.8,.5,.85,.06),v.bezierCurveTo(.8,-.36,.2,-.32,0,0);let y=es([[0,0],[.4,-.78],[.56,-.6],[.74,-.7],[.14,0]]);for(let C of[1,-1])for(let[E,A]of[[y,0],[v,.05]]){let I=ue(new at(new An(E,{depth:.04,bevelEnabled:!1}),d));I.scale.x=C,I.position.set(0,.84,.9+A),n.add(I)}let x=ue(new at(new xn(.17,16,12),d));return x.position.set(0,.84,1),n.add(x,Di(Li(1.5,18,.14),.03,Et("#fff8f2"),.02)),n}function Vg({piece:n}){let t=new ae,e=["#fff8f2","#f7ece8","#fdf2ee"],i=["#c9a0dc","#b88ad0","#d8b4e8"],s=[],r=(d,v,y,x)=>{for(let C=.05,E=0;C<x;C+=.085,E++)s.push([d,C,v,0,0,0,y*(E%2?1:.965),e[E%3]])},o=[],a=(d,v,y,x,C)=>{for(let E=0;E<18;E++){let A=E/18;o.push([d,x+A*C,v,0,0,0,y*1.28*(1-A)**1.1+.015,i[E%3]])}};for(let[d,v,y,x,C]of[[-1.75,.5,.44,2,1.1],[1.75,.5,.44,2,1.1],[-1,-.45,.42,2.9,1.25],[1,-.45,.42,2.9,1.25],[0,-.75,.62,3.5,1.6]])r(d,v,y,x),a(d,v,y,x,C);t.add(Cn(new on(1,1,.075,36),Et("#ffffff",.95),s),Cn(new on(.92,1,.08,32),Et("#ffffff",.85),o));let l=es([[-1.5,0],[1.5,0],[1.5,1.45],[-1.5,1.45]]),c=new Ms;c.moveTo(-.42,0),c.lineTo(-.42,.62),c.absarc(0,.62,.42,Math.PI,0,!0),c.lineTo(.42,0),l.holes.push(c);for(let[d,v]of[[.5,"#fff4ee"],[.62,"#f6e6e6"]]){let y=ue(new at(new An(l,{depth:.09,bevelEnabled:!1,curveSegments:20}),Et(v,.95)));y.position.set(0,.05,d),t.add(y)}let h=[];for(let d=0;d<12;d++)h.push([-1.4+d*.255,1.6,.6]);t.add(Cn(new De(.15,.2,.2),Et("#fff8f2"),h)),t.add(vi(.9,1.1,.03,gl("#ffd98a"),0,.6,.44));let f=new wn;f.moveTo(-.1,-.18),f.lineTo(-.1,.08),f.absarc(0,.08,.1,Math.PI,0,!0),f.lineTo(.1,-.18);let u=[];for(let[d,v,y,x]of[[-1.75,.5,.45,[.9,1.5]],[1.75,.5,.45,[.9,1.5]],[-1,-.45,.43,[2.1,2.55]],[1,-.45,.43,[2.1,2.55]],[0,-.75,.64,[2.1,2.6,3.1]]])for(let C of x)u.push([d,C,v+y+.005]);for(let d of[-1,1])u.push([d*.95,.85,.72]);t.add(Cn(new ni(f),gl("#ffd070"),u));let p=ws();for(let[d,v,y]of[[-1.75,.5,3.1],[1.75,.5,3.1],[-1,-.45,4.15],[1,-.45,4.15],[0,-.75,5.1]]){let x=ue(new at(new An(ml(.12),{depth:.03,bevelEnabled:!1}),Et("#e2607c",.5)));x.position.set(d,y+.34,v),t.add(Mi(.016,.016,.4,p,d,y+.1,v,6),x)}for(let d=0;d<4;d++)t.add(vi(1.5-d*.14,.07,.24,Et(["#f6dfe4","#fff4f2"][d%2]),0,.2-d*.05,.82+d*.22));t.add(vi(.7,.02,1.7,Et("#e8a0b4"),0,.035,2.2));let _=n("weddingPair",1.5);_.position.set(0,.06,2),t.add(_);let g=Ui(61),m=[];for(let d=0;d<150;d++){let v=d/150*Math.PI*2,y=16*Math.sin(v)**3,x=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v);m.push([y*.068+(g()-.5)*.12,1.28+x*.068+(g()-.5)*.12,1.62+(g()-.5)*.14,g(),g(),g()*6,.7+g()*.7,["#f7a8bc","#fff4f0","#f3c6d4","#e8809c","#cfe4c4"][d%5]])}return t.add(Cn(new Wa(.1,0),Et("#ffffff",.9),m)),t}function Gg(){let n=new ae,t=[[.02,4.25]];for(let[p,_,g]of[[.5,3.5,.24],[.85,2.75,.45],[1.18,2,.66],[1.5,1.2,.86],[1.78,.45,.2]])t.push([p,_],[p*.93,_-.06],[g,_+.02]);t.push([.2,.06]),n.add(af(t,14,["#2f7a4c","#3f9460","#256440","#4ea86e"],.04));let e=t.map(([p,_])=>[p*1.015+.015,_+.03]),i=af(e,14,["#ffffff","#eef6ff"],.018);i.rotation.y=Math.PI/28,i.scale.setScalar(.96),n.add(i);let s=Ui(83),r=[],o=[];for(let p=0;p<70;p++){let _=.5+s()*3.2,g=[[3.5,.5],[2.75,.85],[2,1.18],[1.2,1.5],[.45,1.78]].find(([v])=>_>=v)||[.45,1.78],m=g[1]*(1-Math.min(.85,(_-g[0])*.9)),d=s()*6.283;r.push([Math.cos(d)*m,_,Math.sin(d)*m,0,0,0,.7+s()*.7,["#d8283c","#f2c14a","#4a8ad8","#ffffff","#e86a9a"][p%5]])}for(let p=0;p<120;p++){let _=p/120,g=_*34,m=1.82*(1-_)+.1;o.push([Math.cos(g)*m,.5+_*3.4,Math.sin(g)*m])}n.add(Cn(new xn(.1,16,12),new ce({roughness:.22,metalness:.25}),r));let a=Cn(new xn(.035,8,6),gl("#ffe9a0"),o);a.castShadow=!1,n.add(a,Mi(.2,.26,.4,Et("#7a4a2c"),0,.2,0,14));let l=ue(new at(new An(Yr(.38),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}).translate(0,0,-.05),ws()));l.position.y=4.55,n.add(l);let c=2.35,h=ws();for(let p of[c-.12,c+.12]){let _=new at(new Ii(p,.022,6,90).rotateX(Math.PI/2),h);_.position.y=.09,n.add(_)}n.add(Cn(new De(.4,.04,.09),Et("#8a5a38"),ns(56,c,.05,(p,_,g,m)=>[p,_,g,0,-m,0])));let f=[],u=p=>{let _=new ae;p(_);for(let[g,m]of[[-.16,.17],[-.16,-.17],[.16,.17],[.16,-.17]]){let d=Mi(.085,.085,.05,Et("#3a2c2c"),g,.1,m,14);d.rotation.x=Math.PI/2,_.add(d)}n.add(_),f.push(_)};u(p=>{let _=Mi(.16,.16,.42,Et("#c82a38",.45),.1,.33,0);_.rotation.z=Math.PI/2,p.add(_,vi(.62,.1,.32,Et("#2f5a44"),0,.17,0),vi(.22,.34,.32,Et("#d83a44"),-.2,.38,0),vi(.3,.05,.4,Et("#f2c14a"),-.2,.57,0),Mi(.07,.045,.18,Et("#3a2c2c"),.22,.56,0,12))});for(let[p,_]of[["#2f7a4c","#e8b84a"],["#3a6ab0","#e86a8a"],["#e0a03a","#c8303c"]])u(g=>{g.add(vi(.52,.2,.32,Et(p),0,.25,0),vi(.22,.2,.22,Et(_),-.1,.44,0),vi(.16,.14,.18,Et("#fff4dc"),.13,.42,.02))});return n.userData.animate=p=>{f.forEach((_,g)=>{let m=-p*.42+g*.275;_.position.set(Math.cos(m)*c,.06,Math.sin(m)*c),_.rotation.y=-m+Math.PI/2}),l.rotation.y=p*.9,a.material.color.setHSL(.12,1,.74+Math.sin(p*3)*.1)},n.userData.animate(0),n}function Wg(){let[n,t]=Kn(512,512),e=t.createRadialGradient(200,190,40,256,256,270);e.addColorStop(0,"#fffbe4"),e.addColorStop(.7,"#ffe79a"),e.addColorStop(1,"#f6c65a"),t.fillStyle=e,t.fillRect(0,0,512,512);let i=Ui(17);for(let r=0;r<26;r++){let o=10+i()*38;t.fillStyle=`rgba(214,160,60,${.06+i()*.12})`,t.beginPath(),t.arc(i()*512,i()*512,o,0,7),t.fill()}let s=new Tn(n);return s.colorSpace=Qe,s}function Xg(n,t,e,i){let s=new wn;s.moveTo(-n/2,0);let r=6;for(let o=0;o<r;o++){let a=-n/2+n*o/r,l=a+n/r,c=t*(.5+.5*Math.sin((o+.5)/r*Math.PI));s.bezierCurveTo(a-n*.02,c,l+n*.02,c,l,o===r-1?0:c*.55)}return s.lineTo(-n/2,0),ue(new at(new An(s,{depth:e,bevelEnabled:!1}),Et(i,.95)))}function qg(n){let t=new ae,e=new ce({color:"#e8303c",emissive:"#ff4a20",emissiveIntensity:.35,roughness:.6});t.add(ue(new at(new An(Yr(n),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05}).translate(0,0,-.05),e)));let i=ue(new at(new Ii(n*1.02,.03,8,48),ws()));t.add(i);for(let s=0;s<5;s++){let r=Math.PI/2+s/5*6.283,o=new at(new Ga(.05,.2,8),Et("#ffd45e"));o.position.set(Math.cos(r)*n*1.08,Math.sin(r)*n*1.08-.08,0),t.add(o)}return t}function $g({piece:n}){let t=new ae,e=Wg(),i=ue(new at(new on(1.85,1.85,.16,72).rotateX(Math.PI/2),[Et("#e8b44a"),new ce({map:e,emissive:"#ffd070",emissiveMap:e,emissiveIntensity:.4,roughness:.9}),Et("#e8b44a")]));i.position.set(0,2.75,-1.2),t.add(i);let s=new at(new Ii(2.02,.05,8,80),ws());s.position.copy(i.position),t.add(s);for(let[u,p,_,g,m,d]of[[-1.5,.9,-.75,3,1,"#5a78b8"],[1.5,.7,-.6,3.2,1.1,"#4a68a8"],[.1,.35,-.3,4.6,1,"#7c98d0"],[-1.7,.1,.2,2.8,.8,"#a4bce8"],[1.8,.05,.35,2.8,.75,"#b8ccf0"],[1.9,3.8,-.95,1.7,.5,"#c8d8f6"],[-1.95,3.2,-.95,1.6,.5,"#d8e4fa"]]){let v=Xg(g,m,.08,d);v.position.set(u,p,_),t.add(v)}let r=Et("#6a4630"),o=new Vs([[-2.9,1,-.9],[-2.5,2.4,-.85],[-1.6,3.6,-.8],[-.3,4.25,-.8],[.9,4.3,-.8]].map(u=>new D(...u)));t.add(ue(new at(new Fr(o,50,.09,8),r)));let a=Ui(29),l=[];for(let u=0;u<150;u++){let p=o.getPoint(.35+a()*.65);l.push([p.x+(a()-.5)*.9,p.y+(a()-.4)*.5,p.z+(a()-.5)*.3,a(),a()*6,a()*6,.7+a()*.7,["#f0a030","#e8c04a","#d87a2c","#f4d070"][u%4]])}let c=new wn;c.moveTo(0,0),c.quadraticCurveTo(-.1,.12,0,.3),c.quadraticCurveTo(.1,.12,0,0),t.add(Cn(new ni(c),new ce({side:We,roughness:.9}),l));let h=n("moonRabbit",1.5);h.position.set(.25,1.28,-.2),t.add(h);let f=[[-1.3,3.1,.3,.42],[1.45,2.9,.4,.36],[.35,3.6,.1,.3]].map(([u,p,_,g],m)=>{let d=new ae;d.position.set(u,4.2,_*.4-.5);let v=4.2-p,y=new at(new on(.01,.01,v,5),Et("#e8d8a0"));y.position.y=-v/2;let x=qg(g);return x.position.y=-v-g,d.add(y,x),t.add(d),{holder:d,i:m}});return t.userData.animate=u=>{for(let{holder:p,i:_}of f)p.rotation.z=Math.sin(u*1.2+_*2)*.09,p.rotation.y=Math.sin(u*.7+_)*.4;h.position.y=1.28+Math.abs(Math.sin(u*1.6))*.09},t}Object.assign(_l,{carousel:{make:Hg,x:-1.2,z:3.4,height:4.8},airBalloon:{make:kg,x:-1,z:3.6,height:5},bouquet:{make:zg,x:-1.5,z:3.5,height:4},castle:{make:Vg,x:-.9,z:2.7,height:5},trainTree:{make:Gg,x:-1.3,z:3.4,height:4.8},midAutumn:{make:$g,x:-1,z:3,height:4.6},hoian:{make:of,x:0,z:3.4,height:.2}});var js=4.3,yl=24,Tu=3,xl=3.6;function Zg(n,t){let e=document.createElement("canvas");e.width=700,e.height=840;let i=e.getContext("2d");i.fillStyle="#fffcf4",i.fillRect(0,0,700,840);let[s,r,o,a]=[38,38,624,640],l=Math.max(o/n.width,a/n.height),c=o/l,h=a/l;if(i.drawImage(n,(n.width-c)/2,(n.height-h)*.35,c,h,s,r,o,a),i.strokeStyle="rgba(60, 40, 20, .18)",i.lineWidth=2,i.strokeRect(s,r,o,a),t){i.fillStyle="#4a3322",i.textAlign="center",i.textBaseline="middle";let u=50;do i.font=`italic 700 ${u}px ${Ce}`,u-=2;while(i.measureText(t).width>620&&u>22);i.fillText(t,350,758)}let f=new Tn(e);return f.colorSpace=Qe,f.anisotropy=8,f}function Yg(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255, 246, 214, 1)"),e.addColorStop(.25,"rgba(255, 214, 140, .55)"),e.addColorStop(1,"rgba(255, 190, 100, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Tn(n)}var lf=n=>yl+.16*Math.cos(n/js*Math.PI*2)+.12;function wu(n){let t=new ae,e=[],i=C=>(e.push(C),C),s=-js*1.5,r=(n.length+.5)*js,o=new Vs(Array.from({length:60},(C,E)=>{let A=s+(r-s)*E/59;return new D(A,lf(A),-.14)}));t.add(new at(i(new Fr(o,160,.025,6)),i(new un({color:"#c9a56a",fog:!1}))));let a=document.createElement("canvas");a.width=256,a.height=256;let l=a.getContext("2d"),c=l.createRadialGradient(128,118,8,128,118,150);c.addColorStop(0,"#6b3d2c"),c.addColorStop(.5,"#3d211b"),c.addColorStop(1,"#1d0f10"),l.fillStyle=c,l.fillRect(0,0,256,256),l.globalCompositeOperation="destination-out";let h=l.createLinearGradient(0,190,0,256);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"#000"),l.fillStyle=h,l.fillRect(0,190,256,66);let f=i(new Tn(a));f.colorSpace=Qe;let u=new at(i(new Nn(r-s+60,46)),i(new un({map:f,transparent:!0,fog:!1,depthWrite:!1})));u.position.set((s+r)/2,yl-2,-13),u.renderOrder=-1,t.add(u);let p=i(Yg()),_=(C,E,A,I,S,M)=>{let L=new Ki(i(new Pi({map:p,color:M,transparent:!0,opacity:S,depthWrite:!1,fog:!1,blending:ys})));return L.position.set(C,E,A),L.scale.setScalar(I),t.add(L),{s:L,opacity:S,phase:Math.random()*6}},g=[];for(let C=s;C<r;C+=js/4)g.push(_(C+.4,lf(C+.4)-.08,-.1,.5,.95,"#ffe2a6"));for(let C=0;C<34;C++)g.push(_(s+Math.random()*(r-s),yl-6+Math.random()*9,-3-Math.random()*7,.5+Math.random()*1.6,.1+Math.random()*.16,C%3?"#ffc27a":"#ff9d8a"));let m=i(new Nn(Tu,xl)),d=i(new un({color:"#e9dfcc",side:fn,fog:!1})),v=i(new De(.13,.46,.12)),y=i(new un({color:"#b98b52",fog:!1})),x=n.map(({img:C,caption:E},A)=>{let I=new ae;I.position.set(A*js,lf(A*js),.06);let S=i(Zg(C,E)),M=new at(m,i(new un({map:S,fog:!1})));M.position.y=-xl/2+.06;let L=new at(m,d);L.position.copy(M.position);let G=new at(v,y);return G.position.set(0,0,.06),I.add(M,L,G),t.add(I),{hang:I,front:M,tilt:(A%2?1:-1)*.025}});return{group:t,count:n.length,spot(C,E){let A=Math.tan(bs.degToRad(E.fov/2)),I=Math.max(5.6,xl/.6/(2*A),Tu/.8/(2*A*E.aspect)),S=new D(C*js,yl-xl/2-(E.aspect<.85?.3:.25),0);return{target:S,pos:S.clone().add(new D(I*.07,I*.12,I))}},update(C,E){x.forEach(({hang:A,front:I,tilt:S},M)=>{A.rotation.z=S+Math.sin(C/1500+M*1.9)*.018,A.rotation.y=Math.sin(C/2300+M)*.05;let L=M===E?1:.42,G=I.material.color.r+(L-I.material.color.r)*.05;I.material.color.setScalar(G)});for(let A of g)A.s.material.opacity=A.opacity*(.82+Math.sin(C/700+A.phase)*.18)},dispose(){t.removeFromParent();for(let C of e)C.dispose()}}}var hi=10,pn=7,Jg={wide:{pos:[0,10.5,21],target:[0,2.9,1.8]},full:{pos:[0,9.2,18.6],target:[0,2.6,1.8]},close:{pos:[4.5,4.8,11.5],target:[.4,2,2.4]},read:{pos:[3,6.3,6.2],target:[3,4.5,-1.1]},note:{pos:[2,8.2,11.5],target:[2,3.9,-.6]},top:{pos:[0,20,8],target:[0,0,2.4]},thumb:{pos:[2.6,8.6,15.6],target:[-.1,2.5,2.2]}},Kg={wide:{pos:[0,17,15.5],target:[0,2,2.2]},full:{pos:[0,15,13.6],target:[0,2,2.2]}},jg={wide:{pos:[0,11.4,19.2],target:[0,2.3,2]},full:{pos:[0,10,17],target:[0,2.3,2]}},cf=n=>n*n*n*(n*(n*6-15)+10),hf=n=>1+2.1*(n-1)**3+1.1*(n-1)**2,$n=bs.clamp;function Qg(n){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Không tải được ảnh")),i.src=n})}var vl=n=>Qg(n).catch(()=>null);function zx(){let n=document.createElement("canvas").getContext("webgl2");return n?.getExtension("WEBGL_lose_context")?.loseContext(),!!n}function Vx(n,{onAngle:t=()=>{},onSelect:e=()=>{},onMove:i=()=>{},onPoke:s=()=>{},onFrame:r=null,editable:o=!1,embed:a=!1,film:l=!1}={}){let c=()=>!l&&El(),h=new Da({antialias:!0});h.setPixelRatio(l?1:Math.min(devicePixelRatio,2)),h.shadowMap.enabled=!0,h.shadowMap.type=Ka,h.toneMapping=Ph,n.appendChild(h.domElement);let f=h.domElement,u=new Ur;function p(){let P=new Dr(h);u.environment=P.fromScene(new sl,.04).texture,P.dispose()}p();let _=null;f.addEventListener("webglcontextrestored",()=>setTimeout(()=>{p(),_&&kt(_)},0));let g=new Un(36,1,.5,120),m=new il(g,f);m.enableDamping=!0,m.enablePan=!1,a&&(m.enableZoom=!1,f.style.touchAction="pan-y"),m.minDistance=5,m.maxDistance=60,m.maxPolarAngle=Math.PI*.47;let d=new $a,v=new Ya;v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-6e-4,v.shadow.normalBias=.04,v.shadow.radius=5,Object.assign(v.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),v.target.position.set(0,1,3);let y=new Hr("#ffa850",0,26,1.5);y.position.set(0,4.5,6.5),y.userData.base=0;let x=Mu();x.visible=!1,u.add(d,v,v.target,y,x);let C=xu(h.capabilities.getMaxAnisotropy()),E=new at(new Nn(130,130),new ce({map:C(pf(),!0),roughness:.95}));E.material.map.wrapS=E.material.map.wrapT=mo,E.material.map.repeat.set(26,26),E.rotation.x=-Math.PI/2,E.position.set(0,-.1,3),E.receiveShadow=!0,u.add(E);let A=new at(new Xa(.9,1,56),new un({color:"#ffc93c",transparent:!0,opacity:.9,depthTest:!1}));A.rotation.x=-Math.PI/2,A.visible=!1,A.renderOrder=5,u.add(A);let I=new ae,S=new ae,M=null,L=null,G=null,k=[],z=[],J=[],W=null,et=[],X=0,ht=null,_t=null,At=104,ne=0,Xt=Ho.teacher,K=null,mt=null,Lt=new Map,gt=new Map;u.add(I);function qt(P){P.traverse(O=>{O.geometry?.dispose();for(let B of[O.material].flat())if(B){for(let lt of[B.map,B.metalnessMap])lt&&!lt.userData.keep&&lt.dispose();B.dispose()}O.isInstancedMesh&&O.dispose()}),P.removeFromParent()}function te(P){return gt.has(P)?gt.get(P):(Lt.has(P)||Lt.set(P,xf(P)),Lt.get(P))}function Yt(P,O,B,lt="fold",ot=null){let Gt=O+B<=pn||O+B-pn<B-O;I.add(P),ot&&I.add(ot);let ge={object:P,shadow:ot,mode:lt,dir:Gt?1:-1,delay:$n(O/pn,0,1)};return k.push(ge),ge}function _e(P,O,B,lt){let{x:ot,z:Gt,h:ge,lift:Ae=0,role:Vn,bend:Cs=0,name:Ni=""}=B,mn=nf(O,C(O,lt),ge,Cs),Jn=new ae;Jn.add(mn),Jn.position.set(ot,Ae+.03,Gt);let Oi=Ae>.6||Vn==="float"?null:pl(mn.userData.width);Oi?.position.set(ot,Ae+.025,Gt+.05);let je=Yt(Jn,Gt,ge,"fold",Oi),sn={key:P,name:Ni,pivot:Jn,card:mn,popup:je,lift:Ae,baseHeight:ge};mn.userData.front.userData.item=sn,z.push(sn),Vn&&Vn!=="figure"&&J.push({card:mn,type:Vn,phase:J.length*1.7})}function st(P){let O=Math.round(Math.max(P.width,P.height)*.05),[B,lt]=Kn(P.width+O*2,P.height+O*3);return lt.fillStyle="#fffaf0",lt.fillRect(0,0,B.width,B.height),lt.drawImage(P,O,O),lt.strokeStyle="#d4b26a",lt.lineWidth=O/4,lt.strokeRect(O/2,O/2,B.width-O,B.height-O),B}function dt(P){M.map?.dispose(),M.map=C(mf(P,Xt,G||gt.get(`backdrop-${Xt.id}`)));let O=gf(P,Xt);L.map?.dispose(),L.metalnessMap?.dispose(),L.map=C(O),L.metalnessMap=L.roughnessMap=new Tn(bu(O)),M.needsUpdate=L.needsUpdate=!0}async function U(P){let O=await Promise.all(Object.entries(P).map(async([B,lt])=>[B,await vl(lt)]));gt=new Map(O.filter(([,B])=>B))}async function kt(P){_=P;let O=++ne,[B,lt]=await Promise.all([Promise.all(P.layers.map(je=>vl(je.src))),P.backdrop?vl(P.backdrop):null]);if(O!==ne)return;G=lt,Xt=Ho[P.theme]||Ho.teacher,At=P.angle,rt();let ot=K?.key;if(qt(I),mt!==Xt.id){for(let je of Lt.values())C(je,!0).dispose();Lt=new Map,mt=Xt.id}I=new ae,u.add(I),k=[],z=[],J=[],W=null;let Gt=Et("#efe3cc",1),ge=new ce({map:C(_f(Xt)),roughness:.92}),Ae=new at(new De(hi,.1,pn),[Gt,Gt,ge,Gt,Gt,Gt]);Ae.position.set(0,-.04,pn/2),Ae.receiveShadow=Ae.castShadow=!0,I.add(Ae),M=new ce({roughness:.92}),L=new ce({roughness:1,metalness:1,envMapIntensity:1.6}),dt(P);let Vn=Xt.pad?.6:.08,Cs=Gt;if(Xt.pad){let[je,sn]=Kn(512,256);Yh(sn,512,256);let Gn=new ce({map:C(je),roughness:1}),Fn=Et("#2b2224",.7);Cs=[Gn,Gn,Fn,Gn,Fn,Fn]}let Ni=new at(new De(hi,Vn,pn),Cs);Ni.position.set(0,.04+Vn/2,pn/2),Ni.castShadow=Ni.receiveShadow=!0;let mn=new at(new Nn(hi,pn),M);mn.rotation.x=Math.PI/2,mn.position.set(0,.037,pn/2),mn.receiveShadow=!0;let Jn=new at(new Nn(hi,pn),L);if(Jn.rotation.x=-Math.PI/2,Jn.position.set(0,.043+Vn,pn/2),Jn.receiveShadow=!0,S=new ae,S.add(Ni,mn,Jn),I.add(S),et=[mn,Jn,Ni],Xt.arch){let je=vu(Xt.petals);je.position.set(-.4,.02,1.2),Yt(je,1.2,3.9)}if(Xt.desks)for(let[je,sn,Gn,Fn]of[[-1.1,2.1,3,1.1],[-1.9,4.2,1.8,.75],[.6,4.6,1.8,.75]]){let Si=yu(Gn,Fn,C);Si.position.set(je,0,sn);let oi=pl(Gn*1.15);oi.scale.y=1.6,oi.position.set(je,.02,sn),Yt(Si,sn,Fn,"grow",oi)}for(let[je,sn,Gn,Fn,Si,oi]of Xt.tiers||[]){let ss=new at(new De(Gn,Fn,Si),Et(oi));ss.position.y=Fn/2,ss.castShadow=ss.receiveShadow=!0;let rs=new ae;rs.add(ss),rs.position.set(je,0,sn),Yt(rs,sn,Fn,"grow")}if(Xt.structure){let{make:je,x:sn,z:Gn,height:Fn}=_l[Xt.structure],Si=je({piece:(ss,rs,er)=>{let Bo=te(ss);return nf(Bo,C(Bo,!0),rs,0,er)}});W=Si.userData.animate||null,Si.position.set(sn,.02,Gn),Yt(Si,Gn,Fn,"grow",Fn>1?pl(4.6):null);let{shadow:oi}=k.at(-1);oi&&(oi.position.set(sn,.024,Gn),oi.scale.y=3.6)}let Oi=P.tweaks||{};Xt.props.forEach(([je,sn,Gn,Fn,Si=0,oi,ss],rs)=>{let er=Oi[rs]||{};er.off||oi==="figure"&&(P.hideFigure||P.layers.some(Bo=>Bo.kind==="person"))||_e(`prop:${rs}`,te(je),{x:er.x??sn,z:er.z??Gn,h:er.h??Fn,lift:Si,role:oi,bend:ss,name:je},!0)}),P.layers.forEach((je,sn)=>{B[sn]&&_e(`layer:${sn}`,je.kind==="frame"?st(B[sn]):B[sn],je,!1)}),K=null,ct(ot||null),xt(X)}function ct(P){let O=z.find(B=>B.key===P)||null;O?.key===K?.key&&O===K||(K?.card.userData.front.material.emissive.set("#000"),K=O,K?.card.userData.front.material.emissive.set("#3a2600"),e(K?.key||null))}function Dt(P,{x:O,z:B,h:lt}){let ot=z.find(ge=>ge.key===P);if(!ot)return;ot.pivot.position.x=O,ot.pivot.position.z=B,ot.card.scale.setScalar(lt/ot.baseHeight),ot.popup.delay=$n(B/pn,0,1),ot.popup.dir=B+lt<=pn||B+lt-pn<lt-B?1:-1;let Gt=ot.popup.shadow;Gt&&(Gt.position.x=O,Gt.position.z=B+.05,Gt.scale.x=ot.card.userData.width*(lt/ot.baseHeight)*.95),xt(X)}function xt(P){X=P,S.rotation.x=-bs.degToRad(P);for(let{object:O,shadow:B,mode:lt,dir:ot,delay:Gt}of k){let ge=$n((P-20-Gt*30)/48,0,1);O.visible=ge>.01;let Ae=hf(ge);lt==="grow"?O.scale.y=Math.max(.01,Ae):O.rotation.x=ot*(1-Ae)*(Math.PI/2),B&&(B.visible=ge>.3,B.material.opacity=ge)}t(Math.round(P))}function Jt(P,O=0){if(!O){ht=null,xt(P);return}ht={from:X,to:P,start:performance.now(),duration:O}}let Ct="sunset";u.background=new Kt,u.fog=new Ua("#efe4d2",30,58);let R=P=>{let O=ff(Xt);return{back:new Kt(O.back).lerp(new Kt(P.bg),P.mix),table:new Kt(O.table).lerp(new Kt(P.table),P.mix),sky:new Kt(P.sky),ground:new Kt(P.ground),hemi:P.hemi,sunColor:new Kt(P.sunColor),sun:P.sun,pos:new D(...P.pos),env:P.env,exposure:P.exposure,candle:P.candle}};function b(P){u.background.copy(P.back),u.fog.color.copy(P.back),E.material.color.copy(P.table),d.color.copy(P.sky),d.groundColor.copy(P.ground),d.intensity=P.hemi,v.color.copy(P.sunColor),v.intensity=P.sun,v.position.copy(P.pos),u.environmentIntensity=P.env,h.toneMappingExposure=P.exposure,y.userData.base=P.candle,x.visible=P.candle>.5,V=P}let V=null,Q=null;function rt(){Q=null,b(R(Jr[Ct]||Jr.sunset))}function tt(P,O=0){if(Ct=P,yt=1,!O||!V)return rt();Q={from:V,to:R(Jr[P]||Jr.sunset),start:performance.now(),duration:O}}function Ft(P,O,B){let lt={};for(let ot of Object.keys(P))lt[ot]=typeof P[ot]=="number"?P[ot]+(O[ot]-P[ot])*B:P[ot].clone().lerp(O[ot],B);return lt}let yt=1,Rt=Object.assign(document.createElement("canvas"),{width:64,height:64});{let P=Rt.getContext("2d"),O=P.createRadialGradient(32,32,0,32,32,32);O.addColorStop(0,"rgba(255,255,255,.55)"),O.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=O,P.fillRect(0,0,64,64)}let he=[];function ut(P){if(P===0&&yt>0&&!c())for(let O of x.userData.flames)for(let B=0;B<5;B++){let lt=new Ki(new Pi({map:new Tn(Rt),color:"#d8d2cc",transparent:!0,opacity:0,depthWrite:!1}));O.getWorldPosition(lt.position),lt.userData={age:-B*.16,sway:Math.random()*6,x:lt.position.x},lt.scale.setScalar(.2),u.add(lt),he.push(lt)}yt=P}function Nt(P){he=he.filter(O=>{let B=O.userData;return B.age+=P,B.age<0||(O.position.y+=P*.75,O.position.x=B.x+Math.sin(B.age*2.4+B.sway)*.16*B.age,O.scale.setScalar(.2+B.age*.32),O.material.opacity=Math.max(0,.5*Math.min(1,B.age*4)*(1-B.age/2.4)),B.age<2.4)?!0:(O.material.map.dispose(),O.material.dispose(),O.removeFromParent(),!1)})}function Qt(P){let O=_?.layers?.length?jg:Kg,B=g.aspect<.85&&O[P]||Jg[P],lt=new D(...B.target),ot=Math.max(1,(g.aspect<.85?1.12:1.3)/g.aspect*Math.tan(Math.PI/10)/Math.tan(bs.degToRad(g.fov/2)));return{pos:new D(...B.pos).sub(lt).multiplyScalar(ot).add(lt),target:lt}}let jt="wide";function Pt(P,O=1500){jt=P;let B=Qt(P);if(!O){_t=null,g.position.copy(B.pos),m.target.copy(B.target);return}pe(B,O)}function pe(P,O){let B=new ji().setFromVector3(g.position.clone().sub(m.target)),lt=new ji().setFromVector3(P.pos.clone().sub(P.target)),ot=Math.atan2(Math.sin(lt.theta-B.theta),Math.cos(lt.theta-B.theta));_t={from:B,end:lt,turn:ot,fromTarget:m.target.clone(),to:P,start:performance.now(),duration:c()?Math.min(O,500):O}}let Zt=null,we=0;function F(P,O=2400){Zt&&(we=$n(P,0,Zt.count-1),jt=null,pe(Zt.spot(we,g),Math.max(1,O)))}async function bt(P){let O=(await Promise.all(P.map(async B=>({img:await vl(B.src),caption:B.caption})))).filter(B=>B.img);return O.length?(Zt?.dispose(),Zt=wu(O),u.add(Zt.group),m.enabled=!1,F(0,4200),O.map(B=>B.caption||"")):[]}function j(){let P=Zt;if(!P)return;Zt=null,m.enabled=!0,Pt("full",3600);let O=setInterval(()=>{_t||(clearInterval(O),P.dispose())},200)}m.addEventListener("start",()=>{_t=null,jt=null});let nt=600,Tt=new ce({side:We,roughness:.55}),vt=new En(new Or(.13,8).scale(1,.65,1),Tt,nt);vt.frustumCulled=!1,vt.count=0,u.add(vt);let $t=[],Ne=new qe,vn=new Kt;function ye(){for(let P=0;P<220;P++){let O=P%2===0;$t.push({x:(Math.random()-.5)*12,y:6+Math.random()*7,z:Math.random()*8-1,size:O?.34:.8+Math.random()*.5,color:O?"#ffd66b":Xt.petals[P%Xt.petals.length],speed:.9+Math.random()*1.4,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0})}$t=$t.slice(-nt)}function Zn({x:P,y:O,z:B},lt){for(let ot=0;ot<16;ot++)$t.push({x:P+(Math.random()-.5)*1.1,y:O+lt*.75+Math.random()*.8,z:B+(Math.random()-.5)*.9,size:.3+Math.random()*.3,color:ot%2?"#ffd66b":Xt.petals[ot%Xt.petals.length],speed:.7+Math.random()*.7,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0});$t=$t.slice(-nt)}let Yn=0;function Io(P){if(!(!Xt?.snow||c()||$t.length>nt-240))for(Yn+=Math.min(P,.1)*11;Yn>1;Yn--)$t.push({x:(Math.random()-.5)*13,y:7+Math.random()*2,z:Math.random()*9-2,size:.16+Math.random()*.18,color:"#ffffff",speed:.32+Math.random()*.3,spin:Math.random()*2-1,phase:Math.random()*6,rx:0,ry:0})}function Lo(P,O){Io(O),!(!$t.length&&!vt.count)&&($t=$t.filter(B=>B.y>.05),$t.forEach((B,lt)=>{B.y-=B.speed*O,B.x+=Math.sin(P/600+B.phase)*O*.6,B.rx+=B.spin*O,B.ry+=B.spin*O*.7,Ne.position.set(B.x,B.y,B.z),Ne.rotation.set(B.rx,B.ry,0),Ne.scale.setScalar(B.size),Ne.updateMatrix(),vt.setMatrixAt(lt,Ne.matrix),vt.setColorAt(lt,vn.set(B.color))}),vt.count=$t.length,vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0))}let ii=[],Qs=130,Do=Array.from({length:Qs},()=>new D().randomDirection().multiplyScalar(.55+Math.random()*.45));function Uo(){let P=new Float32Array(Qs*3),O=new vo(new Ye().setAttribute("position",new rn(P,3)),new Nr({color:Xt.petals[Math.floor(Math.random()*Xt.petals.length)],size:.17,transparent:!0,blending:ys,depthWrite:!1,fog:!1,toneMapped:!1}));O.frustumCulled=!1;let B=new D((Math.random()-.5)*15,6.5+Math.random()*3.5,-3-Math.random()*4);u.add(O),ii.push({points:O,pos:P,at:B,age:0,power:2.6+Math.random()*1.6})}let bi=[];function No(P){let[O,B]=Kn(256,320),lt=B.createRadialGradient(128,230,10,128,170,170);lt.addColorStop(0,"#fff3b8"),lt.addColorStop(.45,"#ffb84d"),lt.addColorStop(1,"#d9541e"),B.fillStyle=lt,B.beginPath(),B.moveTo(56,40),B.quadraticCurveTo(128,2,200,40),B.quadraticCurveTo(246,170,196,292),B.quadraticCurveTo(128,312,60,292),B.quadraticCurveTo(10,170,56,40),B.fill(),B.strokeStyle="rgba(140, 50, 10, .35)",B.lineWidth=3;for(let Ae of[92,164])B.beginPath(),B.moveTo(Ae,22),B.quadraticCurveTo(Ae+(Ae-128)*.5,170,Ae,302),B.stroke();B.fillStyle="#6b1d08",B.textAlign="center",B.textBaseline="middle";let ot=P.length>11&&P.includes(" ")?[P.slice(0,P.lastIndexOf(" ",Math.ceil(P.length*.6))),P.slice(P.lastIndexOf(" ",Math.ceil(P.length*.6))+1)].filter(Boolean):[P],Gt=46;do B.font=`italic 700 ${Gt}px "Playfair Display", Georgia, serif`,Gt-=2;while(Math.max(...ot.map(Ae=>B.measureText(Ae).width))>178&&Gt>14);ot.forEach((Ae,Vn)=>B.fillText(Ae,128,172+(Vn-(ot.length-1)/2)*(Gt+8)));let ge=new Tn(O);return ge.colorSpace=Qe,ge}function tr(P){let O=Math.min(24,P.length);for(let B=0;B<O;B++){let lt=new Ki(new Pi({map:No(P[B]),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),ot=(g.aspect<.85?2.5:1.8)*(.9+Math.random()*.2);lt.scale.set(ot*.8,ot,1);let ge=((O>1?(B*.618+.13)%1:.5)-.5)*Math.min(9,3+O);lt.position.set(ge,1,2.6-Math.random()*2),u.add(lt),bi.push({sprite:lt,x:ge,age:-B*Math.min(.7,7/O),speed:.62+Math.random()*.22,phase:Math.random()*6})}}function Oo(P){for(let O=bi.length-1;O>=0;O--){let B=bi[O];if(B.age+=P,B.age<0)continue;let{sprite:lt}=B;lt.position.y=1+B.age*B.speed,lt.position.x=B.x+Math.sin(B.age*.7+B.phase)*.35,lt.material.rotation=Math.sin(B.age*.9+B.phase)*.06,lt.material.opacity=Math.min(1,B.age/1.2)*Math.min(1,Math.max(0,(17-B.age)/3)),B.age>17&&Fo(O)}}function Fo(P){let[{sprite:O}]=bi.splice(P,1);u.remove(O),O.material.map.dispose(),O.material.dispose()}function Ml(P){Oo(P);for(let O=ii.length-1;O>=0;O--){let B=ii[O];B.age+=P;let lt=B.power*(1-Math.exp(-2.4*B.age));Do.forEach((ot,Gt)=>{B.pos[Gt*3]=B.at.x+ot.x*lt,B.pos[Gt*3+1]=B.at.y+ot.y*lt-.55*B.age*B.age,B.pos[Gt*3+2]=B.at.z+ot.z*lt}),B.points.geometry.attributes.position.needsUpdate=!0,B.points.material.opacity=Math.max(0,1-B.age/2.4),B.age>2.4&&(B.points.geometry.dispose(),B.points.material.dispose(),u.remove(B.points),ii.splice(O,1))}}let bl=new Float32Array(330).map((P,O)=>O%3===1?Math.random()*8:(Math.random()-.5)*18),Sl=new Ye().setAttribute("position",new rn(bl,3)),T=new vo(Sl,new Nr({color:"#fff3cc",size:.06,transparent:!0,opacity:.7,depthWrite:!1}));u.add(T);let H=new wo,$=new it,Z=new ti(new D(0,1,0),0),N=null;function pt(P){let O=f.getBoundingClientRect();$.set((P.clientX-O.left)/O.width*2-1,-((P.clientY-O.top)/O.height)*2+1),H.setFromCamera($,g)}function St(P){return Z.constant=-P,H.ray.intersectPlane(Z,new D)}function Bt(){if(X<60)return null;let P=H.intersectObjects(z.map(O=>O.card.userData.front)).find(O=>sf(O.object.userData.item.card.userData.source,O.uv));return P?P.object.userData.item:null}n.addEventListener("pointerdown",P=>{if(P.button||Zt)return;pt(P);let O=Bt();if(O){let Gt=o&&O===K,ge=St(O.lift);N={type:"item",item:O,moving:Gt,moved:!1,sx:P.clientX,sy:P.clientY,offset:ge?O.pivot.position.clone().sub(ge):null},Gt&&(m.enabled=!1);return}let B=H.intersectObjects(et)[0],lt=X<5,ot=B&&S.worldToLocal(B.point.clone()).z>pn*.78;if(B&&(lt||ot)){m.enabled=!1,N={type:"lid",y:P.clientY,from:X,moved:!1,closed:lt},ht=null;return}N={type:"empty",moved:!1,sx:P.clientX,sy:P.clientY}},!0),window.addEventListener("pointermove",P=>{if(N){if(N.type==="lid"){let O=N.y-P.clientY;Math.abs(O)>4&&(N.moved=!0),N.moved&&xt($n(N.from+O*.45,0,125));return}if(Math.hypot(P.clientX-N.sx,P.clientY-N.sy)>5&&(N.moved=!0),N.type==="item"&&N.moving&&N.moved&&N.offset){pt(P);let O=St(N.item.lift);if(!O)return;let B=Math.round($n(O.x+N.offset.x,-4.5,4.5)*20)/20,lt=Math.round($n(O.z+N.offset.z,.5,6.5)*20)/20;i(N.item.key,{x:B,z:lt},!1)}}});let Ot=new Set;function ee(P){c()||(P.hop=performance.now(),Zn(P.pivot.position,P.baseHeight*P.card.scale.y)),Ot.add(P.key);let O=Ot.size===z.length;s(Ot.size,z.length,P.name),O&&(Ot.clear(),ye())}let se=()=>{if(!N)return;let P=N;N=null,m.enabled=!Zt,P.type==="lid"&&!P.moved&&P.closed&&(Jt(At,2400),ye()),P.type==="empty"&&!P.moved&&o&&ct(null),P.type==="item"&&(!P.moved&&!o?ee(P.item):P.moved?P.moving&&i(P.item.key,{},!0):ct(P.item.key))};window.addEventListener("pointerup",se),window.addEventListener("pointercancel",se),n.addEventListener("pointermove",P=>{if(N||P.pointerType!=="mouse")return;pt(P);let O=Bt();f.style.cursor=O?o&&O===K?"move":"pointer":""});function Ht(){if(!f.isConnected)return;let{clientWidth:P,clientHeight:O}=n;!P||!O||(h.setSize(P,O),g.aspect=P/O,g.fov=g.aspect<.85?52:36,g.updateProjectionMatrix(),x.userData.arrange(g.aspect<.85),Zt?F(we,1):jt&&Pt(jt,0))}new ResizeObserver(Ht).observe(n),Ht();let de=Math.min(devicePixelRatio,2),Re=0,Ie=0;function Rn(P){l||(Ie++,P>1/32&&Re++,!(Ie<90)&&(Re>55&&de>1&&(de=Math.max(1,de-.35),h.setPixelRatio(de)),Ie=Re=0))}let be=new ji,Vt=new D,si=new D,oe={x:0,y:0,tx:0,ty:0},Pn=0;o||n.addEventListener("pointermove",P=>{P.pointerType==="mouse"&&(oe.tx=(P.clientX/innerWidth-.5)*2,oe.ty=(P.clientY/innerHeight-.5)*2)});let zn=null;function In(P){if(P.beta===null||P.gamma===null||El())return;let O=screen.orientation?.angle||0,[B,lt]=O===90?[P.beta,-P.gamma]:O===270?[-P.beta,P.gamma]:[P.gamma,P.beta];Math.abs(B)>80||(zn??={x:B,y:lt},zn.x+=(B-zn.x)*.006,zn.y+=(lt-zn.y)*.006,oe.tx=$n((B-zn.x)/16,-1.4,1.4),oe.ty=$n((lt-zn.y)/16,-1.4,1.4))}function As(){o||l||!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission||window.addEventListener("deviceorientation",In)}function Ve(P,O){let B=1-Math.exp(-O*2.6);oe.x+=(oe.tx-oe.x)*B,oe.y+=(oe.ty-oe.y)*B;let lt=g.position.distanceTo(m.target)/18;Vt.set((Math.sin(P/3900)*.14+oe.x*.55)*lt,(Math.sin(P/5100)*.09-oe.y*.3)*lt,0).applyQuaternion(g.quaternion),g.position.add(Vt),g.lookAt(m.target)}function ri(P){let O=(P-Pn)/1e3,B=O>2.4||X<60;for(let{object:lt,mode:ot,dir:Gt,delay:ge}of k){let Ae=B?0:Math.sin(O*8.5-ge*2)*Math.exp(-O*2.3)*Math.min(1,O*5),Vn=$n((X-20-ge*30)/48,0,1);ot==="grow"?lt.scale.y=Math.max(.01,hf(Vn)+Ae*.018):lt.rotation.x=Gt*(1-hf(Vn))*(Math.PI/2)+Ae*.055}B&&(Pn=0)}let is=!1,On=performance.now();return h.setAnimationLoop(P=>{let O=Math.min(.05,(P-On)/1e3);if(On=P,is||document.hidden)return;if(ht){let ot=$n((P-ht.start)/ht.duration,0,1);xt(ht.from+(ht.to-ht.from)*cf(ot)),ot===1&&(ht.to>60&&ht.from<60&&!c()&&(Pn=P),ht=null)}if(_t){let ot=cf($n((P-_t.start)/_t.duration,0,1));m.target.lerpVectors(_t.fromTarget,_t.to.target,ot);let{from:Gt,end:ge,turn:Ae}=_t;be.set(Gt.radius+(ge.radius-Gt.radius)*ot,Gt.phi+(ge.phi-Gt.phi)*ot,Gt.theta+Ae*ot),g.position.setFromSpherical(be).add(m.target),ot===1&&(_t=null)}let B=g.position.distanceTo(m.target);if(u.fog.near=Math.max(30,B+11),u.fog.far=u.fog.near+28,Q){let ot=$n((P-Q.start)/Q.duration,0,1);b(Ft(Q.from,Q.to,cf(ot))),ot===1&&(Q=null)}Zt?.update(P,we),Pn&&ri(P),Nt(O),Lo(P,O),Ml(O),Rn(O),T.rotation.y=P/6e4,W?.(P/1e3);for(let ot of J){let Gt=Math.sin(P/900+ot.phase);ot.type==="sway"&&(ot.card.rotation.z=Gt*.016),ot.type==="float"&&(ot.card.position.y=Gt*.14),ot.type==="bob"&&(ot.card.position.x=Gt*.28),ot.type==="bobBack"&&(ot.card.position.x=-Gt*.28)}for(let ot of z){if(!ot.hop)continue;let Gt=$n((P-ot.hop)/760,0,1);ot.pivot.position.y=ot.lift+.03+Math.sin(Gt*Math.PI)*.42*(1-Gt*.35);let ge=J.some(Ae=>Ae.card===ot.card&&Ae.type==="sway");ot.card.rotation.z=(ge?ot.card.rotation.z:0)+Math.sin(Gt*Math.PI*3)*.13*(1-Gt),Gt===1&&(ot.hop=0)}if(x.visible?(y.intensity=y.userData.base*yt*(1+Math.sin(P/90)*.05+Math.sin(P/37)*.04),x.userData.wax.emissiveIntensity=.04+.18*yt,x.userData.flames.forEach((ot,Gt)=>{let ge=(1-yt)*.22;ot.visible=yt>.02,ot.scale.y=(.84+Math.sin(P/80+Gt*2)*.07+Math.sin(P/29+Gt)*ge)*(.25+.75*yt)})):y.intensity=0,A.visible=!!K&&X>60,A.visible){let ot=K.pivot.position;A.position.set(ot.x,ot.y+.02,ot.z),A.scale.setScalar(Math.max(.5,K.card.userData.width*K.card.scale.x/2))}m.update();let lt=!o&&!c()&&!_t&&!N;lt&&(si.copy(g.position),Ve(P,O)),h.render(u,g),r?.(f,P),lt&&(g.position.copy(si),g.lookAt(m.target))}),{build:kt,setCustomArt:U,refreshText:dt,followTilt:As,updateItem:Dt,select:ct,setAngle:Jt,setLight:tt,enterMemories:bt,showMemory:F,leaveMemories:j,setFlame:ut,setView:Pt,burst:ye,hopping:()=>z.filter(P=>P.hop).length,itemSpots(){return g.updateMatrixWorld(),z.map(P=>{let O=P.card.localToWorld(new D(0,P.baseHeight*.45,0)).project(g);return{x:(O.x+1)/2*n.clientWidth,y:(1-O.y)/2*n.clientHeight}})},lanterns:tr,get lanternCount(){return bi.length},fireworks(P=12){for(let O=0;O<P;O++)setTimeout(Uo,O*420)},noteVisibility(){u.updateMatrixWorld(!0);let P=new wo,O=[];I.traverse(ot=>{ot.isMesh&&!et.includes(ot)&&ot.visible&&O.push(ot)});let B=0,lt=0;for(let ot=0;ot<=12;ot++)for(let Gt=0;Gt<=12;Gt++){let ge=905+430*ot/12,Ae=100+480*Gt/12,Cs=S.localToWorld(new D(ge/1400*hi-hi/2,.02,pn-Ae/1e3*pn)).clone().sub(g.position);P.set(g.position,Cs.clone().normalize()),P.far=Cs.length()-.05;let Ni=P.intersectObjects(O,!1).find(mn=>{for(let Oi=mn.object;Oi;Oi=Oi.parent)if(!Oi.visible)return!1;if(mn.object.material?.map===void 0||!mn.object.material.alphaTest||!mn.uv)return!mn.object.material.transparent;let Jn=mn.object.parent?.userData.source;return Jn?sf(Jn,mn.uv):!0});lt++,Ni||B++}return B/lt},cardOnScreen(){g.updateMatrixWorld(),u.updateMatrixWorld(!0);let P=[[-hi/2,0,pn],[hi/2,0,pn],[-hi/2,0,0],[hi/2,0,0]].map(lt=>new D(...lt));for(let lt of[-hi/2,hi/2])P.push(S.localToWorld(new D(lt,0,pn)));let O=P.map(lt=>lt.project(g)),B=lt=>(Math.max(...O.map(ot=>ot[lt]))-Math.min(...O.map(ot=>ot[lt])))/2;return{width:+B("x").toFixed(2),height:+B("y").toFixed(2)}},stats:()=>({calls:h.info.render.calls,triangles:h.info.render.triangles,textures:h.info.memory.textures,geometries:h.info.memory.geometries,ratio:de,clear:g.position.distanceTo(m.target)+8<u.fog.near}),getAngle:()=>X,setPaused:P=>{is=P},setOpenAngle:P=>{At=P},cinematic(){Jt(0),Pt("top",0),Pt("full",5600),setTimeout(()=>Jt(At,4e3),900),setTimeout(ye,3700)},snapshot(){m.update();let P=A.visible;A.visible=!1,K?.card.userData.front.material.emissive.set("#000"),h.render(u,g);let O=f.toDataURL("image/png");return A.visible=P,K?.card.userData.front.material.emissive.set("#3a2600"),O},destroy(){Zt?.dispose(),h.setAnimationLoop(null),qt(u);for(let P of Lt.values())C(P,!0).dispose();u.environment?.dispose(),window.removeEventListener("deviceorientation",In),h.dispose(),h.forceContextLoss(),f.remove()},stream:P=>f.captureStream(P)}}export{Jg as a,Qg as b,zx as c,Vx as d};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
