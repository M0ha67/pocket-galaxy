var Ul="160";var pf=0,fh=1,mf=2;var Jd=1,Nl=2,On=3,cs=0,Li=1,Fe=2;var rs=0,or=1,ph=2,mh=3,gh=4,gf=5,bs=100,yf=101,xf=102,yh=103,xh=104,_f=200,vf=201,bf=202,Mf=203,Gc=204,Vc=205,wf=206,Ef=207,Sf=208,Tf=209,Af=210,Rf=211,Cf=212,Pf=213,Lf=214,If=0,kf=1,Df=2,$a=3,Uf=4,Nf=5,Of=6,Ff=7,Ol=0,Bf=1,Hf=2,as=0,zf=1,Gf=2,Vf=3,Wf=4,Xf=5,qf=6;var Kd=300,hr=301,dr=302,Wc=303,Xc=304,Co=306,qc=1e3,hn=1001,Yc=1002,Bi=1003,_h=1004;var rc=1005;var tn=1006,Yf=1007;var Yr=1008;var os=1009,jf=1010,$f=1011,Fl=1012,Qd=1013,ns=1014,ss=1015,jr=1016,tu=1017,eu=1018,Es=1020,Zf=1021,dn=1023,Jf=1024,Kf=1025,Ss=1026,ur=1027,Qf=1028,iu=1029,tp=1030,nu=1031,su=1033,ac=33776,oc=33777,cc=33778,lc=33779,vh=35840,bh=35841,Mh=35842,wh=35843,ru=36196,Eh=37492,Sh=37496,Th=37808,Ah=37809,Rh=37810,Ch=37811,Ph=37812,Lh=37813,Ih=37814,kh=37815,Dh=37816,Uh=37817,Nh=37818,Oh=37819,Fh=37820,Bh=37821,hc=36492,Hh=36494,zh=36495,ep=36283,Gh=36284,Vh=36285,Wh=36286;var Za=2300,Ja=2301,dc=2302,Xh=2400,qh=2401,Yh=2402;var au=3e3,Ts=3001,ip=3200,np=3201,ou=0,sp=1,en="",qe="srgb",Gn="srgb-linear",Bl="display-p3",Po="display-p3-linear",Ka="linear",Ve="srgb",Qa="rec709",to="p3";var Os=7680;var jh=519,rp=512,ap=513,op=514,cu=515,cp=516,lp=517,hp=518,dp=519,jc=35044,lu=35048;var $h="300 es",$c=1035,Hn=2e3,eo=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Zc=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ci[s&255]+Ci[s>>8&255]+Ci[s>>16&255]+Ci[s>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[e&63|128]+Ci[e>>8&255]+"-"+Ci[e>>16&255]+Ci[e>>24&255]+Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]).toLowerCase()}function Si(s,t,e){return Math.max(t,Math.min(e,s))}function up(s,t){return(s%t+t)%t}function fc(s,t,e){return(1-e)*s+e*t}function Zh(s){return(s&s-1)===0&&s!==0}function Jc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ht=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_e=class s{constructor(t,e,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],u=i[2],m=i[5],x=i[8],_=n[0],g=n[3],p=n[6],v=n[1],y=n[4],b=n[7],w=n[2],M=n[5],C=n[8];return r[0]=a*_+o*v+c*w,r[3]=a*g+o*y+c*M,r[6]=a*p+o*b+c*C,r[1]=l*_+d*v+f*w,r[4]=l*g+d*y+f*M,r[7]=l*p+d*b+f*C,r[2]=u*_+m*v+x*w,r[5]=u*g+m*y+x*M,r[8]=u*p+m*b+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-i*r*d+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=d*a-o*l,u=o*c-d*r,m=l*r-a*c,x=e*f+i*u+n*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(n*l-d*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(d*e-n*c)*_,t[5]=(n*r-o*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new _e;function hu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fp(){let s=io("canvas");return s.style.display="block",s}var Jh={};function Gr(s){s in Jh||(Jh[s]=!0,console.warn(s))}var Kh=new _e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qh=new _e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ga={[Gn]:{transfer:Ka,primaries:Qa,toReference:s=>s,fromReference:s=>s},[qe]:{transfer:Ve,primaries:Qa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Po]:{transfer:Ka,primaries:to,toReference:s=>s.applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh)},[Bl]:{transfer:Ve,primaries:to,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qh),fromReference:s=>s.applyMatrix3(Kh).convertLinearToSRGB()}},pp=new Set([Gn,Po]),Le={enabled:!0,_workingColorSpace:Gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!pp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let i=ga[t].toReference,n=ga[e].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ga[s].primaries},getTransfer:function(s){return s===en?Ka:ga[s].transfer}};function cr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,no=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=io("canvas")),Fs.width=t.width,Fs.height=t.height;let i=Fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=cr(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cr(e[i]/255)*255):e[i]=cr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=zn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(gc(n[a].image)):r.push(gc(n[a]))}else r=gc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function gc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?no.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gp=0,nn=class s extends ls{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=hn,n=hn,r=tn,a=Yr,o=dn,c=os,l=s.DEFAULT_ANISOTROPY,d=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=zn(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===Ts?qe:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qc:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qc:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qe?Ts:au}set encoding(t){Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ts?qe:en}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Kd;nn.DEFAULT_ANISOTROPY=1;var vi=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],d=c[4],f=c[8],u=c[1],m=c[5],x=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(m+1)/2,w=(p+1)/2,M=(d+u)/4,C=(f+_)/4,O=(x+g)/4;return y>b&&y>w?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=M/i,r=C/i):b>w?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=M/n,r=O/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=C/r,n=O/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(f-_)/v,this.z=(u-d)/v,this.w=Math.acos((l+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends ls{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new vi(0,0,t,e),this.scissorTest=!1,this.viewport=new vi(0,0,t,e);let n={width:t,height:e,depth:1};i.encoding!==void 0&&(Gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ts?qe:en),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new nn(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Kc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends nn{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qc=class extends nn{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],d=i[n+2],f=i[n+3],u=r[a+0],m=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==u||l!==m||d!==x){let g=1-o,p=c*u+l*m+d*x+f*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,p*v);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w}let b=o*v;if(c=c*g+u*b,l=l*g+m*b,d=d*g+x*b,f=f*g+_*b,g===1-o){let w=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=w,l*=w,d*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+d*f+c*m-l*u,t[e+1]=c*x+d*u+l*f-o*m,t[e+2]=l*x+d*m+o*u-c*f,t[e+3]=d*x-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),f=o(r/2),u=c(i/2),m=c(n/2),x=c(r/2);switch(a){case"XYZ":this._x=u*d*f+l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f-u*m*x;break;case"YXZ":this._x=u*d*f+l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f+u*m*x;break;case"ZXY":this._x=u*d*f-l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f-u*m*x;break;case"ZYX":this._x=u*d*f-l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f+u*m*x;break;case"YZX":this._x=u*d*f+l*m*x,this._y=l*m*f+u*d*x,this._z=l*d*x-u*m*f,this._w=l*d*f-u*m*x;break;case"XZY":this._x=u*d*f-l*m*x,this._y=l*m*f-u*d*x,this._z=l*d*x+u*m*f,this._w=l*d*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],f=e[10],u=i+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-n)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(d-c)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-l)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-n)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Si(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+a*o+n*l-r*c,this._y=n*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-n*o,this._w=a*d-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*n+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,o),f=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(n),i*Math.sin(r),i*Math.cos(r),e*Math.sin(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),d=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*d,this.y=i+c*d+o*l-r*f,this.z=n+c*f+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new I,td=new hi,Wn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),xa.subVectors(this.max,kr),Bs.subVectors(t.a,kr),Hs.subVectors(t.b,kr),zs.subVectors(t.c,kr),Kn.subVectors(Hs,Bs),Qn.subVectors(zs,Hs),gs.subVectors(Bs,zs);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-gs.z,gs.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,gs.z,0,-gs.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-gs.y,gs.x,0];return!xc(e,Bs,Hs,zs,xa)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,Bs,Hs,zs,xa))?!1:(_a.crossVectors(Kn,Qn),e=[_a.x,_a.y,_a.z],xc(e,Bs,Hs,zs,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new I,new I,new I,new I,new I,new I,new I,new I],on=new I,ya=new Wn,Bs=new I,Hs=new I,zs=new I,Kn=new I,Qn=new I,gs=new I,kr=new I,xa=new I,_a=new I,ys=new I;function xc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ys.fromArray(s,r);let o=n.x*Math.abs(ys.x)+n.y*Math.abs(ys.y)+n.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),d=i.dot(ys);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var yp=new Wn,Dr=new I,_c=new I,Xn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Dr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(_c)),this.expandByPoint(Dr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new I,vc=new I,va=new I,ts=new I,bc=new I,ba=new I,Mc=new I,$r=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){vc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=ts.dot(this.direction),c=-ts.dot(va),l=ts.lengthSq(),d=Math.abs(1-a*a),f,u,m,x;if(d>0)if(f=a*c-o,u=a*o-c,x=r*d,f>=0)if(u>=-x)if(u<=x){let _=1/d;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(vc).addScaledVector(va,u),m}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),n=kn.dot(kn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,n,r){bc.subVectors(e,t),ba.subVectors(i,t),Mc.crossVectors(bc,ba);let a=this.direction.dot(Mc),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);let c=o*this.direction.dot(ba.crossVectors(ts,ba));if(c<0)return null;let l=o*this.direction.dot(bc.cross(ts));if(l<0||c+l>a)return null;let d=-o*ts.dot(Mc);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class s{constructor(t,e,i,n,r,a,o,c,l,d,f,u,m,x,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,d,f,u,m,x,_,g)}set(t,e,i,n,r,a,o,c,l,d,f,u,m,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=u,p[3]=m,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*d,m=a*f,x=o*d,_=o*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*d,m=c*f,x=l*d,_=l*f;e[0]=u+_*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=m*o-x,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*d,m=c*f,x=l*d,_=l*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*d,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*d,m=a*f,x=o*d,_=o*f;e[0]=c*d,e[4]=x*l-m,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,x=o*c,_=o*l;e[0]=c*d,e[4]=_-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=m*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*c,m=a*l,x=o*c,_=o*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=u*f+_,e[5]=a*d,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*d,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,i){let n=this.elements;return qi.subVectors(t,e),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),es.crossVectors(i,qi),es.lengthSq()===0&&(Math.abs(i.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),es.crossVectors(i,qi)),es.normalize(),Ma.crossVectors(qi,es),n[0]=es.x,n[4]=Ma.x,n[8]=qi.x,n[1]=es.y,n[5]=Ma.y,n[9]=qi.y,n[2]=es.z,n[6]=Ma.z,n[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],u=i[9],m=i[13],x=i[2],_=i[6],g=i[10],p=i[14],v=i[3],y=i[7],b=i[11],w=i[15],M=n[0],C=n[4],O=n[8],T=n[12],E=n[1],P=n[5],G=n[9],Y=n[13],D=n[2],B=n[6],V=n[10],J=n[14],Q=n[3],K=n[7],ot=n[11],ct=n[15];return r[0]=a*M+o*E+c*D+l*Q,r[4]=a*C+o*P+c*B+l*K,r[8]=a*O+o*G+c*V+l*ot,r[12]=a*T+o*Y+c*J+l*ct,r[1]=d*M+f*E+u*D+m*Q,r[5]=d*C+f*P+u*B+m*K,r[9]=d*O+f*G+u*V+m*ot,r[13]=d*T+f*Y+u*J+m*ct,r[2]=x*M+_*E+g*D+p*Q,r[6]=x*C+_*P+g*B+p*K,r[10]=x*O+_*G+g*V+p*ot,r[14]=x*T+_*Y+g*J+p*ct,r[3]=v*M+y*E+b*D+w*Q,r[7]=v*C+y*P+b*B+w*K,r[11]=v*O+y*G+b*V+w*ot,r[15]=v*T+y*Y+b*J+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],f=t[6],u=t[10],m=t[14],x=t[3],_=t[7],g=t[11],p=t[15];return x*(+r*c*f-n*l*f-r*o*u+i*l*u+n*o*m-i*c*m)+_*(+e*c*m-e*l*u+r*a*u-n*a*m+n*l*d-r*c*d)+g*(+e*l*f-e*o*m-r*a*f+i*a*m+r*o*d-i*l*d)+p*(-n*o*d-e*c*f+e*o*u+n*a*f-i*a*u+i*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=t[9],u=t[10],m=t[11],x=t[12],_=t[13],g=t[14],p=t[15],v=f*g*l-_*u*l+_*c*m-o*g*m-f*c*p+o*u*p,y=x*u*l-d*g*l-x*c*m+a*g*m+d*c*p-a*u*p,b=d*_*l-x*f*l+x*o*m-a*_*m-d*o*p+a*f*p,w=x*f*c-d*_*c-x*o*u+a*_*u+d*o*g-a*f*g,M=e*v+i*y+n*b+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=v*C,t[1]=(_*u*r-f*g*r-_*n*m+i*g*m+f*n*p-i*u*p)*C,t[2]=(o*g*r-_*c*r+_*n*l-i*g*l-o*n*p+i*c*p)*C,t[3]=(f*c*r-o*u*r-f*n*l+i*u*l+o*n*m-i*c*m)*C,t[4]=y*C,t[5]=(d*g*r-x*u*r+x*n*m-e*g*m-d*n*p+e*u*p)*C,t[6]=(x*c*r-a*g*r-x*n*l+e*g*l+a*n*p-e*c*p)*C,t[7]=(a*u*r-d*c*r+d*n*l-e*u*l-a*n*m+e*c*m)*C,t[8]=b*C,t[9]=(x*f*r-d*_*r-x*i*m+e*_*m+d*i*p-e*f*p)*C,t[10]=(a*_*r-x*o*r+x*i*l-e*_*l-a*i*p+e*o*p)*C,t[11]=(d*o*r-a*f*r-d*i*l+e*f*l+a*i*m-e*o*m)*C,t[12]=w*C,t[13]=(d*_*n-x*f*n+x*i*u-e*_*u-d*i*g+e*f*g)*C,t[14]=(x*o*n-a*_*n-x*i*c+e*_*c+a*i*g-e*o*g)*C,t[15]=(a*f*n-d*o*n+d*i*c-e*f*c-a*i*u+e*o*u)*C,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*a,0,l*c-n*o,d*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,f=o+o,u=r*l,m=r*d,x=r*f,_=a*d,g=a*f,p=o*f,v=c*l,y=c*d,b=c*f,w=i.x,M=i.y,C=i.z;return n[0]=(1-(_+p))*w,n[1]=(m+b)*w,n[2]=(x-y)*w,n[3]=0,n[4]=(m-b)*M,n[5]=(1-(u+p))*M,n[6]=(g+v)*M,n[7]=0,n[8]=(x+y)*C,n[9]=(g-v)*C,n[10]=(1-(u+_))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Gs.set(n[0],n[1],n[2]).length(),a=Gs.set(n[4],n[5],n[6]).length(),o=Gs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],cn.copy(this);let l=1/r,d=1/a,f=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=d,cn.elements[5]*=d,cn.elements[6]*=d,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Hn){let c=this.elements,l=2*r/(e-t),d=2*r/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),m,x;if(o===Hn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===eo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Hn){let c=this.elements,l=1/(e-t),d=1/(i-n),f=1/(a-r),u=(e+t)*l,m=(i+n)*d,x,_;if(o===Hn)x=(a+r)*f,_=-2*f;else if(o===eo)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gs=new I,cn=new pe,xp=new I(0,0,0),_p=new I(1,1,1),es=new I,Ma=new I,qi=new I,ed=new pe,id=new hi,fr=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],d=n[9],f=n[2],u=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(Si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Si(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Si(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Si(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Si(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vp=0,nd=new I,Vs=new hi,Dn=new pe,wa=new I,Ur=new I,bp=new I,Mp=new hi,sd=new I(1,0,0),rd=new I(0,1,0),ad=new I(0,0,1),wp={type:"added"},Ep={type:"removed"},bi=class s extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new fr,i=new hi,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new pe},normalMatrix:{value:new _e}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ur,wa,this.up):Dn.lookAt(wa,Ur,this.up),this.quaternion.setFromRotationMatrix(Dn),n&&(Dn.extractRotation(n.matrixWorld),Vs.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++){let o=n[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};bi.DEFAULT_UP=new I(0,1,0);bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new I,Un=new I,wc=new I,Nn=new I,Ws=new I,Xs=new I,od=new I,Ec=new I,Sc=new I,Tc=new I,Ea=!1,ws=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),Un.subVectors(i,e),wc.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Un),c=ln.dot(wc),l=Un.dot(Un),d=Un.dot(wc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*d)*u,x=(a*d-o*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getUV(t,e,i,n,r,a,o,c){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),this.getInterpolation(t,e,i,n,r,a,o,c)}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),Un.subVectors(t,e),ln.cross(Un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),ln.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,n,r){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ws.subVectors(n,i),Xs.subVectors(r,i),Ec.subVectors(t,i);let c=Ws.dot(Ec),l=Xs.dot(Ec);if(c<=0&&l<=0)return e.copy(i);Sc.subVectors(t,n);let d=Ws.dot(Sc),f=Xs.dot(Sc);if(d>=0&&f<=d)return e.copy(n);let u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Ws,a);Tc.subVectors(t,r);let m=Ws.dot(Tc),x=Xs.dot(Tc);if(x>=0&&m<=x)return e.copy(r);let _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(i).addScaledVector(Xs,o);let g=d*x-m*f;if(g<=0&&f-d>=0&&m-x>=0)return od.subVectors(r,n),o=(f-d)/(f-d+(m-x)),e.copy(n).addScaledVector(od,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Le.workingColorSpace){if(t=up(t,1),e=Si(e,0,1),i=Si(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return Le.toWorkingColorSpace(this,n),this}setStyle(t,e=qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let i=du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=mc(t.r),this.g=mc(t.g),this.b=mc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Le.fromWorkingColorSpace(Pi.copy(this),t),Math.round(Si(Pi.r*255,0,255))*65536+Math.round(Si(Pi.g*255,0,255))*256+Math.round(Si(Pi.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(Pi.copy(this),e);let i=Pi.r,n=Pi.g,r=Pi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case i:c=(n-r)/f+(n<r?6:0);break;case n:c=(r-i)/f+2;break;case r:c=(i-n)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(Pi.copy(this),e),t.r=Pi.r,t.g=Pi.g,t.b=Pi.b,t}getStyle(t=qe){Le.fromWorkingColorSpace(Pi.copy(this),t);let e=Pi.r,i=Pi.g,n=Pi.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Sa);let i=fc(is.h,Sa.h,e),n=fc(is.s,Sa.s,e),r=fc(is.l,Sa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new Ut;Ut.NAMES=du;var Sp=0,wn=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=or,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ji=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oi=new I,Ta=new ht,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix3(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),n=Oe(n,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}};var oo=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Tp=0,Qi=new pe,Rc=new bi,qs=new I,Yi=new Wn,Nr=new Wn,_i=new I,Te=class s extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?co:oo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ne(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?(_i.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(_i),_i.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(_i)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(_i.addVectors(Yi.min,Nr.min),Yi.expandByPoint(_i),_i.addVectors(Yi.max,Nr.max),Yi.expandByPoint(_i)):(Yi.expandByPoint(Nr.min),Yi.expandByPoint(Nr.max))}Yi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)_i.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(_i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)_i.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(t,l),_i.add(qs)),n=Math.max(n,i.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,n=e.position.array,r=e.normal.array,a=e.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],d=[];for(let E=0;E<o;E++)l[E]=new I,d[E]=new I;let f=new I,u=new I,m=new I,x=new ht,_=new ht,g=new ht,p=new I,v=new I;function y(E,P,G){f.fromArray(n,E*3),u.fromArray(n,P*3),m.fromArray(n,G*3),x.fromArray(a,E*2),_.fromArray(a,P*2),g.fromArray(a,G*2),u.sub(f),m.sub(f),_.sub(x),g.sub(x);let Y=1/(_.x*g.y-g.x*_.y);isFinite(Y)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(m,-_.y).multiplyScalar(Y),v.copy(m).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(Y),l[E].add(p),l[P].add(p),l[G].add(p),d[E].add(v),d[P].add(v),d[G].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,P=b.length;E<P;++E){let G=b[E],Y=G.start,D=G.count;for(let B=Y,V=Y+D;B<V;B+=3)y(i[B+0],i[B+1],i[B+2])}let w=new I,M=new I,C=new I,O=new I;function T(E){C.fromArray(r,E*3),O.copy(C);let P=l[E];w.copy(P),w.sub(C.multiplyScalar(C.dot(P))).normalize(),M.crossVectors(O,P);let Y=M.dot(d[E])<0?-1:1;c[E*4]=w.x,c[E*4+1]=w.y,c[E*4+2]=w.z,c[E*4+3]=Y}for(let E=0,P=b.length;E<P;++E){let G=b[E],Y=G.start,D=G.count;for(let B=Y,V=Y+D;B<V;B+=3)T(i[B+0]),T(i[B+1]),T(i[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let n=new I,r=new I,a=new I,o=new I,c=new I,l=new I,d=new I,f=new I;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),d.subVectors(a,r),f.subVectors(n,r),d.cross(f),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),f.subVectors(n,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,f=o.normalized,u=new l.constructor(c.length*d),m=0,x=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*d;for(let p=0;p<d;p++)u[x++]=l[m++]}return new Ge(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){let u=l[d],m=t(u,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];d.push(m.toJSON(t.data))}d.length>0&&(n[c]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],f=r[l];for(let u=0,m=f.length;u<m;u++)d.push(f[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cd=new pe,xs=new $r,Aa=new Xn,ld=new I,Ys=new I,js=new I,$s=new I,Cc=new I,Ra=new I,Ca=new ht,Pa=new ht,La=new ht,hd=new I,dd=new I,ud=new I,Ia=new I,ka=new I,Kt=class extends bi{constructor(t=new Te,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],f=r[c];d!==0&&(Cc.fromBufferAttribute(f,t),a?Ra.addScaledVector(Cc,d):Ra.addScaledVector(Cc.sub(e),d))}e.add(Ra)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Aa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Aa,ld)===null||xs.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(cd.copy(r).invert(),xs.copy(t.ray).applyMatrix4(cd),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=a[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=v,w=y;b<w;b+=3){let M=o.getX(b),C=o.getX(b+1),O=o.getX(b+2);n=Da(this,p,t,i,l,d,f,M,C,O),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=x,p=_;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);n=Da(this,a,t,i,l,d,f,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=a[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let b=v,w=y;b<w;b+=3){let M=b,C=b+1,O=b+2;n=Da(this,p,t,i,l,d,f,M,C,O),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=x,p=_;g<p;g+=3){let v=g,y=g+1,b=g+2;n=Da(this,a,t,i,l,d,f,v,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Ap(s,t,e,i,n,r,a,o){let c;if(t.side===Li?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===cs,o),c===null)return null;ka.copy(o),ka.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ka);return l<e.near||l>e.far?null:{distance:l,point:ka.clone(),object:s}}function Da(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,Ys),s.getVertexPosition(c,js),s.getVertexPosition(l,$s);let d=Ap(s,t,e,i,Ys,js,$s,Ia);if(d){n&&(Ca.fromBufferAttribute(n,o),Pa.fromBufferAttribute(n,c),La.fromBufferAttribute(n,l),d.uv=ws.getInterpolation(Ia,Ys,js,$s,Ca,Pa,La,new ht)),r&&(Ca.fromBufferAttribute(r,o),Pa.fromBufferAttribute(r,c),La.fromBufferAttribute(r,l),d.uv1=ws.getInterpolation(Ia,Ys,js,$s,Ca,Pa,La,new ht),d.uv2=d.uv1),a&&(hd.fromBufferAttribute(a,o),dd.fromBufferAttribute(a,c),ud.fromBufferAttribute(a,l),d.normal=ws.getInterpolation(Ia,Ys,js,$s,hd,dd,ud,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};ws.getNormal(Ys,js,$s,f.normal),d.face=f}return d}var Et=class s extends Te{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],f=[],u=0,m=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,r,4),x("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function x(_,g,p,v,y,b,w,M,C,O,T){let E=b/C,P=w/O,G=b/2,Y=w/2,D=M/2,B=C+1,V=O+1,J=0,Q=0,K=new I;for(let ot=0;ot<V;ot++){let ct=ot*P-Y;for(let vt=0;vt<B;vt++){let Z=vt*E-G;K[_]=Z*v,K[g]=ct*y,K[p]=D,l.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[p]=M>0?1:-1,d.push(K.x,K.y,K.z),f.push(vt/C),f.push(1-ot/O),J+=1}}for(let ot=0;ot<O;ot++)for(let ct=0;ct<C;ct++){let vt=u+ct+B*ot,Z=u+ct+B*(ot+1),st=u+(ct+1)+B*(ot+1),bt=u+(ct+1)+B*ot;c.push(vt,Z,bt),c.push(Z,st,bt),Q+=6}o.addGroup(m,Q,T),m+=Q,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Fi(s){let t={};for(let e=0;e<s.length;e++){let i=pr(s[e]);for(let n in i)t[n]=i[n]}return t}function Rp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function uu(s){return s.getRenderTarget()===null?s.outputColorSpace:Le.workingColorSpace}var Cp={clone:pr,merge:Fi},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},lo=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=class extends lo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,tl=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Hi(Zs,Js,t,e);n.layers=this.layers,this.add(n);let r=new Hi(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new Hi(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new Hi(Zs,Js,t,e);o.layers=this.layers,this.add(o);let c=new Hi(Zs,Js,t,e);c.layers=this.layers,this.add(c);let l=new Hi(Zs,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(f,u,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ho=class extends nn{constructor(t,e,i,n,r,a,o,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:hr,super(t,e,i,n,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];e.encoding!==void 0&&(Gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ts?qe:en),this.texture=new ho(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Et(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Li,blending:rs});r.uniforms.tEquirect.value=e;let a=new Kt(n,r),o=e.minFilter;return e.minFilter===Yr&&(e.minFilter=tn),new tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Pc=new I,Ip=new I,kp=new _e,Fn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Pc.subVectors(i,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kp.getNormalMatrix(t),n=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Xn,Ua=new I,Zr=class{constructor(t=new Fn,e=new Fn,i=new Fn,n=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],c=n[3],l=n[4],d=n[5],f=n[6],u=n[7],m=n[8],x=n[9],_=n[10],g=n[11],p=n[12],v=n[13],y=n[14],b=n[15];if(i[0].setComponents(c-r,u-l,g-m,b-p).normalize(),i[1].setComponents(c+r,u+l,g+m,b+p).normalize(),i[2].setComponents(c+a,u+d,g+x,b+v).normalize(),i[3].setComponents(c-a,u-d,g-x,b-v).normalize(),i[4].setComponents(c-o,u-f,g-_,b-y).normalize(),e===Hn)i[5].setComponents(c+o,u+f,g+_,b+y).normalize();else if(e===eo)i[5].setComponents(o,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ua.x=n.normal.x>0?t.max.x:t.min.x,Ua.y=n.normal.y>0?t.max.y:t.min.y,Ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Dp(s,t){let e=t.isWebGL2,i=new WeakMap;function n(l,d){let f=l.array,u=l.usage,m=f.byteLength,x=s.createBuffer();s.bindBuffer(d,x),s.bufferData(d,f,u),l.onUploadCallback();let _;if(f instanceof Float32Array)_=s.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=s.SHORT;else if(f instanceof Uint32Array)_=s.UNSIGNED_INT;else if(f instanceof Int32Array)_=s.INT;else if(f instanceof Int8Array)_=s.BYTE;else if(f instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,d,f){let u=d.array,m=d._updateRange,x=d.updateRanges;if(s.bindBuffer(f,l),m.count===-1&&x.length===0&&s.bufferSubData(f,0,u),x.length!==0){for(let _=0,g=x.length;_<g;_++){let p=x[_];e?s.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):s.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}d.clearUpdateRanges()}m.count!==-1&&(e?s.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):s.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),d.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);d&&(s.deleteBuffer(d.buffer),i.delete(l))}function c(l,d){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=i.get(l);if(f===void 0)i.set(l,n(l,d));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,d),f.version=l.version}}return{get:a,remove:o,update:c}}var di=class s extends Te{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,f=t/o,u=e/c,m=[],x=[],_=[],g=[];for(let p=0;p<d;p++){let v=p*u-a;for(let y=0;y<l;y++){let b=y*f-r;x.push(b,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,b=v+l*(p+1),w=v+1+l*(p+1),M=v+1+l*p;m.push(y,b,M),m.push(b,w,M)}this.setIndex(m),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,fm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Um=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,ng=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cg=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,dg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,fg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ue={alphahash_fragment:Up,alphahash_pars_fragment:Np,alphamap_fragment:Op,alphamap_pars_fragment:Fp,alphatest_fragment:Bp,alphatest_pars_fragment:Hp,aomap_fragment:zp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Qp,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:im,color_vertex:nm,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:am,displacementmap_pars_vertex:om,displacementmap_vertex:cm,emissivemap_fragment:lm,emissivemap_pars_fragment:hm,colorspace_fragment:dm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:bm,gradientmap_pars_fragment:Mm,lightmap_fragment:wm,lightmap_pars_fragment:Em,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Lm,lights_phong_pars_fragment:Im,lights_physical_fragment:km,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Om,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:zm,map_fragment:Gm,map_pars_fragment:Vm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphcolor_vertex:jm,morphnormal_vertex:$m,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:Qm,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:i0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:h0,project_vertex:d0,dithering_fragment:u0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:y0,shadowmap_vertex:x0,shadowmask_pars_fragment:_0,skinbase_vertex:v0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:E0,specularmap_pars_fragment:S0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:I0,worldpos_vertex:k0,background_vert:D0,background_frag:U0,backgroundCube_vert:N0,backgroundCube_frag:O0,cube_vert:F0,cube_frag:B0,depth_vert:H0,depth_frag:z0,distanceRGBA_vert:G0,distanceRGBA_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:j0,meshbasic_frag:$0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:Q0,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ig,meshphong_frag:ng,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:cg,points_frag:lg,shadow_vert:hg,shadow_frag:dg,sprite_vert:ug,sprite_frag:fg},mt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Mn={basic:{uniforms:Fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Fi([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Fi([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Fi([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Fi([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Fi([mt.points,mt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Fi([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Fi([mt.common,mt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Fi([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Fi([mt.sprite,mt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Fi([mt.common,mt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Fi([mt.lights,mt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Mn.physical={uniforms:Fi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Na={r:0,b:0,g:0};function pg(s,t,e,i,n,r,a){let o=new Ut(0),c=r===!0?0:1,l,d,f=null,u=0,m=null;function x(g,p){let v=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?e:t).get(y)),y===null?_(o,c):y&&y.isColor&&(_(y,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Co)?(d===void 0&&(d=new Kt(new Et(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:pr(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=Le.getTransfer(y.colorSpace)!==Ve,(f!==y||u!==y.version||m!==s.toneMapping)&&(d.material.needsUpdate=!0,f=y,u=y.version,m=s.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new di(2,2),new un({name:"BackgroundMaterial",uniforms:pr(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Le.getTransfer(y.colorSpace)!==Ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,m=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,p){g.getRGB(Na,uu(s)),i.buffers.color.setClear(Na.r,Na.g,Na.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,_(o,c)},render:x}}function mg(s,t,e,i){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=g(null),l=c,d=!1;function f(D,B,V,J,Q){let K=!1;if(a){let ot=_(J,V,B);l!==ot&&(l=ot,m(l.object)),K=p(D,J,V,Q),K&&v(D,J,V,Q)}else{let ot=B.wireframe===!0;(l.geometry!==J.id||l.program!==V.id||l.wireframe!==ot)&&(l.geometry=J.id,l.program=V.id,l.wireframe=ot,K=!0)}Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(K||d)&&(d=!1,O(D,B,V,J),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function u(){return i.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(D){return i.isWebGL2?s.bindVertexArray(D):r.bindVertexArrayOES(D)}function x(D){return i.isWebGL2?s.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function _(D,B,V){let J=V.wireframe===!0,Q=o[D.id];Q===void 0&&(Q={},o[D.id]=Q);let K=Q[B.id];K===void 0&&(K={},Q[B.id]=K);let ot=K[J];return ot===void 0&&(ot=g(u()),K[J]=ot),ot}function g(D){let B=[],V=[],J=[];for(let Q=0;Q<n;Q++)B[Q]=0,V[Q]=0,J[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:J,object:D,attributes:{},index:null}}function p(D,B,V,J){let Q=l.attributes,K=B.attributes,ot=0,ct=V.getAttributes();for(let vt in ct)if(ct[vt].location>=0){let st=Q[vt],bt=K[vt];if(bt===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;ot++}return l.attributesNum!==ot||l.index!==J}function v(D,B,V,J){let Q={},K=B.attributes,ot=0,ct=V.getAttributes();for(let vt in ct)if(ct[vt].location>=0){let st=K[vt];st===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),Q[vt]=bt,ot++}l.attributes=Q,l.attributesNum=ot,l.index=J}function y(){let D=l.newAttributes;for(let B=0,V=D.length;B<V;B++)D[B]=0}function b(D){w(D,0)}function w(D,B){let V=l.newAttributes,J=l.enabledAttributes,Q=l.attributeDivisors;V[D]=1,J[D]===0&&(s.enableVertexAttribArray(D),J[D]=1),Q[D]!==B&&((i.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,B),Q[D]=B)}function M(){let D=l.newAttributes,B=l.enabledAttributes;for(let V=0,J=B.length;V<J;V++)B[V]!==D[V]&&(s.disableVertexAttribArray(V),B[V]=0)}function C(D,B,V,J,Q,K,ot){ot===!0?s.vertexAttribIPointer(D,B,V,Q,K):s.vertexAttribPointer(D,B,V,J,Q,K)}function O(D,B,V,J){if(i.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Q=J.attributes,K=V.getAttributes(),ot=B.defaultAttributeValues;for(let ct in K){let vt=K[ct];if(vt.location>=0){let Z=Q[ct];if(Z===void 0&&(ct==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),ct==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let st=Z.normalized,bt=Z.itemSize,kt=e.get(Z);if(kt===void 0)continue;let St=kt.buffer,$t=kt.type,se=kt.bytesPerElement,Dt=i.isWebGL2===!0&&($t===s.INT||$t===s.UNSIGNED_INT||Z.gpuType===Qd);if(Z.isInterleavedBufferAttribute){let ee=Z.data,k=ee.stride,ft=Z.offset;if(ee.isInstancedInterleavedBuffer){for(let et=0;et<vt.locationSize;et++)w(vt.location+et,ee.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let et=0;et<vt.locationSize;et++)b(vt.location+et);s.bindBuffer(s.ARRAY_BUFFER,St);for(let et=0;et<vt.locationSize;et++)C(vt.location+et,bt/vt.locationSize,$t,st,k*se,(ft+bt/vt.locationSize*et)*se,Dt)}else{if(Z.isInstancedBufferAttribute){for(let ee=0;ee<vt.locationSize;ee++)w(vt.location+ee,Z.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ee=0;ee<vt.locationSize;ee++)b(vt.location+ee);s.bindBuffer(s.ARRAY_BUFFER,St);for(let ee=0;ee<vt.locationSize;ee++)C(vt.location+ee,bt/vt.locationSize,$t,st,bt*se,bt/vt.locationSize*ee*se,Dt)}}else if(ot!==void 0){let st=ot[ct];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(vt.location,st);break;case 3:s.vertexAttrib3fv(vt.location,st);break;case 4:s.vertexAttrib4fv(vt.location,st);break;default:s.vertexAttrib1fv(vt.location,st)}}}}M()}function T(){G();for(let D in o){let B=o[D];for(let V in B){let J=B[V];for(let Q in J)x(J[Q].object),delete J[Q];delete B[V]}delete o[D]}}function E(D){if(o[D.id]===void 0)return;let B=o[D.id];for(let V in B){let J=B[V];for(let Q in J)x(J[Q].object),delete J[Q];delete B[V]}delete o[D.id]}function P(D){for(let B in o){let V=o[B];if(V[D.id]===void 0)continue;let J=V[D.id];for(let Q in J)x(J[Q].object),delete J[Q];delete V[D.id]}}function G(){Y(),d=!0,l!==c&&(l=c,m(l.object))}function Y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:G,resetDefaultState:Y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:b,disableUnusedAttributes:M}}function gg(s,t,e,i){let n=i.isWebGL2,r;function a(d){r=d}function o(d,f){s.drawArrays(r,d,f),e.update(f,r,1)}function c(d,f,u){if(u===0)return;let m,x;if(n)m=s,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,d,f,u),e.update(f,r,u)}function l(d,f,u){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<u;x++)this.render(d[x],f[x]);else{m.multiDrawArraysWEBGL(r,d,0,f,0,u);let x=0;for(let _=0;_<u;_++)x+=f[_];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function yg(s,t,e){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),d=e.logarithmicDepthBuffer===!0,f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,b=a||t.has("OES_texture_float"),w=y&&b,M=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:n,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:d,maxTextures:f,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:M}}function xg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Fn,o=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||n;return n=u,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!n||x===null||x.length===0||r&&!g)r?d(null):l();else{let v=r?0:i,y=v*4,b=p.clippingState||null;c.value=b,b=d(x,u,y,m);for(let w=0;w!==y;++w)b[w]=e[w];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(f,u,m,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,x!==!0||g===null){let p=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,b=m;y!==_;++y,b+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function _g(s){let t=new WeakMap;function e(a,o){return o===Wc?a.mapping=hr:o===Xc&&(a.mapping=dr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wc||o===Xc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new el(c.height/2);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var uo=class extends lo{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sr=4,fd=[.125,.215,.35,.446,.526,.582],Ms=20,Lc=new uo,pd=new Ut,Ic=null,kc=0,Dc=0,vs=(1+Math.sqrt(5))/2,Ks=1/vs,md=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,vs,Ks),new I(0,vs,-Ks),new I(Ks,0,vs),new I(-Ks,0,vs),new I(vs,Ks,0),new I(-vs,Ks,0)],fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ic=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ic,kc,Dc),t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ic=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:jr,format:dn,colorSpace:Gn,depthBuffer:!1},n=gd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=bg(r,t,e)}return n}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Lc)}_sceneToCubeUV(t,e,i,n){let o=new Hi(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(pd),d.toneMapping=as,d.autoClear=!1;let m=new ji({name:"PMREM.Background",side:Li,depthWrite:!1,depthTest:!1}),x=new Kt(new Et,m),_=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,_=!0):(m.color.copy(pd),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let y=this._cubeSize;Oa(n,v*y,p>2?y:0,y,y),d.setRenderTarget(n),_&&d.render(x,o),d.render(t,o)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===hr||t.mapping===dr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Oa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Lc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=md[(n-1)%md.length];this._blur(t,n-1,n,r,a)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Kt(this._lodPlanes[n],l),u=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ms-1),_=r/x,g=isFinite(r)?1+Math.floor(d*_):Ms;g>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ms}`);let p=[],v=0;for(let C=0;C<Ms;++C){let O=C/_,T=Math.exp(-O*O/2);p.push(T),C===0?v+=T:C<g&&(v+=2*T)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-i;let b=this._sizeLods[n],w=3*b*(n>y-sr?n-y+sr:0),M=4*(this._cubeSize-b);Oa(e,w,M,3*b,2*b),c.setRenderTarget(e),c.render(f,Lc)}};function vg(s){let t=[],e=[],i=[],n=s,r=s-sr+1+fd.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let c=1/o;a>s-sr?c=fd[a-s+sr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,x=6,_=3,g=2,p=1,v=new Float32Array(_*x*m),y=new Float32Array(g*x*m),b=new Float32Array(p*x*m);for(let M=0;M<m;M++){let C=M%3*2/3-1,O=M>2?0:-1,T=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];v.set(T,_*x*M),y.set(u,g*x*M);let E=[M,M,M,M,M,M];b.set(E,p*x*M)}let w=new Te;w.setAttribute("position",new Ge(v,_)),w.setAttribute("uv",new Ge(y,g)),w.setAttribute("faceIndex",new Ge(b,p)),t.push(w),n>sr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gd(s,t,e){let i=new Vn(s,t,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oa(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function bg(s,t,e){let i=new Float32Array(Ms),n=new I(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function yd(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function xd(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function Mg(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Wc||c===Xc,d=c===hr||c===dr;if(l||d)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new fo(s)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(l&&f&&f.height>0||d&&f&&n(f)){e===null&&(e=new fo(s));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function n(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function wg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let n=e(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Eg(s,t,e,i){let n={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete n[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let x in u)t.update(u[x],s.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let _=m[x];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,x=f.attributes.position,_=0;if(m!==null){let v=m.array;_=m.version;for(let y=0,b=v.length;y<b;y+=3){let w=v[y+0],M=v[y+1],C=v[y+2];u.push(w,M,M,C,C,w)}}else if(x!==void 0){let v=x.array;_=x.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let w=y+0,M=y+1,C=y+2;u.push(w,M,M,C,C,w)}}else return;let g=new(hu(u)?co:oo)(u,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function d(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function Sg(s,t,e,i){let n=i.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function d(m,x){s.drawElements(r,x,o,m*c),e.update(x,r,1)}function f(m,x,_){if(_===0)return;let g,p;if(n)g=s,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,x,o,m*c,_),e.update(x,r,_)}function u(m,x,_){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<_;p++)this.render(m[p]/c,x[p]);else{g.multiDrawElementsWEBGL(r,x,0,o,m,0,_);let p=0;for(let v=0;v<_;v++)p+=x[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=d,this.renderInstances=f,this.renderMultiDraw=u}function Tg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ag(s,t){return s[0]-t[0]}function Rg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Cg(s,t,e){let i={},n=new Float32Array(8),r=new WeakMap,a=new vi,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,d,f){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=m!==void 0?m.length:0,_=r.get(d);if(_===void 0||_.count!==x){let D=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let v=d.morphAttributes.position!==void 0,y=d.morphAttributes.normal!==void 0,b=d.morphAttributes.color!==void 0,w=d.morphAttributes.position||[],M=d.morphAttributes.normal||[],C=d.morphAttributes.color||[],O=0;v===!0&&(O=1),y===!0&&(O=2),b===!0&&(O=3);let T=d.attributes.position.count*O,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let P=new Float32Array(T*E*4*x),G=new ro(P,T,E,x);G.type=ss,G.needsUpdate=!0;let Y=O*4;for(let B=0;B<x;B++){let V=w[B],J=M[B],Q=C[B],K=T*E*4*B;for(let ot=0;ot<V.count;ot++){let ct=ot*Y;v===!0&&(a.fromBufferAttribute(V,ot),P[K+ct+0]=a.x,P[K+ct+1]=a.y,P[K+ct+2]=a.z,P[K+ct+3]=0),y===!0&&(a.fromBufferAttribute(J,ot),P[K+ct+4]=a.x,P[K+ct+5]=a.y,P[K+ct+6]=a.z,P[K+ct+7]=0),b===!0&&(a.fromBufferAttribute(Q,ot),P[K+ct+8]=a.x,P[K+ct+9]=a.y,P[K+ct+10]=a.z,P[K+ct+11]=Q.itemSize===4?a.w:1)}}_={count:x,texture:G,size:new ht(T,E)},r.set(d,_),d.addEventListener("dispose",D)}let g=0;for(let v=0;v<u.length;v++)g+=u[v];let p=d.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",p),f.getUniforms().setValue(s,"morphTargetInfluences",u),f.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let m=u===void 0?0:u.length,x=i[d.id];if(x===void 0||x.length!==m){x=[];for(let y=0;y<m;y++)x[y]=[y,0];i[d.id]=x}for(let y=0;y<m;y++){let b=x[y];b[0]=y,b[1]=u[y]}x.sort(Rg);for(let y=0;y<8;y++)y<m&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Ag);let _=d.morphAttributes.position,g=d.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let b=o[y],w=b[0],M=b[1];w!==Number.MAX_SAFE_INTEGER&&M?(_&&d.getAttribute("morphTarget"+y)!==_[w]&&d.setAttribute("morphTarget"+y,_[w]),g&&d.getAttribute("morphNormal"+y)!==g[w]&&d.setAttribute("morphNormal"+y,g[w]),n[y]=M,p+=M):(_&&d.hasAttribute("morphTarget"+y)===!0&&d.deleteAttribute("morphTarget"+y),g&&d.hasAttribute("morphNormal"+y)===!0&&d.deleteAttribute("morphNormal"+y),n[y]=0)}let v=d.morphTargetsRelative?1:1-p;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",n)}}return{update:c}}function Pg(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,d=c.geometry,f=t.get(c,d);if(n.get(f)!==l&&(t.update(f),n.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return f}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var po=class extends nn{constructor(t,e,i,n,r,a,o,c,l,d){if(d=d!==void 0?d:Ss,d!==Ss&&d!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Ss&&(i=ns),i===void 0&&d===ur&&(i=Es),super(null,n,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Bi,this.minFilter=c!==void 0?c:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new nn,mu=new po(1,1);mu.compareFunction=cu;var gu=new ro,yu=new Qc,xu=new ho,_d=[],vd=[],bd=new Float32Array(16),Md=new Float32Array(9),wd=new Float32Array(4);function wr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=_d[n];if(r===void 0&&(r=new Float32Array(n),_d[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ui(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function fi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Lo(s,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;s.uniform2fv(this.addr,t),fi(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ui(e,t))return;s.uniform3fv(this.addr,t),fi(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;s.uniform4fv(this.addr,t),fi(e,t)}}function Ug(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;wd.set(i),s.uniformMatrix2fv(this.addr,!1,wd),fi(e,i)}}function Ng(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;Md.set(i),s.uniformMatrix3fv(this.addr,!1,Md),fi(e,i)}}function Og(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ui(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),fi(e,t)}else{if(ui(e,i))return;bd.set(i),s.uniformMatrix4fv(this.addr,!1,bd),fi(e,i)}}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;s.uniform2iv(this.addr,t),fi(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;s.uniform3iv(this.addr,t),fi(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;s.uniform4iv(this.addr,t),fi(e,t)}}function Gg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ui(e,t))return;s.uniform2uiv(this.addr,t),fi(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ui(e,t))return;s.uniform3uiv(this.addr,t),fi(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ui(e,t))return;s.uniform4uiv(this.addr,t),fi(e,t)}}function qg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r=this.type===s.SAMPLER_2D_SHADOW?mu:pu;e.setTexture2D(t||r,n)}function Yg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||yu,n)}function jg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||xu,n)}function $g(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||gu,n)}function Zg(s){switch(s){case 5126:return Lg;case 35664:return Ig;case 35665:return kg;case 35666:return Dg;case 35674:return Ug;case 35675:return Ng;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return Hg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return $g}}function Jg(s,t){s.uniform1fv(this.addr,t)}function Kg(s,t){let e=wr(t,this.size,2);s.uniform2fv(this.addr,e)}function Qg(s,t){let e=wr(t,this.size,3);s.uniform3fv(this.addr,e)}function ty(s,t){let e=wr(t,this.size,4);s.uniform4fv(this.addr,e)}function ey(s,t){let e=wr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function iy(s,t){let e=wr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ny(s,t){let e=wr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sy(s,t){s.uniform1iv(this.addr,t)}function ry(s,t){s.uniform2iv(this.addr,t)}function ay(s,t){s.uniform3iv(this.addr,t)}function oy(s,t){s.uniform4iv(this.addr,t)}function cy(s,t){s.uniform1uiv(this.addr,t)}function ly(s,t){s.uniform2uiv(this.addr,t)}function hy(s,t){s.uniform3uiv(this.addr,t)}function dy(s,t){s.uniform4uiv(this.addr,t)}function uy(s,t,e){let i=this.cache,n=t.length,r=Lo(e,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||pu,r[a])}function fy(s,t,e){let i=this.cache,n=t.length,r=Lo(e,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||yu,r[a])}function py(s,t,e){let i=this.cache,n=t.length,r=Lo(e,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||xu,r[a])}function my(s,t,e){let i=this.cache,n=t.length,r=Lo(e,n);ui(i,r)||(s.uniform1iv(this.addr,r),fi(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||gu,r[a])}function gy(s){switch(s){case 5126:return Jg;case 35664:return Kg;case 35665:return Qg;case 35666:return ty;case 35674:return ey;case 35675:return iy;case 35676:return ny;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return cy;case 36294:return ly;case 36295:return hy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}},nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Ed(s,t){s.seq.push(t),s.map[t.id]=t}function yy(s,t,e){let i=s.name,n=i.length;for(Uc.lastIndex=0;;){let r=Uc.exec(i),a=Uc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Ed(e,l===void 0?new il(o,s,t):new nl(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new sl(o),Ed(e,f)),e=f}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);yy(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Sd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var xy=37297,_y=0;function vy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function by(s){let t=Le.getPrimaries(Le.workingColorSpace),e=Le.getPrimaries(s),i;switch(t===e?i="":t===to&&e===Qa?i="LinearDisplayP3ToLinearSRGB":t===Qa&&e===to&&(i="LinearSRGBToLinearDisplayP3"),s){case Gn:case Po:return[i,"LinearTransferOETF"];case qe:case Bl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function Td(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+vy(s.getShaderSource(t),a)}else return n}function My(s,t){let e=by(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wy(s,t){let e;switch(t){case zf:e="Linear";break;case Gf:e="Reinhard";break;case Vf:e="OptimizedCineon";break;case Wf:e="ACESFilmic";break;case qf:e="AgX";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ey(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rr).join(`
`)}function Sy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rr).join(`
`)}function Ty(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ay(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rr(s){return s!==""}function Ad(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(s){return s.replace(Ry,Py)}var Cy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Py(s,t){let e=ue[t];if(e===void 0){let i=Cy.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(s){return s.replace(Ly,Iy)}function Iy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pd(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ky(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Dy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hr:case dr:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Uy(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ny(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function Oy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Fy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=ky(e),l=Dy(e),d=Uy(e),f=Ny(e),u=Oy(e),m=e.isWebGL2?"":Ey(e),x=Sy(e),_=Ty(r),g=n.createProgram(),p,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(rr).join(`
`),p.length>0&&(p+=`
`),v=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(rr).join(`
`),v.length>0&&(v+=`
`)):(p=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),v=[m,Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ue.tonemapping_pars_fragment:"",e.toneMapping!==as?wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=rl(a),a=Ad(a,e),a=Rd(a,e),o=rl(o),o=Ad(o,e),o=Rd(o,e),a=Cd(a),o=Cd(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+p+a,w=y+v+o,M=Sd(n,n.VERTEX_SHADER,b),C=Sd(n,n.FRAGMENT_SHADER,w);n.attachShader(g,M),n.attachShader(g,C),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function O(G){if(s.debug.checkShaderErrors){let Y=n.getProgramInfoLog(g).trim(),D=n.getShaderInfoLog(M).trim(),B=n.getShaderInfoLog(C).trim(),V=!0,J=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,C);else{let Q=Td(n,M,"vertex"),K=Td(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+Q+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(D===""||B==="")&&(J=!1);J&&(G.diagnostics={runnable:V,programLog:Y,vertexShader:{log:D,prefix:p},fragmentShader:{log:B,prefix:v}})}n.deleteShader(M),n.deleteShader(C),T=new lr(n,g),E=Ay(n,g)}let T;this.getUniforms=function(){return T===void 0&&O(this),T};let E;this.getAttributes=function(){return E===void 0&&O(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,xy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_y++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var By=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ol(t),e.set(t,i)),i}},ol=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function Hy(s,t,e,i,n,r,a){let o=new ao,c=new al,l=[],d=n.isWebGL2,f=n.logarithmicDepthBuffer,u=n.vertexTextures,m=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return T===0?"uv":`uv${T}`}function g(T,E,P,G,Y){let D=G.fog,B=Y.geometry,V=T.isMeshStandardMaterial?G.environment:null,J=(T.isMeshStandardMaterial?e:t).get(T.envMap||V),Q=J&&J.mapping===Co?J.image.height:null,K=x[T.type];T.precision!==null&&(m=n.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=ot!==void 0?ot.length:0,vt=0;B.morphAttributes.position!==void 0&&(vt=1),B.morphAttributes.normal!==void 0&&(vt=2),B.morphAttributes.color!==void 0&&(vt=3);let Z,st,bt,kt;if(K){let Ui=Mn[K];Z=Ui.vertexShader,st=Ui.fragmentShader}else Z=T.vertexShader,st=T.fragmentShader,c.update(T),bt=c.getVertexShaderID(T),kt=c.getFragmentShaderID(T);let St=s.getRenderTarget(),$t=Y.isInstancedMesh===!0,se=Y.isBatchedMesh===!0,Dt=!!T.map,ee=!!T.matcap,k=!!J,ft=!!T.aoMap,et=!!T.lightMap,ut=!!T.bumpMap,tt=!!T.normalMap,Ft=!!T.displacementMap,Mt=!!T.emissiveMap,A=!!T.metalnessMap,S=!!T.roughnessMap,z=T.anisotropy>0,lt=T.clearcoat>0,rt=T.iridescence>0,it=T.sheen>0,Lt=T.transmission>0,yt=z&&!!T.anisotropyMap,Tt=lt&&!!T.clearcoatMap,Gt=lt&&!!T.clearcoatNormalMap,ce=lt&&!!T.clearcoatRoughnessMap,at=rt&&!!T.iridescenceMap,Se=rt&&!!T.iridescenceThicknessMap,ve=it&&!!T.sheenColorMap,ie=it&&!!T.sheenRoughnessMap,Bt=!!T.specularMap,Pt=!!T.specularColorMap,de=!!T.specularIntensityMap,Pe=Lt&&!!T.transmissionMap,ti=Lt&&!!T.thicknessMap,ye=!!T.gradientMap,pt=!!T.alphaMap,U=T.alphaTest>0,xt=!!T.alphaHash,_t=!!T.extensions,Zt=!!B.attributes.uv1,Vt=!!B.attributes.uv2,Be=!!B.attributes.uv3,He=as;return T.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(He=s.toneMapping),{isWebGL2:d,shaderID:K,shaderType:T.type,shaderName:T.name,vertexShader:Z,fragmentShader:st,defines:T.defines,customVertexShaderID:bt,customFragmentShaderID:kt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:se,instancing:$t,instancingColor:$t&&Y.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:St===null?s.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Gn,map:Dt,matcap:ee,envMap:k,envMapMode:k&&J.mapping,envMapCubeUVHeight:Q,aoMap:ft,lightMap:et,bumpMap:ut,normalMap:tt,displacementMap:u&&Ft,emissiveMap:Mt,normalMapObjectSpace:tt&&T.normalMapType===sp,normalMapTangentSpace:tt&&T.normalMapType===ou,metalnessMap:A,roughnessMap:S,anisotropy:z,anisotropyMap:yt,clearcoat:lt,clearcoatMap:Tt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:ce,iridescence:rt,iridescenceMap:at,iridescenceThicknessMap:Se,sheen:it,sheenColorMap:ve,sheenRoughnessMap:ie,specularMap:Bt,specularColorMap:Pt,specularIntensityMap:de,transmission:Lt,transmissionMap:Pe,thicknessMap:ti,gradientMap:ye,opaque:T.transparent===!1&&T.blending===or,alphaMap:pt,alphaTest:U,alphaHash:xt,combine:T.combine,mapUv:Dt&&_(T.map.channel),aoMapUv:ft&&_(T.aoMap.channel),lightMapUv:et&&_(T.lightMap.channel),bumpMapUv:ut&&_(T.bumpMap.channel),normalMapUv:tt&&_(T.normalMap.channel),displacementMapUv:Ft&&_(T.displacementMap.channel),emissiveMapUv:Mt&&_(T.emissiveMap.channel),metalnessMapUv:A&&_(T.metalnessMap.channel),roughnessMapUv:S&&_(T.roughnessMap.channel),anisotropyMapUv:yt&&_(T.anisotropyMap.channel),clearcoatMapUv:Tt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(T.sheenRoughnessMap.channel),specularMapUv:Bt&&_(T.specularMap.channel),specularColorMapUv:Pt&&_(T.specularColorMap.channel),specularIntensityMapUv:de&&_(T.specularIntensityMap.channel),transmissionMapUv:Pe&&_(T.transmissionMap.channel),thicknessMapUv:ti&&_(T.thicknessMap.channel),alphaMapUv:pt&&_(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(tt||z),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Zt,vertexUv2s:Vt,vertexUv3s:Be,pointsUvs:Y.isPoints===!0&&!!B.attributes.uv&&(Dt||pt),fog:!!D,useFog:T.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Y.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:He,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Dt&&T.map.isVideoTexture===!0&&Le.getTransfer(T.map.colorSpace)===Ve,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Fe,flipSided:T.side===Li,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:_t&&T.extensions.derivatives===!0,extensionFragDepth:_t&&T.extensions.fragDepth===!0,extensionDrawBuffers:_t&&T.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&T.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&T.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()}}function p(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)E.push(P),E.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(v(E,T),y(E,T),E.push(s.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function v(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function y(T,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),T.push(o.mask)}function b(T){let E=x[T.type],P;if(E){let G=Mn[E];P=Cp.clone(G.uniforms)}else P=T.uniforms;return P}function w(T,E){let P;for(let G=0,Y=l.length;G<Y;G++){let D=l[G];if(D.cacheKey===E){P=D,++P.usedTimes;break}}return P===void 0&&(P=new Fy(s,E,T,r),l.push(P)),P}function M(T){if(--T.usedTimes===0){let E=l.indexOf(T);l[E]=l[l.length-1],l.pop(),T.destroy()}}function C(T){c.remove(T)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:O}}function zy(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function i(r,a,o){s.get(r)[a]=o}function n(){s=new WeakMap}return{get:t,remove:e,update:i,dispose:n}}function Gy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ld(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Id(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f,u,m,x,_,g){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},s[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function o(f,u,m,x,_,g){let p=a(f,u,m,x,_,g);m.transmission>0?i.push(p):m.transparent===!0?n.push(p):e.push(p)}function c(f,u,m,x,_,g){let p=a(f,u,m,x,_,g);m.transmission>0?i.unshift(p):m.transparent===!0?n.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Gy),i.length>1&&i.sort(u||Ld),n.length>1&&n.sort(u||Ld)}function d(){for(let f=t,u=s.length;f<u;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:d,sort:l}}function Vy(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Id,s.set(i,[a])):n>=r.length?(a=new Id,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ut};break;case"SpotLight":e={position:new I,direction:new I,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Xy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var qy=0;function Yy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jy(s,t){let e=new Wy,i=Xy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new I);let r=new I,a=new pe,o=new pe;function c(d,f){let u=0,m=0,x=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let _=0,g=0,p=0,v=0,y=0,b=0,w=0,M=0,C=0,O=0,T=0;d.sort(Yy);let E=f===!0?Math.PI:1;for(let G=0,Y=d.length;G<Y;G++){let D=d[G],B=D.color,V=D.intensity,J=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=B.r*V*E,m+=B.g*V*E,x+=B.b*V*E;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],V);T++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let ot=D.shadow,ct=i.get(D);ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.directionalShadow[_]=ct,n.directionalShadowMap[_]=Q,n.directionalShadowMatrix[_]=D.shadow.matrix,b++}n.directional[_]=K,_++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(B).multiplyScalar(V*E),K.distance=J,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[p]=K;let ot=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,ot.updateMatrices(D),D.castShadow&&O++),n.spotLightMatrix[p]=ot.matrix,D.castShadow){let ct=i.get(D);ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,n.spotShadow[p]=ct,n.spotShadowMap[p]=Q,M++}p++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(B).multiplyScalar(V),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=K,v++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity*E),K.distance=D.distance,K.decay=D.decay,D.castShadow){let ot=D.shadow,ct=i.get(D);ct.shadowBias=ot.bias,ct.shadowNormalBias=ot.normalBias,ct.shadowRadius=ot.radius,ct.shadowMapSize=ot.mapSize,ct.shadowCameraNear=ot.camera.near,ct.shadowCameraFar=ot.camera.far,n.pointShadow[g]=ct,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(V*E),K.groundColor.copy(D.groundColor).multiplyScalar(V*E),n.hemi[y]=K,y++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=x;let P=n.hash;(P.directionalLength!==_||P.pointLength!==g||P.spotLength!==p||P.rectAreaLength!==v||P.hemiLength!==y||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==M||P.numSpotMaps!==C||P.numLightProbes!==T)&&(n.directional.length=_,n.spot.length=p,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+C-O,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=T,P.directionalLength=_,P.pointLength=g,P.spotLength=p,P.rectAreaLength=v,P.hemiLength=y,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=M,P.numSpotMaps=C,P.numLightProbes=T,n.version=qy++)}function l(d,f){let u=0,m=0,x=0,_=0,g=0,p=f.matrixWorldInverse;for(let v=0,y=d.length;v<y;v++){let b=d[v];if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),u++}else if(b.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:c,setupView:l,state:n}}function kd(s,t){let e=new jy(s,t),i=[],n=[];function r(){i.length=0,n.length=0}function a(f){i.push(f)}function o(f){n.push(f)}function c(f){e.setup(i,f)}function l(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:n,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function $y(s,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new kd(s,t),e.set(r,[c])):a>=o.length?(c=new kd(s,t),o.push(c)):c=o[a],c}function n(){e=new WeakMap}return{get:i,dispose:n}}var cl=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`;function Ky(s,t,e){let i=new Zr,n=new ht,r=new ht,a=new vi,o=new cl({depthPacking:np}),c=new ll,l={},d=e.maxTextureSize,f={[cs]:Li,[Li]:cs,[Fe]:Fe},u=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Te;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jd;let p=this.type;this.render=function(M,C,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let T=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),G=s.state;G.setBlending(rs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Y=p!==On&&this.type===On,D=p===On&&this.type!==On;for(let B=0,V=M.length;B<V;B++){let J=M[B],Q=J.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);let K=Q.getFrameExtents();if(n.multiply(K),r.copy(Q.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/K.x),n.x=r.x*K.x,Q.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/K.y),n.y=r.y*K.y,Q.mapSize.y=r.y)),Q.map===null||Y===!0||D===!0){let ct=this.type!==On?{minFilter:Bi,magFilter:Bi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Vn(n.x,n.y,ct),Q.map.texture.name=J.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();let ot=Q.getViewportCount();for(let ct=0;ct<ot;ct++){let vt=Q.getViewport(ct);a.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),G.viewport(a),Q.updateMatrices(J,ct),i=Q.getFrustum(),b(C,O,Q.camera,J,this.type)}Q.isPointLightShadow!==!0&&this.type===On&&v(Q,O),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,E,P)};function v(M,C){let O=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Vn(n.x,n.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(C,null,O,u,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(C,null,O,m,_,null)}function y(M,C,O,T){let E=null,P=O.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=O.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=E.uuid,Y=C.uuid,D=l[G];D===void 0&&(D={},l[G]=D);let B=D[Y];B===void 0&&(B=E.clone(),D[Y]=B,C.addEventListener("dispose",w)),E=B}if(E.visible=C.visible,E.wireframe=C.wireframe,T===On?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:f[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,O.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=s.properties.get(E);G.light=O}return E}function b(M,C,O,T,E){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===On)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld);let Y=t.update(M),D=M.material;if(Array.isArray(D)){let B=Y.groups;for(let V=0,J=B.length;V<J;V++){let Q=B[V],K=D[Q.materialIndex];if(K&&K.visible){let ot=y(M,K,T,E);M.onBeforeShadow(s,M,C,O,Y,ot,Q),s.renderBufferDirect(O,null,Y,ot,M,Q),M.onAfterShadow(s,M,C,O,Y,ot,Q)}}}else if(D.visible){let B=y(M,D,T,E);M.onBeforeShadow(s,M,C,O,Y,B,null),s.renderBufferDirect(O,null,Y,B,M,null),M.onAfterShadow(s,M,C,O,Y,B,null)}}let G=M.children;for(let Y=0,D=G.length;Y<D;Y++)b(G[Y],C,O,T,E)}function w(M){M.target.removeEventListener("dispose",w);for(let O in l){let T=l[O],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function Qy(s,t,e){let i=e.isWebGL2;function n(){let U=!1,xt=new vi,_t=null,Zt=new vi(0,0,0,0);return{setMask:function(Vt){_t!==Vt&&!U&&(s.colorMask(Vt,Vt,Vt,Vt),_t=Vt)},setLocked:function(Vt){U=Vt},setClear:function(Vt,Be,He,yi,Ui){Ui===!0&&(Vt*=yi,Be*=yi,He*=yi),xt.set(Vt,Be,He,yi),Zt.equals(xt)===!1&&(s.clearColor(Vt,Be,He,yi),Zt.copy(xt))},reset:function(){U=!1,_t=null,Zt.set(-1,0,0,0)}}}function r(){let U=!1,xt=null,_t=null,Zt=null;return{setTest:function(Vt){Vt?se(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Vt){xt!==Vt&&!U&&(s.depthMask(Vt),xt=Vt)},setFunc:function(Vt){if(_t!==Vt){switch(Vt){case If:s.depthFunc(s.NEVER);break;case kf:s.depthFunc(s.ALWAYS);break;case Df:s.depthFunc(s.LESS);break;case $a:s.depthFunc(s.LEQUAL);break;case Uf:s.depthFunc(s.EQUAL);break;case Nf:s.depthFunc(s.GEQUAL);break;case Of:s.depthFunc(s.GREATER);break;case Ff:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Vt}},setLocked:function(Vt){U=Vt},setClear:function(Vt){Zt!==Vt&&(s.clearDepth(Vt),Zt=Vt)},reset:function(){U=!1,xt=null,_t=null,Zt=null}}}function a(){let U=!1,xt=null,_t=null,Zt=null,Vt=null,Be=null,He=null,yi=null,Ui=null;return{setTest:function(ze){U||(ze?se(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(ze){xt!==ze&&!U&&(s.stencilMask(ze),xt=ze)},setFunc:function(ze,Ni,bn){(_t!==ze||Zt!==Ni||Vt!==bn)&&(s.stencilFunc(ze,Ni,bn),_t=ze,Zt=Ni,Vt=bn)},setOp:function(ze,Ni,bn){(Be!==ze||He!==Ni||yi!==bn)&&(s.stencilOp(ze,Ni,bn),Be=ze,He=Ni,yi=bn)},setLocked:function(ze){U=ze},setClear:function(ze){Ui!==ze&&(s.clearStencil(ze),Ui=ze)},reset:function(){U=!1,xt=null,_t=null,Zt=null,Vt=null,Be=null,He=null,yi=null,Ui=null}}}let o=new n,c=new r,l=new a,d=new WeakMap,f=new WeakMap,u={},m={},x=new WeakMap,_=[],g=null,p=!1,v=null,y=null,b=null,w=null,M=null,C=null,O=null,T=new Ut(0,0,0),E=0,P=!1,G=null,Y=null,D=null,B=null,V=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,K=0,ot=s.getParameter(s.VERSION);ot.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ot)[1]),Q=K>=1):ot.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),Q=K>=2);let ct=null,vt={},Z=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),bt=new vi().fromArray(Z),kt=new vi().fromArray(st);function St(U,xt,_t,Zt){let Vt=new Uint8Array(4),Be=s.createTexture();s.bindTexture(U,Be),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<_t;He++)i&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(xt,0,s.RGBA,1,1,Zt,0,s.RGBA,s.UNSIGNED_BYTE,Vt):s.texImage2D(xt+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Vt);return Be}let $t={};$t[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),$t[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&($t[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$t[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),se(s.DEPTH_TEST),c.setFunc($a),Mt(!1),A(fh),se(s.CULL_FACE),tt(rs);function se(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Dt(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function ee(U,xt){return m[U]!==xt?(s.bindFramebuffer(U,xt),m[U]=xt,i&&(U===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=xt),U===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=xt)),!0):!1}function k(U,xt){let _t=_,Zt=!1;if(U)if(_t=x.get(xt),_t===void 0&&(_t=[],x.set(xt,_t)),U.isWebGLMultipleRenderTargets){let Vt=U.texture;if(_t.length!==Vt.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let Be=0,He=Vt.length;Be<He;Be++)_t[Be]=s.COLOR_ATTACHMENT0+Be;_t.length=Vt.length,Zt=!0}}else _t[0]!==s.COLOR_ATTACHMENT0&&(_t[0]=s.COLOR_ATTACHMENT0,Zt=!0);else _t[0]!==s.BACK&&(_t[0]=s.BACK,Zt=!0);Zt&&(e.isWebGL2?s.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function ft(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let et={[bs]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[xf]:s.FUNC_REVERSE_SUBTRACT};if(i)et[yh]=s.MIN,et[xh]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(et[yh]=U.MIN_EXT,et[xh]=U.MAX_EXT)}let ut={[_f]:s.ZERO,[vf]:s.ONE,[bf]:s.SRC_COLOR,[Gc]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[wf]:s.DST_ALPHA,[Mf]:s.ONE_MINUS_SRC_COLOR,[Vc]:s.ONE_MINUS_SRC_ALPHA,[Tf]:s.ONE_MINUS_DST_COLOR,[Ef]:s.ONE_MINUS_DST_ALPHA,[Rf]:s.CONSTANT_COLOR,[Cf]:s.ONE_MINUS_CONSTANT_COLOR,[Pf]:s.CONSTANT_ALPHA,[Lf]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(U,xt,_t,Zt,Vt,Be,He,yi,Ui,ze){if(U===rs){p===!0&&(Dt(s.BLEND),p=!1);return}if(p===!1&&(se(s.BLEND),p=!0),U!==gf){if(U!==v||ze!==P){if((y!==bs||M!==bs)&&(s.blendEquation(s.FUNC_ADD),y=bs,M=bs),ze)switch(U){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ph:s.blendFunc(s.ONE,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ph:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,C=null,O=null,T.set(0,0,0),E=0,v=U,P=ze}return}Vt=Vt||xt,Be=Be||_t,He=He||Zt,(xt!==y||Vt!==M)&&(s.blendEquationSeparate(et[xt],et[Vt]),y=xt,M=Vt),(_t!==b||Zt!==w||Be!==C||He!==O)&&(s.blendFuncSeparate(ut[_t],ut[Zt],ut[Be],ut[He]),b=_t,w=Zt,C=Be,O=He),(yi.equals(T)===!1||Ui!==E)&&(s.blendColor(yi.r,yi.g,yi.b,Ui),T.copy(yi),E=Ui),v=U,P=!1}function Ft(U,xt){U.side===Fe?Dt(s.CULL_FACE):se(s.CULL_FACE);let _t=U.side===Li;xt&&(_t=!_t),Mt(_t),U.blending===or&&U.transparent===!1?tt(rs):tt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);let Zt=U.stencilWrite;l.setTest(Zt),Zt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),z(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){G!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),G=U)}function A(U){U!==pf?(se(s.CULL_FACE),U!==Y&&(U===fh?s.cullFace(s.BACK):U===mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),Y=U}function S(U){U!==D&&(Q&&s.lineWidth(U),D=U)}function z(U,xt,_t){U?(se(s.POLYGON_OFFSET_FILL),(B!==xt||V!==_t)&&(s.polygonOffset(xt,_t),B=xt,V=_t)):Dt(s.POLYGON_OFFSET_FILL)}function lt(U){U?se(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function rt(U){U===void 0&&(U=s.TEXTURE0+J-1),ct!==U&&(s.activeTexture(U),ct=U)}function it(U,xt,_t){_t===void 0&&(ct===null?_t=s.TEXTURE0+J-1:_t=ct);let Zt=vt[_t];Zt===void 0&&(Zt={type:void 0,texture:void 0},vt[_t]=Zt),(Zt.type!==U||Zt.texture!==xt)&&(ct!==_t&&(s.activeTexture(_t),ct=_t),s.bindTexture(U,xt||$t[U]),Zt.type=U,Zt.texture=xt)}function Lt(){let U=vt[ct];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function yt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(U){bt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),bt.copy(U))}function Pe(U){kt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),kt.copy(U))}function ti(U,xt){let _t=f.get(xt);_t===void 0&&(_t=new WeakMap,f.set(xt,_t));let Zt=_t.get(U);Zt===void 0&&(Zt=s.getUniformBlockIndex(xt,U.name),_t.set(U,Zt))}function ye(U,xt){let Zt=f.get(xt).get(U);d.get(xt)!==Zt&&(s.uniformBlockBinding(xt,Zt,U.__bindingPointIndex),d.set(xt,Zt))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),i===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ct=null,vt={},m={},x=new WeakMap,_=[],g=null,p=!1,v=null,y=null,b=null,w=null,M=null,C=null,O=null,T=new Ut(0,0,0),E=0,P=!1,G=null,Y=null,D=null,B=null,V=null,bt.set(0,0,s.canvas.width,s.canvas.height),kt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:se,disable:Dt,bindFramebuffer:ee,drawBuffers:k,useProgram:ft,setBlending:tt,setMaterial:Ft,setFlipSided:Mt,setCullFace:A,setLineWidth:S,setPolygonOffset:z,setScissorTest:lt,activeTexture:rt,bindTexture:it,unbindTexture:Lt,compressedTexImage2D:yt,compressedTexImage3D:Tt,texImage2D:Bt,texImage3D:Pt,updateUBOMapping:ti,uniformBlockBinding:ye,texStorage2D:ve,texStorage3D:ie,texSubImage2D:Gt,texSubImage3D:ce,compressedTexSubImage2D:at,compressedTexSubImage3D:Se,scissor:de,viewport:Pe,reset:pt}}function tx(s,t,e,i,n,r,a){let o=n.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return m?new OffscreenCanvas(A,S):io("canvas")}function _(A,S,z,lt){let rt=1;if((A.width>lt||A.height>lt)&&(rt=lt/Math.max(A.width,A.height)),rt<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let it=S?Jc:Math.floor,Lt=it(rt*A.width),yt=it(rt*A.height);f===void 0&&(f=x(Lt,yt));let Tt=z?x(Lt,yt):f;return Tt.width=Lt,Tt.height=yt,Tt.getContext("2d").drawImage(A,0,0,Lt,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Lt+"x"+yt+")."),Tt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return Zh(A.width)&&Zh(A.height)}function p(A){return o?!1:A.wrapS!==hn||A.wrapT!==hn||A.minFilter!==Bi&&A.minFilter!==tn}function v(A,S){return A.generateMipmaps&&S&&A.minFilter!==Bi&&A.minFilter!==tn}function y(A){s.generateMipmap(A)}function b(A,S,z,lt,rt=!1){if(o===!1)return S;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=S;if(S===s.RED&&(z===s.FLOAT&&(it=s.R32F),z===s.HALF_FLOAT&&(it=s.R16F),z===s.UNSIGNED_BYTE&&(it=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(it=s.R8UI),z===s.UNSIGNED_SHORT&&(it=s.R16UI),z===s.UNSIGNED_INT&&(it=s.R32UI),z===s.BYTE&&(it=s.R8I),z===s.SHORT&&(it=s.R16I),z===s.INT&&(it=s.R32I)),S===s.RG&&(z===s.FLOAT&&(it=s.RG32F),z===s.HALF_FLOAT&&(it=s.RG16F),z===s.UNSIGNED_BYTE&&(it=s.RG8)),S===s.RGBA){let Lt=rt?Ka:Le.getTransfer(lt);z===s.FLOAT&&(it=s.RGBA32F),z===s.HALF_FLOAT&&(it=s.RGBA16F),z===s.UNSIGNED_BYTE&&(it=Lt===Ve?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function w(A,S,z){return v(A,z)===!0||A.isFramebufferTexture&&A.minFilter!==Bi&&A.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function M(A){return A===Bi||A===_h||A===rc?s.NEAREST:s.LINEAR}function C(A){let S=A.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&d.delete(S)}function O(A){let S=A.target;S.removeEventListener("dispose",O),P(S)}function T(A){let S=i.get(A);if(S.__webglInit===void 0)return;let z=A.source,lt=u.get(z);if(lt){let rt=lt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&E(A),Object.keys(lt).length===0&&u.delete(z)}i.remove(A)}function E(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let z=A.source,lt=u.get(z);delete lt[S.__cacheKey],a.memory.textures--}function P(A){let S=A.texture,z=i.get(A),lt=i.get(S);if(lt.__webglTexture!==void 0&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(z.__webglFramebuffer[rt]))for(let it=0;it<z.__webglFramebuffer[rt].length;it++)s.deleteFramebuffer(z.__webglFramebuffer[rt][it]);else s.deleteFramebuffer(z.__webglFramebuffer[rt]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[rt])}else{if(Array.isArray(z.__webglFramebuffer))for(let rt=0;rt<z.__webglFramebuffer.length;rt++)s.deleteFramebuffer(z.__webglFramebuffer[rt]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let rt=0;rt<z.__webglColorRenderbuffer.length;rt++)z.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[rt]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let rt=0,it=S.length;rt<it;rt++){let Lt=i.get(S[rt]);Lt.__webglTexture&&(s.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(S[rt])}i.remove(S),i.remove(A)}let G=0;function Y(){G=0}function D(){let A=G;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),G+=1,A}function B(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function V(A,S){let z=i.get(A);if(A.isVideoTexture&&Ft(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let lt=A.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(z,A,S);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function J(A,S){let z=i.get(A);if(A.version>0&&z.__version!==A.version){bt(z,A,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function Q(A,S){let z=i.get(A);if(A.version>0&&z.__version!==A.version){bt(z,A,S);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function K(A,S){let z=i.get(A);if(A.version>0&&z.__version!==A.version){kt(z,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let ot={[qc]:s.REPEAT,[hn]:s.CLAMP_TO_EDGE,[Yc]:s.MIRRORED_REPEAT},ct={[Bi]:s.NEAREST,[_h]:s.NEAREST_MIPMAP_NEAREST,[rc]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[Yf]:s.LINEAR_MIPMAP_NEAREST,[Yr]:s.LINEAR_MIPMAP_LINEAR},vt={[rp]:s.NEVER,[dp]:s.ALWAYS,[ap]:s.LESS,[cu]:s.LEQUAL,[op]:s.EQUAL,[hp]:s.GEQUAL,[cp]:s.GREATER,[lp]:s.NOTEQUAL};function Z(A,S,z){if(z?(s.texParameteri(A,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ot[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ct[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ct[S.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==hn||S.wrapT!==hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,M(S.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==Bi&&S.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Bi||S.minFilter!==rc&&S.minFilter!==Yr||S.type===ss&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===jr&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(s.texParameterf(A,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function st(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C));let lt=S.source,rt=u.get(lt);rt===void 0&&(rt={},u.set(lt,rt));let it=B(S);if(it!==A.__cacheKey){rt[it]===void 0&&(rt[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),rt[it].usedTimes++;let Lt=rt[A.__cacheKey];Lt!==void 0&&(rt[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(S)),A.__cacheKey=it,A.__webglTexture=rt[it].texture}return z}function bt(A,S,z){let lt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=s.TEXTURE_3D);let rt=st(A,S),it=S.source;e.bindTexture(lt,A.__webglTexture,s.TEXTURE0+z);let Lt=i.get(it);if(it.version!==Lt.__version||rt===!0){e.activeTexture(s.TEXTURE0+z);let yt=Le.getPrimaries(Le.workingColorSpace),Tt=S.colorSpace===en?null:Le.getPrimaries(S.colorSpace),Gt=S.colorSpace===en||yt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let ce=p(S)&&g(S.image)===!1,at=_(S.image,ce,!1,n.maxTextureSize);at=Mt(S,at);let Se=g(at)||o,ve=r.convert(S.format,S.colorSpace),ie=r.convert(S.type),Bt=b(S.internalFormat,ve,ie,S.colorSpace,S.isVideoTexture);Z(lt,S,Se);let Pt,de=S.mipmaps,Pe=o&&S.isVideoTexture!==!0&&Bt!==ru,ti=Lt.__version===void 0||rt===!0,ye=w(S,at,Se);if(S.isDepthTexture)Bt=s.DEPTH_COMPONENT,o?S.type===ss?Bt=s.DEPTH_COMPONENT32F:S.type===ns?Bt=s.DEPTH_COMPONENT24:S.type===Es?Bt=s.DEPTH24_STENCIL8:Bt=s.DEPTH_COMPONENT16:S.type===ss&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ss&&Bt===s.DEPTH_COMPONENT&&S.type!==Fl&&S.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=ns,ie=r.convert(S.type)),S.format===ur&&Bt===s.DEPTH_COMPONENT&&(Bt=s.DEPTH_STENCIL,S.type!==Es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Es,ie=r.convert(S.type))),ti&&(Pe?e.texStorage2D(s.TEXTURE_2D,1,Bt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Bt,at.width,at.height,0,ve,ie,null));else if(S.isDataTexture)if(de.length>0&&Se){Pe&&ti&&e.texStorage2D(s.TEXTURE_2D,ye,Bt,de[0].width,de[0].height);for(let pt=0,U=de.length;pt<U;pt++)Pt=de[pt],Pe?e.texSubImage2D(s.TEXTURE_2D,pt,0,0,Pt.width,Pt.height,ve,ie,Pt.data):e.texImage2D(s.TEXTURE_2D,pt,Bt,Pt.width,Pt.height,0,ve,ie,Pt.data);S.generateMipmaps=!1}else Pe?(ti&&e.texStorage2D(s.TEXTURE_2D,ye,Bt,at.width,at.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,at.width,at.height,ve,ie,at.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,at.width,at.height,0,ve,ie,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pe&&ti&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Bt,de[0].width,de[0].height,at.depth);for(let pt=0,U=de.length;pt<U;pt++)Pt=de[pt],S.format!==dn?ve!==null?Pe?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,Pt.width,Pt.height,at.depth,ve,Pt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,Bt,Pt.width,Pt.height,at.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,Pt.width,Pt.height,at.depth,ve,ie,Pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,Bt,Pt.width,Pt.height,at.depth,0,ve,ie,Pt.data)}else{Pe&&ti&&e.texStorage2D(s.TEXTURE_2D,ye,Bt,de[0].width,de[0].height);for(let pt=0,U=de.length;pt<U;pt++)Pt=de[pt],S.format!==dn?ve!==null?Pe?e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,Pt.width,Pt.height,ve,Pt.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,Bt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?e.texSubImage2D(s.TEXTURE_2D,pt,0,0,Pt.width,Pt.height,ve,ie,Pt.data):e.texImage2D(s.TEXTURE_2D,pt,Bt,Pt.width,Pt.height,0,ve,ie,Pt.data)}else if(S.isDataArrayTexture)Pe?(ti&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Bt,at.width,at.height,at.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,ve,ie,at.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,at.width,at.height,at.depth,0,ve,ie,at.data);else if(S.isData3DTexture)Pe?(ti&&e.texStorage3D(s.TEXTURE_3D,ye,Bt,at.width,at.height,at.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,ve,ie,at.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,at.width,at.height,at.depth,0,ve,ie,at.data);else if(S.isFramebufferTexture){if(ti)if(Pe)e.texStorage2D(s.TEXTURE_2D,ye,Bt,at.width,at.height);else{let pt=at.width,U=at.height;for(let xt=0;xt<ye;xt++)e.texImage2D(s.TEXTURE_2D,xt,Bt,pt,U,0,ve,ie,null),pt>>=1,U>>=1}}else if(de.length>0&&Se){Pe&&ti&&e.texStorage2D(s.TEXTURE_2D,ye,Bt,de[0].width,de[0].height);for(let pt=0,U=de.length;pt<U;pt++)Pt=de[pt],Pe?e.texSubImage2D(s.TEXTURE_2D,pt,0,0,ve,ie,Pt):e.texImage2D(s.TEXTURE_2D,pt,Bt,ve,ie,Pt);S.generateMipmaps=!1}else Pe?(ti&&e.texStorage2D(s.TEXTURE_2D,ye,Bt,at.width,at.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,ie,at)):e.texImage2D(s.TEXTURE_2D,0,Bt,ve,ie,at);v(S,Se)&&y(lt),Lt.__version=it.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function kt(A,S,z){if(S.image.length!==6)return;let lt=st(A,S),rt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);let it=i.get(rt);if(rt.version!==it.__version||lt===!0){e.activeTexture(s.TEXTURE0+z);let Lt=Le.getPrimaries(Le.workingColorSpace),yt=S.colorSpace===en?null:Le.getPrimaries(S.colorSpace),Tt=S.colorSpace===en||Lt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Gt=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,at=[];for(let pt=0;pt<6;pt++)!Gt&&!ce?at[pt]=_(S.image[pt],!1,!0,n.maxCubemapSize):at[pt]=ce?S.image[pt].image:S.image[pt],at[pt]=Mt(S,at[pt]);let Se=at[0],ve=g(Se)||o,ie=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Pt=b(S.internalFormat,ie,Bt,S.colorSpace),de=o&&S.isVideoTexture!==!0,Pe=it.__version===void 0||lt===!0,ti=w(S,Se,ve);Z(s.TEXTURE_CUBE_MAP,S,ve);let ye;if(Gt){de&&Pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ti,Pt,Se.width,Se.height);for(let pt=0;pt<6;pt++){ye=at[pt].mipmaps;for(let U=0;U<ye.length;U++){let xt=ye[U];S.format!==dn?ie!==null?de?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,0,0,xt.width,xt.height,ie,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,0,0,xt.width,xt.height,ie,Bt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U,Pt,xt.width,xt.height,0,ie,Bt,xt.data)}}}else{ye=S.mipmaps,de&&Pe&&(ye.length>0&&ti++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ti,Pt,at[0].width,at[0].height));for(let pt=0;pt<6;pt++)if(ce){de?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,at[pt].width,at[pt].height,ie,Bt,at[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Pt,at[pt].width,at[pt].height,0,ie,Bt,at[pt].data);for(let U=0;U<ye.length;U++){let _t=ye[U].image[pt].image;de?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,0,0,_t.width,_t.height,ie,Bt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,Pt,_t.width,_t.height,0,ie,Bt,_t.data)}}else{de?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ie,Bt,at[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Pt,ie,Bt,at[pt]);for(let U=0;U<ye.length;U++){let xt=ye[U];de?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,0,0,ie,Bt,xt.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,U+1,Pt,ie,Bt,xt.image[pt])}}}v(S,ve)&&y(s.TEXTURE_CUBE_MAP),it.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function St(A,S,z,lt,rt,it){let Lt=r.convert(z.format,z.colorSpace),yt=r.convert(z.type),Tt=b(z.internalFormat,Lt,yt,z.colorSpace);if(!i.get(S).__hasExternalTextures){let ce=Math.max(1,S.width>>it),at=Math.max(1,S.height>>it);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,Tt,ce,at,S.depth,0,Lt,yt,null):e.texImage2D(rt,it,Tt,ce,at,0,Lt,yt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),tt(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,rt,i.get(z).__webglTexture,0,ut(S)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,lt,rt,i.get(z).__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(A,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let lt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(z||tt(S)){let rt=S.depthTexture;rt&&rt.isDepthTexture&&(rt.type===ss?lt=s.DEPTH_COMPONENT32F:rt.type===ns&&(lt=s.DEPTH_COMPONENT24));let it=ut(S);tt(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,lt,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,it,lt,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,lt,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let lt=ut(S);z&&tt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,s.DEPTH24_STENCIL8,S.width,S.height):tt(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{let lt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let rt=0;rt<lt.length;rt++){let it=lt[rt],Lt=r.convert(it.format,it.colorSpace),yt=r.convert(it.type),Tt=b(it.internalFormat,Lt,yt,it.colorSpace),Gt=ut(S);z&&tt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Tt,S.width,S.height):tt(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt,Tt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let lt=i.get(S.depthTexture).__webglTexture,rt=ut(S);if(S.depthTexture.format===Ss)tt(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(S.depthTexture.format===ur)tt(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Dt(A){let S=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");se(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]=s.createRenderbuffer(),$t(S.__webglDepthbuffer[lt],A,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),$t(S.__webglDepthbuffer,A,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(A,S,z){let lt=i.get(A);S!==void 0&&St(lt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Dt(A)}function k(A){let S=A.texture,z=i.get(A),lt=i.get(S);A.addEventListener("dispose",O),A.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture()),lt.__version=S.version,a.memory.textures++);let rt=A.isWebGLCubeRenderTarget===!0,it=A.isWebGLMultipleRenderTargets===!0,Lt=g(A)||o;if(rt){z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(o&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[yt]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)z.__webglFramebuffer[yt][Tt]=s.createFramebuffer()}else z.__webglFramebuffer[yt]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)z.__webglFramebuffer[yt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(it)if(n.drawBuffers){let yt=A.texture;for(let Tt=0,Gt=yt.length;Tt<Gt;Tt++){let ce=i.get(yt[Tt]);ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&tt(A)===!1){let yt=it?S:[S];z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Tt=0;Tt<yt.length;Tt++){let Gt=yt[Tt];z.__webglColorRenderbuffer[Tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Tt]);let ce=r.convert(Gt.format,Gt.colorSpace),at=r.convert(Gt.type),Se=b(Gt.internalFormat,ce,at,Gt.colorSpace,A.isXRRenderTarget===!0),ve=ut(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,Se,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,z.__webglColorRenderbuffer[Tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,lt.__webglTexture),Z(s.TEXTURE_CUBE_MAP,S,Lt);for(let yt=0;yt<6;yt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)St(z.__webglFramebuffer[yt][Tt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Tt);else St(z.__webglFramebuffer[yt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);v(S,Lt)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let yt=A.texture;for(let Tt=0,Gt=yt.length;Tt<Gt;Tt++){let ce=yt[Tt],at=i.get(ce);e.bindTexture(s.TEXTURE_2D,at.__webglTexture),Z(s.TEXTURE_2D,ce,Lt),St(z.__webglFramebuffer,A,ce,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,0),v(ce,Lt)&&y(s.TEXTURE_2D)}e.unbindTexture()}else{let yt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?yt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(yt,lt.__webglTexture),Z(yt,S,Lt),o&&S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)St(z.__webglFramebuffer[Tt],A,S,s.COLOR_ATTACHMENT0,yt,Tt);else St(z.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,yt,0);v(S,Lt)&&y(yt),e.unbindTexture()}A.depthBuffer&&Dt(A)}function ft(A){let S=g(A)||o,z=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let lt=0,rt=z.length;lt<rt;lt++){let it=z[lt];if(v(it,S)){let Lt=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,yt=i.get(it).__webglTexture;e.bindTexture(Lt,yt),y(Lt),e.unbindTexture()}}}function et(A){if(o&&A.samples>0&&tt(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],z=A.width,lt=A.height,rt=s.COLOR_BUFFER_BIT,it=[],Lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(A),Tt=A.isWebGLMultipleRenderTargets===!0;if(Tt)for(let Gt=0;Gt<S.length;Gt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<S.length;Gt++){it.push(s.COLOR_ATTACHMENT0+Gt),A.depthBuffer&&it.push(Lt);let ce=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(ce===!1&&(A.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),Tt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[Gt]),ce===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Lt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Lt])),Tt){let at=i.get(S[Gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,z,lt,0,0,z,lt,rt,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Tt)for(let Gt=0;Gt<S.length;Gt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[Gt]);let ce=i.get(S[Gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.TEXTURE_2D,ce,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function ut(A){return Math.min(n.maxSamples,A.samples)}function tt(A){let S=i.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(A){let S=a.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function Mt(A,S){let z=A.colorSpace,lt=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===$c||z!==Gn&&z!==en&&(Le.getTransfer(z)===Ve?o===!1?t.has("EXT_sRGB")===!0&&lt===dn?(A.format=$c,A.minFilter=tn,A.generateMipmaps=!1):S=no.sRGBToLinear(S):(lt!==dn||rt!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}this.allocateTextureUnit=D,this.resetTextureUnits=Y,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=ee,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=tt}function ex(s,t,e){let i=e.isWebGL2;function n(r,a=en){let o,c=Le.getTransfer(a);if(r===os)return s.UNSIGNED_BYTE;if(r===tu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===eu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===jf)return s.BYTE;if(r===$f)return s.SHORT;if(r===Fl)return s.UNSIGNED_SHORT;if(r===Qd)return s.INT;if(r===ns)return s.UNSIGNED_INT;if(r===ss)return s.FLOAT;if(r===jr)return i?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Zf)return s.ALPHA;if(r===dn)return s.RGBA;if(r===Jf)return s.LUMINANCE;if(r===Kf)return s.LUMINANCE_ALPHA;if(r===Ss)return s.DEPTH_COMPONENT;if(r===ur)return s.DEPTH_STENCIL;if(r===$c)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Qf)return s.RED;if(r===iu)return s.RED_INTEGER;if(r===tp)return s.RG;if(r===nu)return s.RG_INTEGER;if(r===su)return s.RGBA_INTEGER;if(r===ac||r===oc||r===cc||r===lc)if(c===Ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ac)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===oc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ac)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===oc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vh||r===bh||r===Mh||r===wh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===vh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ru)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Eh||r===Sh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Eh)return c===Ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Sh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Th||r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih||r===kh||r===Dh||r===Uh||r===Nh||r===Oh||r===Fh||r===Bh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Th)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ah)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ch)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ph)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ih)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return c===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hc||r===Hh||r===zh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===hc)return c===Ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ep||r===Gh||r===Vh||r===Wh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===hc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Es?i?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:n}}var hl=class extends Hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dl=class extends ls{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,u=null,m=null,x=null,_=e.getContextAttributes(),g=null,p=null,v=[],y=[],b=new ht,w=null,M=new Hi;M.layers.enable(1),M.viewport=new vi;let C=new Hi;C.layers.enable(2),C.viewport=new vi;let O=[M,C],T=new hl;T.layers.enable(1),T.layers.enable(2);let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=v[Z];return st===void 0&&(st=new Vr,v[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=v[Z];return st===void 0&&(st=new Vr,v[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=v[Z];return st===void 0&&(st=new Vr,v[Z]=st),st.getHandSpace()};function G(Z){let st=y.indexOf(Z.inputSource);if(st===-1)return;let bt=v[st];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",D);for(let Z=0;Z<v.length;Z++){let st=y[Z];st!==null&&(y[Z]=null,v[Z].disconnect(st))}E=null,P=null,t.setRenderTarget(g),m=null,u=null,f=null,n=null,p=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(g=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),n.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:n.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new Vn(m.framebufferWidth,m.framebufferHeight,{format:dn,type:os,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let st=null,bt=null,kt=null;_.depth&&(kt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?ur:Ss,bt=_.stencil?Es:ns);let St={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=new XRWebGLBinding(n,e),u=f.createProjectionLayer(St),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new Vn(u.textureWidth,u.textureHeight,{format:dn,type:os,depthTexture:new po(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let $t=t.properties.get(p);$t.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),vt.setContext(n),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function D(Z){for(let st=0;st<Z.removed.length;st++){let bt=Z.removed[st],kt=y.indexOf(bt);kt>=0&&(y[kt]=null,v[kt].disconnect(bt))}for(let st=0;st<Z.added.length;st++){let bt=Z.added[st],kt=y.indexOf(bt);if(kt===-1){for(let $t=0;$t<v.length;$t++)if($t>=y.length){y.push(bt),kt=$t;break}else if(y[$t]===null){y[$t]=bt,kt=$t;break}if(kt===-1)break}let St=v[kt];St&&St.connect(bt)}}let B=new I,V=new I;function J(Z,st,bt){B.setFromMatrixPosition(st.matrixWorld),V.setFromMatrixPosition(bt.matrixWorld);let kt=B.distanceTo(V),St=st.projectionMatrix.elements,$t=bt.projectionMatrix.elements,se=St[14]/(St[10]-1),Dt=St[14]/(St[10]+1),ee=(St[9]+1)/St[5],k=(St[9]-1)/St[5],ft=(St[8]-1)/St[0],et=($t[8]+1)/$t[0],ut=se*ft,tt=se*et,Ft=kt/(-ft+et),Mt=Ft*-ft;st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Mt),Z.translateZ(Ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let A=se+Ft,S=Dt+Ft,z=ut-Mt,lt=tt+(kt-Mt),rt=ee*Dt/S*A,it=k*Dt/S*A;Z.projectionMatrix.makePerspective(z,lt,rt,it,A,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function Q(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;T.near=C.near=M.near=Z.near,T.far=C.far=M.far=Z.far,(E!==T.near||P!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,P=T.far);let st=Z.parent,bt=T.cameras;Q(T,st);for(let kt=0;kt<bt.length;kt++)Q(bt[kt],st);bt.length===2?J(T,M,C):T.projectionMatrix.copy(M.projectionMatrix),K(Z,T,st)};function K(Z,st,bt){bt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)};let ot=null;function ct(Z,st){if(d=st.getViewerPose(l||a),x=st,d!==null){let bt=d.views;m!==null&&(t.setRenderTargetFramebuffer(p,m.framebuffer),t.setRenderTarget(p));let kt=!1;bt.length!==T.cameras.length&&(T.cameras.length=0,kt=!0);for(let St=0;St<bt.length;St++){let $t=bt[St],se=null;if(m!==null)se=m.getViewport($t);else{let ee=f.getViewSubImage(u,$t);se=ee.viewport,St===0&&(t.setRenderTargetTextures(p,ee.colorTexture,u.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(p))}let Dt=O[St];Dt===void 0&&(Dt=new Hi,Dt.layers.enable(St),Dt.viewport=new vi,O[St]=Dt),Dt.matrix.fromArray($t.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray($t.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(se.x,se.y,se.width,se.height),St===0&&(T.matrix.copy(Dt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),kt===!0&&T.cameras.push(Dt)}}for(let bt=0;bt<v.length;bt++){let kt=y[bt],St=v[bt];kt!==null&&St!==void 0&&St.update(kt,st,l||a)}ot&&ot(Z,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),x=null}let vt=new fu;vt.setAnimationLoop(ct),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}};function nx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,uu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,v,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Li&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Li&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let y=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*y,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Li&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function sx(s,t,e,i){let n={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function l(v,y){let b=n[v.id];b===void 0&&(x(v),b=d(v),n[v.id]=b,v.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function d(v){let y=f();v.__bindingPointIndex=y;let b=s.createBuffer(),w=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=n[v.id],b=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,C=b.length;M<C;M++){let O=Array.isArray(b[M])?b[M]:[b[M]];for(let T=0,E=O.length;T<E;T++){let P=O[T];if(m(P,M,T,w)===!0){let G=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value],D=0;for(let B=0;B<Y.length;B++){let V=Y[B],J=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,G+D,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,y,b,w){let M=v.value,C=y+"_"+b;if(w[C]===void 0)return typeof M=="number"||typeof M=="boolean"?w[C]=M:w[C]=M.clone(),!0;{let O=w[C];if(typeof M=="number"||typeof M=="boolean"){if(O!==M)return w[C]=M,!0}else if(O.equals(M)===!1)return O.copy(M),!0}return!1}function x(v){let y=v.uniforms,b=0,w=16;for(let C=0,O=y.length;C<O;C++){let T=Array.isArray(y[C])?y[C]:[y[C]];for(let E=0,P=T.length;E<P;E++){let G=T[E],Y=Array.isArray(G.value)?G.value:[G.value];for(let D=0,B=Y.length;D<B;D++){let V=Y[D],J=_(V),Q=b%w;Q!==0&&w-Q<J.boundary&&(b+=w-Q),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=J.storage}}}let M=b%w;return M>0&&(b+=w-M),v.__size=b,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function p(){for(let v in n)s.deleteBuffer(n[v]);a=[],n={},r={}}return{bind:c,update:l,dispose:p}}var Jr=class{constructor(t={}){let{canvas:e=fp(),context:i=null,depth:n=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let m=new Uint32Array(4),x=new Int32Array(4),_=null,g=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=as,this.toneMappingExposure=1;let y=this,b=!1,w=0,M=0,C=null,O=-1,T=null,E=new vi,P=new vi,G=null,Y=new Ut(0),D=0,B=e.width,V=e.height,J=1,Q=null,K=null,ot=new vi(0,0,B,V),ct=new vi(0,0,B,V),vt=!1,Z=new Zr,st=!1,bt=!1,kt=null,St=new pe,$t=new ht,se=new I,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return C===null?J:1}let k=i;function ft(R,H){for(let X=0;X<R.length;X++){let j=R[X],W=e.getContext(j,H);if(W!==null)return W}return null}try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ul}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let H=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&H.shift(),k=ft(H,R),k===null)throw ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,ut,tt,Ft,Mt,A,S,z,lt,rt,it,Lt,yt,Tt,Gt,ce,at,Se,ve,ie,Bt,Pt,de,Pe;function ti(){et=new wg(k),ut=new yg(k,et,t),et.init(ut),Pt=new ex(k,et,ut),tt=new Qy(k,et,ut),Ft=new Tg(k),Mt=new zy,A=new tx(k,et,tt,Mt,ut,Pt,Ft),S=new _g(y),z=new Mg(y),lt=new Dp(k,ut),de=new mg(k,et,lt,ut),rt=new Eg(k,lt,Ft,de),it=new Pg(k,rt,lt,Ft),ve=new Cg(k,ut,A),ce=new xg(Mt),Lt=new Hy(y,S,z,et,ut,de,ce),yt=new nx(y,Mt),Tt=new Vy,Gt=new $y(et,ut),Se=new pg(y,S,z,tt,it,u,c),at=new Ky(y,it,ut),Pe=new sx(k,Ft,ut,tt),ie=new gg(k,et,Ft,ut),Bt=new Sg(k,et,Ft,ut),Ft.programs=Lt.programs,y.capabilities=ut,y.extensions=et,y.properties=Mt,y.renderLists=Tt,y.shadowMap=at,y.state=tt,y.info=Ft}ti();let ye=new dl(y,k);this.xr=ye,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(B,V,!1))},this.getSize=function(R){return R.set(B,V)},this.setSize=function(R,H,X=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,V=H,e.width=Math.floor(R*J),e.height=Math.floor(H*J),X===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(B*J,V*J).floor()},this.setDrawingBufferSize=function(R,H,X){B=R,V=H,J=X,e.width=Math.floor(R*X),e.height=Math.floor(H*X),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ot)},this.setViewport=function(R,H,X,j){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,H,X,j),tt.viewport(E.copy(ot).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,H,X,j){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,H,X,j),tt.scissor(P.copy(ct).multiplyScalar(J).floor())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){tt.setScissorTest(vt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(R=!0,H=!0,X=!0){let j=0;if(R){let W=!1;if(C!==null){let wt=C.texture.format;W=wt===su||wt===nu||wt===iu}if(W){let wt=C.texture.type,Nt=wt===os||wt===ns||wt===Fl||wt===Es||wt===tu||wt===eu,Xt=Se.getClearColor(),Jt=Se.getClearAlpha(),fe=Xt.r,re=Xt.g,le=Xt.b;Nt?(m[0]=fe,m[1]=re,m[2]=le,m[3]=Jt,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=fe,x[1]=re,x[2]=le,x[3]=Jt,k.clearBufferiv(k.COLOR,0,x))}else j|=k.COLOR_BUFFER_BIT}H&&(j|=k.DEPTH_BUFFER_BIT),X&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Tt.dispose(),Gt.dispose(),Mt.dispose(),S.dispose(),z.dispose(),it.dispose(),de.dispose(),Pe.dispose(),Lt.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ui),ye.removeEventListener("sessionend",ze),kt&&(kt.dispose(),kt=null),Ni.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Ft.autoReset,H=at.enabled,X=at.autoUpdate,j=at.needsUpdate,W=at.type;ti(),Ft.autoReset=R,at.enabled=H,at.autoUpdate=X,at.needsUpdate=j,at.type=W}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _t(R){let H=R.target;H.removeEventListener("dispose",_t),Zt(H)}function Zt(R){Vt(R),Mt.remove(R)}function Vt(R){let H=Mt.get(R).programs;H!==void 0&&(H.forEach(function(X){Lt.releaseProgram(X)}),R.isShaderMaterial&&Lt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,X,j,W,wt){H===null&&(H=Dt);let Nt=W.isMesh&&W.matrixWorld.determinant()<0,Xt=hf(R,H,X,j,W);tt.setMaterial(j,Nt);let Jt=X.index,fe=1;if(j.wireframe===!0){if(Jt=rt.getWireframeAttribute(X),Jt===void 0)return;fe=2}let re=X.drawRange,le=X.attributes.position,si=re.start*fe,Xi=(re.start+re.count)*fe;wt!==null&&(si=Math.max(si,wt.start*fe),Xi=Math.min(Xi,(wt.start+wt.count)*fe)),Jt!==null?(si=Math.max(si,0),Xi=Math.min(Xi,Jt.count)):le!=null&&(si=Math.max(si,0),Xi=Math.min(Xi,le.count));let xi=Xi-si;if(xi<0||xi===1/0)return;de.setup(W,j,Xt,X,Jt);let Ln,Je=ie;if(Jt!==null&&(Ln=lt.get(Jt),Je=Bt,Je.setIndex(Ln)),W.isMesh)j.wireframe===!0?(tt.setLineWidth(j.wireframeLinewidth*ee()),Je.setMode(k.LINES)):Je.setMode(k.TRIANGLES);else if(W.isLine){let xe=j.linewidth;xe===void 0&&(xe=1),tt.setLineWidth(xe*ee()),W.isLineSegments?Je.setMode(k.LINES):W.isLineLoop?Je.setMode(k.LINE_LOOP):Je.setMode(k.LINE_STRIP)}else W.isPoints?Je.setMode(k.POINTS):W.isSprite&&Je.setMode(k.TRIANGLES);if(W.isBatchedMesh)Je.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Je.renderInstances(si,xi,W.count);else if(X.isInstancedBufferGeometry){let xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ec=Math.min(X.instanceCount,xe);Je.renderInstances(si,xi,ec)}else Je.render(si,xi)};function Be(R,H,X){R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Li,R.needsUpdate=!0,ma(R,H,X),R.side=cs,R.needsUpdate=!0,ma(R,H,X),R.side=Fe):ma(R,H,X)}this.compile=function(R,H,X=null){X===null&&(X=R),g=Gt.get(X),g.init(),v.push(g),X.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==X&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights(y._useLegacyLights);let j=new Set;return R.traverse(function(W){let wt=W.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let Xt=wt[Nt];Be(Xt,X,W),j.add(Xt)}else Be(wt,X,W),j.add(wt)}),v.pop(),g=null,j},this.compileAsync=function(R,H,X=null){let j=this.compile(R,H,X);return new Promise(W=>{function wt(){if(j.forEach(function(Nt){Mt.get(Nt).currentProgram.isReady()&&j.delete(Nt)}),j.size===0){W(R);return}setTimeout(wt,10)}et.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let He=null;function yi(R){He&&He(R)}function Ui(){Ni.stop()}function ze(){Ni.start()}let Ni=new fu;Ni.setAnimationLoop(yi),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){He=R,ye.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},ye.addEventListener("sessionstart",Ui),ye.addEventListener("sessionend",ze),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,C),g=Gt.get(R,v.length),g.init(),v.push(g),St.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(St),bt=this.localClippingEnabled,st=ce.init(this.clippingPlanes,bt),_=Tt.get(R,p.length),_.init(),p.push(_),bn(R,H,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Q,K),this.info.render.frame++,st===!0&&ce.beginShadows();let X=g.state.shadowsArray;if(at.render(X,R,H),st===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),Se.render(_,R),g.setupLights(y._useLegacyLights),H.isArrayCamera){let j=H.cameras;for(let W=0,wt=j.length;W<wt;W++){let Nt=j[W];oh(_,R,Nt,Nt.viewport)}}else oh(_,R,H);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,H),de.resetDefaultState(),O=-1,T=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function bn(R,H,X,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){j&&se.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Nt=it.update(R),Xt=R.material;Xt.visible&&_.push(R,Nt,Xt,X,se.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let Nt=it.update(R),Xt=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),se.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),se.copy(Nt.boundingSphere.center)),se.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Xt)){let Jt=Nt.groups;for(let fe=0,re=Jt.length;fe<re;fe++){let le=Jt[fe],si=Xt[le.materialIndex];si&&si.visible&&_.push(R,Nt,si,X,se.z,le)}}else Xt.visible&&_.push(R,Nt,Xt,X,se.z,null)}}let wt=R.children;for(let Nt=0,Xt=wt.length;Nt<Xt;Nt++)bn(wt[Nt],H,X,j)}function oh(R,H,X,j){let W=R.opaque,wt=R.transmissive,Nt=R.transparent;g.setupLightsView(X),st===!0&&ce.setGlobalState(y.clippingPlanes,X),wt.length>0&&lf(W,wt,H,X),j&&tt.viewport(E.copy(j)),W.length>0&&pa(W,H,X),wt.length>0&&pa(wt,H,X),Nt.length>0&&pa(Nt,H,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function lf(R,H,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let wt=ut.isWebGL2;kt===null&&(kt=new Vn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")?jr:os,minFilter:Yr,samples:wt?4:0})),y.getDrawingBufferSize($t),wt?kt.setSize($t.x,$t.y):kt.setSize(Jc($t.x),Jc($t.y));let Nt=y.getRenderTarget();y.setRenderTarget(kt),y.getClearColor(Y),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let Xt=y.toneMapping;y.toneMapping=as,pa(R,X,j),A.updateMultisampleRenderTarget(kt),A.updateRenderTargetMipmap(kt);let Jt=!1;for(let fe=0,re=H.length;fe<re;fe++){let le=H[fe],si=le.object,Xi=le.geometry,xi=le.material,Ln=le.group;if(xi.side===Fe&&si.layers.test(j.layers)){let Je=xi.side;xi.side=Li,xi.needsUpdate=!0,ch(si,X,j,Xi,xi,Ln),xi.side=Je,xi.needsUpdate=!0,Jt=!0}}Jt===!0&&(A.updateMultisampleRenderTarget(kt),A.updateRenderTargetMipmap(kt)),y.setRenderTarget(Nt),y.setClearColor(Y,D),y.toneMapping=Xt}function pa(R,H,X){let j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,wt=R.length;W<wt;W++){let Nt=R[W],Xt=Nt.object,Jt=Nt.geometry,fe=j===null?Nt.material:j,re=Nt.group;Xt.layers.test(X.layers)&&ch(Xt,H,X,Jt,fe,re)}}function ch(R,H,X,j,W,wt){R.onBeforeRender(y,H,X,j,W,wt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,H,X,j,R,wt),W.transparent===!0&&W.side===Fe&&W.forceSinglePass===!1?(W.side=Li,W.needsUpdate=!0,y.renderBufferDirect(X,H,j,W,R,wt),W.side=cs,W.needsUpdate=!0,y.renderBufferDirect(X,H,j,W,R,wt),W.side=Fe):y.renderBufferDirect(X,H,j,W,R,wt),R.onAfterRender(y,H,X,j,W,wt)}function ma(R,H,X){H.isScene!==!0&&(H=Dt);let j=Mt.get(R),W=g.state.lights,wt=g.state.shadowsArray,Nt=W.state.version,Xt=Lt.getParameters(R,W.state,wt,H,X),Jt=Lt.getProgramCacheKey(Xt),fe=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?z:S).get(R.envMap||j.environment),fe===void 0&&(R.addEventListener("dispose",_t),fe=new Map,j.programs=fe);let re=fe.get(Jt);if(re!==void 0){if(j.currentProgram===re&&j.lightsStateVersion===Nt)return hh(R,Xt),re}else Xt.uniforms=Lt.getUniforms(R),R.onBuild(X,Xt,y),R.onBeforeCompile(Xt,y),re=Lt.acquireProgram(Xt,Jt),fe.set(Jt,re),j.uniforms=Xt.uniforms;let le=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(le.clippingPlanes=ce.uniform),hh(R,Xt),j.needsLights=uf(R),j.lightsStateVersion=Nt,j.needsLights&&(le.ambientLightColor.value=W.state.ambient,le.lightProbe.value=W.state.probe,le.directionalLights.value=W.state.directional,le.directionalLightShadows.value=W.state.directionalShadow,le.spotLights.value=W.state.spot,le.spotLightShadows.value=W.state.spotShadow,le.rectAreaLights.value=W.state.rectArea,le.ltc_1.value=W.state.rectAreaLTC1,le.ltc_2.value=W.state.rectAreaLTC2,le.pointLights.value=W.state.point,le.pointLightShadows.value=W.state.pointShadow,le.hemisphereLights.value=W.state.hemi,le.directionalShadowMap.value=W.state.directionalShadowMap,le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,le.spotShadowMap.value=W.state.spotShadowMap,le.spotLightMatrix.value=W.state.spotLightMatrix,le.spotLightMap.value=W.state.spotLightMap,le.pointShadowMap.value=W.state.pointShadowMap,le.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=re,j.uniformsList=null,re}function lh(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=lr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function hh(R,H){let X=Mt.get(R);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function hf(R,H,X,j,W){H.isScene!==!0&&(H=Dt),A.resetTextureUnits();let wt=H.fog,Nt=j.isMeshStandardMaterial?H.environment:null,Xt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gn,Jt=(j.isMeshStandardMaterial?z:S).get(j.envMap||Nt),fe=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),le=!!X.morphAttributes.position,si=!!X.morphAttributes.normal,Xi=!!X.morphAttributes.color,xi=as;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xi=y.toneMapping);let Ln=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=Ln!==void 0?Ln.length:0,xe=Mt.get(j),ec=g.state.lights;if(st===!0&&(bt===!0||R!==T)){let Ki=R===T&&j.id===O;ce.setState(j,R,Ki)}let ei=!1;j.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==ec.state.version||xe.outputColorSpace!==Xt||W.isBatchedMesh&&xe.batching===!1||!W.isBatchedMesh&&xe.batching===!0||W.isInstancedMesh&&xe.instancing===!1||!W.isInstancedMesh&&xe.instancing===!0||W.isSkinnedMesh&&xe.skinning===!1||!W.isSkinnedMesh&&xe.skinning===!0||W.isInstancedMesh&&xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&xe.instancingColor===!1&&W.instanceColor!==null||xe.envMap!==Jt||j.fog===!0&&xe.fog!==wt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ce.numPlanes||xe.numIntersection!==ce.numIntersection)||xe.vertexAlphas!==fe||xe.vertexTangents!==re||xe.morphTargets!==le||xe.morphNormals!==si||xe.morphColors!==Xi||xe.toneMapping!==xi||ut.isWebGL2===!0&&xe.morphTargetsCount!==Je)&&(ei=!0):(ei=!0,xe.__version=j.version);let ps=xe.currentProgram;ei===!0&&(ps=ma(j,H,W));let dh=!1,Ir=!1,ic=!1,Ri=ps.getUniforms(),ms=xe.uniforms;if(tt.useProgram(ps.program)&&(dh=!0,Ir=!0,ic=!0),j.id!==O&&(O=j.id,Ir=!0),dh||T!==R){Ri.setValue(k,"projectionMatrix",R.projectionMatrix),Ri.setValue(k,"viewMatrix",R.matrixWorldInverse);let Ki=Ri.map.cameraPosition;Ki!==void 0&&Ki.setValue(k,se.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&Ri.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ri.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,Ir=!0,ic=!0)}if(W.isSkinnedMesh){Ri.setOptional(k,W,"bindMatrix"),Ri.setOptional(k,W,"bindMatrixInverse");let Ki=W.skeleton;Ki&&(ut.floatVertexTextures?(Ki.boneTexture===null&&Ki.computeBoneTexture(),Ri.setValue(k,"boneTexture",Ki.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ri.setOptional(k,W,"batchingTexture"),Ri.setValue(k,"batchingTexture",W._matricesTexture,A));let nc=X.morphAttributes;if((nc.position!==void 0||nc.normal!==void 0||nc.color!==void 0&&ut.isWebGL2===!0)&&ve.update(W,X,ps),(Ir||xe.receiveShadow!==W.receiveShadow)&&(xe.receiveShadow=W.receiveShadow,Ri.setValue(k,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ms.envMap.value=Jt,ms.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),Ir&&(Ri.setValue(k,"toneMappingExposure",y.toneMappingExposure),xe.needsLights&&df(ms,ic),wt&&j.fog===!0&&yt.refreshFogUniforms(ms,wt),yt.refreshMaterialUniforms(ms,j,J,V,kt),lr.upload(k,lh(xe),ms,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(lr.upload(k,lh(xe),ms,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ri.setValue(k,"center",W.center),Ri.setValue(k,"modelViewMatrix",W.modelViewMatrix),Ri.setValue(k,"normalMatrix",W.normalMatrix),Ri.setValue(k,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ki=j.uniformsGroups;for(let sc=0,ff=Ki.length;sc<ff;sc++)if(ut.isWebGL2){let uh=Ki[sc];Pe.update(uh,ps),Pe.bind(uh,ps)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ps}function df(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function uf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,X){Mt.get(R.texture).__webglTexture=H,Mt.get(R.depthTexture).__webglTexture=X;let j=Mt.get(R);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,H){let X=Mt.get(R);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,X=0){C=R,w=H,M=X;let j=!0,W=null,wt=!1,Nt=!1;if(R){let Jt=Mt.get(R);Jt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(k.FRAMEBUFFER,null),j=!1):Jt.__webglFramebuffer===void 0?A.setupRenderTarget(R):Jt.__hasExternalTextures&&A.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);let fe=R.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Nt=!0);let re=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(re[H])?W=re[H][X]:W=re[H],wt=!0):ut.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?W=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(re)?W=re[X]:W=re,E.copy(R.viewport),P.copy(R.scissor),G=R.scissorTest}else E.copy(ot).multiplyScalar(J).floor(),P.copy(ct).multiplyScalar(J).floor(),G=vt;if(tt.bindFramebuffer(k.FRAMEBUFFER,W)&&ut.drawBuffers&&j&&tt.drawBuffers(R,W),tt.viewport(E),tt.scissor(P),tt.setScissorTest(G),wt){let Jt=Mt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Jt.__webglTexture,X)}else if(Nt){let Jt=Mt.get(R.texture),fe=H||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,X||0,fe)}O=-1},this.readRenderTargetPixels=function(R,H,X,j,W,wt,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Xt=Xt[Nt]),Xt){tt.bindFramebuffer(k.FRAMEBUFFER,Xt);try{let Jt=R.texture,fe=Jt.format,re=Jt.type;if(fe!==dn&&Pt.convert(fe)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let le=re===jr&&(et.has("EXT_color_buffer_half_float")||ut.isWebGL2&&et.has("EXT_color_buffer_float"));if(re!==os&&Pt.convert(re)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(re===ss&&(ut.isWebGL2||et.has("OES_texture_float")||et.has("WEBGL_color_buffer_float")))&&!le){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&X>=0&&X<=R.height-W&&k.readPixels(H,X,j,W,Pt.convert(fe),Pt.convert(re),wt)}finally{let Jt=C!==null?Mt.get(C).__webglFramebuffer:null;tt.bindFramebuffer(k.FRAMEBUFFER,Jt)}}},this.copyFramebufferToTexture=function(R,H,X=0){let j=Math.pow(2,-X),W=Math.floor(H.image.width*j),wt=Math.floor(H.image.height*j);A.setTexture2D(H,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,R.x,R.y,W,wt),tt.unbindTexture()},this.copyTextureToTexture=function(R,H,X,j=0){let W=H.image.width,wt=H.image.height,Nt=Pt.convert(X.format),Xt=Pt.convert(X.type);A.setTexture2D(X,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment),H.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,j,R.x,R.y,W,wt,Nt,Xt,H.image.data):H.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,j,R.x,R.y,H.mipmaps[0].width,H.mipmaps[0].height,Nt,H.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,j,R.x,R.y,Nt,Xt,H.image),j===0&&X.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,X,j,W=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=R.max.x-R.min.x+1,Nt=R.max.y-R.min.y+1,Xt=R.max.z-R.min.z+1,Jt=Pt.convert(j.format),fe=Pt.convert(j.type),re;if(j.isData3DTexture)A.setTexture3D(j,0),re=k.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)A.setTexture2DArray(j,0),re=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);let le=k.getParameter(k.UNPACK_ROW_LENGTH),si=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xi=k.getParameter(k.UNPACK_SKIP_PIXELS),xi=k.getParameter(k.UNPACK_SKIP_ROWS),Ln=k.getParameter(k.UNPACK_SKIP_IMAGES),Je=X.isCompressedTexture?X.mipmaps[W]:X.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Je.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),X.isDataTexture||X.isData3DTexture?k.texSubImage3D(re,W,H.x,H.y,H.z,wt,Nt,Xt,Jt,fe,Je.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(re,W,H.x,H.y,H.z,wt,Nt,Xt,Jt,Je.data)):k.texSubImage3D(re,W,H.x,H.y,H.z,wt,Nt,Xt,Jt,fe,Je),k.pixelStorei(k.UNPACK_ROW_LENGTH,le),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,si),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xi),k.pixelStorei(k.UNPACK_SKIP_ROWS,xi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ln),W===0&&j.generateMipmaps&&k.generateMipmap(re),tt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){w=0,M=0,C=null,tt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Bl?"display-p3":"srgb",e.unpackColorSpace=Le.workingColorSpace===Po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qe?Ts:au}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ts?qe:Gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ul=class extends Jr{};ul.prototype.isWebGL1Renderer=!0;var mo=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Oi=new I,go=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix4(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.applyNormalMatrix(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oi.fromBufferAttribute(this,e),Oi.transformDirection(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),n=Oe(n,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},As=class extends wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,Or=new I,tr=new I,er=new I,ir=new ht,Fr=new ht,_u=new pe,Fa=new I,Br=new I,Ba=new I,Dd=new ht,Nc=new ht,Ud=new ht,mr=class extends bi{constructor(t=new As){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fl(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new go(i,3,0,!1)),Qs.setAttribute("uv",new go(i,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),_u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Ha(Fa.set(-.5,-.5,0),er,a,tr,n,r),Ha(Br.set(.5,-.5,0),er,a,tr,n,r),Ha(Ba.set(.5,.5,0),er,a,tr,n,r),Dd.set(0,0),Nc.set(1,0),Ud.set(1,1);let o=t.ray.intersectTriangle(Fa,Br,Ba,!1,Or);if(o===null&&(Ha(Br.set(-.5,.5,0),er,a,tr,n,r),Nc.set(0,1),o=t.ray.intersectTriangle(Fa,Ba,Br,!1,Or),o===null))return;let c=t.ray.origin.distanceTo(Or);c<t.near||c>t.far||e.push({distance:c,point:Or.clone(),uv:ws.getInterpolation(Or,Fa,Br,Ba,Dd,Nc,Ud,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ha(s,t,e,i,n,r){ir.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Fr.x=r*ir.x-n*ir.y,Fr.y=n*ir.x+r*ir.y):Fr.copy(ir),s.copy(t),s.x+=Fr.x,s.y+=Fr.y,s.applyMatrix4(_u)}var yo=class extends Ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new pe,Nd=new pe,za=[],Od=new Wn,rx=new pe,Hr=new Kt,zr=new Xn,En=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,rx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Od.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),zr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,nr),Nd.multiplyMatrices(i,nr),Hr.matrixWorld=Nd,Hr.raycast(t,za);for(let a=0,o=za.length;a<o;a++){let c=za[a];c.instanceId=r,c.object=this,e.push(c)}za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Kr=class extends wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fd=new I,Bd=new I,Hd=new pe,Oc=new $r,Ga=new Xn,pl=class extends bi{constructor(t=new Te,e=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Fd.fromBufferAttribute(e,n-1),Bd.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Fd.distanceTo(Bd);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(n),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;Hd.copy(n).invert(),Oc.copy(t.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,d=new I,f=new I,u=new I,m=this.isLineSegments?2:1,x=i.index,g=i.attributes.position;if(x!==null){let p=Math.max(0,a.start),v=Math.min(x.count,a.start+a.count);for(let y=p,b=v-1;y<b;y+=m){let w=x.getX(y),M=x.getX(y+1);if(l.fromBufferAttribute(g,w),d.fromBufferAttribute(g,M),Oc.distanceSqToSegment(l,d,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);let O=t.ray.origin.distanceTo(u);O<t.near||O>t.far||e.push({distance:O,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let y=p,b=v-1;y<b;y+=m){if(l.fromBufferAttribute(g,y),d.fromBufferAttribute(g,y+1),Oc.distanceSqToSegment(l,d,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(u);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},zd=new I,Gd=new I,xo=class extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)zd.fromBufferAttribute(e,n),Gd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+zd.distanceTo(Gd);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rs=class extends wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new pe,ml=new $r,Va=new Xn,Wa=new I,gr=class extends bi{constructor(t=new Te,e=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(n),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Vd.copy(n).invert(),ml.copy(t.ray).applyMatrix4(Vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=u,_=m;x<_;x++){let g=l.getX(x);Wa.fromBufferAttribute(f,g),Wd(Wa,g,c,n,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,_=m;x<_;x++)Wa.fromBufferAttribute(f,x),Wd(Wa,x,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wd(s,t,e,i,n,r,a){let o=ml.distanceSqToPoint(s);if(o<e){let c=new I;ml.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var qn=class extends nn{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);let d=i[n],u=i[n+1]-d,m=(a-d)/u;return(n+m)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new ht:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,n=[],r=[],a=[],o=new I,c=new pe;for(let m=0;m<=t;m++){let x=m/t;n[m]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,d=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);d<=l&&(l=d,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(n[m-1],n[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Si(n[m-1].dot(n[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,x))}a[m].crossVectors(n[m],r[m])}if(e===!0){let m=Math.acos(Si(r[0].dot(r[t]),-1,1));m/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(n[x],m*x)),a[x].crossVectors(n[x],r[x])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends sn{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let i=e||new ht,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*d-m*f+this.aX,l=u*f+m*d+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends Qr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,f){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,m=(o-a)/d-(c-a)/(d+f)+(c-o)/f;u*=d,m*=d,n(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Xa=new I,Fc=new zl,Bc=new zl,Hc=new zl,ta=class extends sn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=n[(o-1)%r]:(Xa.subVectors(n[0],n[1]).add(n[0]),l=Xa);let f=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?d=n[(o+2)%r]:(Xa.subVectors(n[r-1],n[r-2]).add(n[r-1]),d=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(d),m);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Fc.initNonuniformCatmullRom(l.x,f.x,u.x,d.x,x,_,g),Bc.initNonuniformCatmullRom(l.y,f.y,u.y,d.y,x,_,g),Hc.initNonuniformCatmullRom(l.z,f.z,u.z,d.z,x,_,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(l.x,f.x,u.x,d.x,this.tension),Bc.initCatmullRom(l.y,f.y,u.y,d.y,this.tension),Hc.initCatmullRom(l.z,f.z,u.z,d.z,this.tension));return i.set(Fc.calc(c),Bc.calc(c),Hc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function ax(s,t){let e=1-s;return e*e*t}function ox(s,t){return 2*(1-s)*s*t}function cx(s,t){return s*s*t}function Wr(s,t,e,i){return ax(s,t)+ox(s,e)+cx(s,i)}function lx(s,t){let e=1-s;return e*e*e*t}function hx(s,t){let e=1-s;return 3*e*e*s*t}function dx(s,t){return 3*(1-s)*s*s*t}function ux(s,t){return s*s*s*t}function Xr(s,t,e,i,n){return lx(s,t)+hx(s,e)+dx(s,i)+ux(s,n)}var _o=class extends sn{constructor(t=new ht,e=new ht,i=new ht,n=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ht){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,n.x,r.x,a.x,o.x),Xr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends sn{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(t,n.x,r.x,a.x,o.x),Xr(t,n.y,r.y,a.y,o.y),Xr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends sn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends sn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends sn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,n.x,r.x,a.x),Wr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends sn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Wr(t,n.x,r.x,a.x),Wr(t,n.y,r.y,a.y),Wr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],d=n[a>n.length-2?n.length-1:a+1],f=n[a>n.length-3?n.length-1:a+2];return i.set(Xd(o,c.x,l.x,d.x,f.x),Xd(o,c.y,l.y,d.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ht().fromArray(n))}return this}},Eo=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:ta,CubicBezierCurve:_o,CubicBezierCurve3:yl,EllipseCurve:Qr,LineCurve:vo,LineCurve3:xl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Mo,SplineCurve:wo}),_l=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Eo[n.type]().fromJSON(n))}return this}},ea=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new bo(this.currentPoint.clone(),new ht(t,e),new ht(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new _o(this.currentPoint.clone(),new ht(t,e),new ht(i,n),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,i,n,r,a,o,c),this}absellipse(t,e,i,n,r,a,o,c){let l=new Qr(t,e,i,n,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vl=class s extends Te{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Si(n,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],d=1/e,f=new I,u=new ht,m=new I,x=new I,_=new I,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-g,m.z=p*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(x)}for(let v=0;v<=e;v++){let y=i+v*d*n,b=Math.sin(y),w=Math.cos(y);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*b,f.y=t[M].y,f.z=t[M].x*w,a.push(f.x,f.y,f.z),u.x=v/e,u.y=M/(t.length-1),o.push(u.x,u.y);let C=c[3*M+0]*b,O=c[3*M+1],T=c[3*M+0]*w;l.push(C,O,T)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let b=y+v*t.length,w=b,M=b+t.length,C=b+t.length+1,O=b+1;r.push(w,M,O),r.push(C,O,M)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},yr=class s extends vl{constructor(t=1,e=1,i=4,n=8){let r=new ea;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},$i=class s extends Te{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,d=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=i+f/e*n;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class s extends Te{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let d=[],f=[],u=[],m=[],x=0,_=[],g=i/2,p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(m,2));function v(){let b=new I,w=new I,M=0,C=(e-t)/i;for(let O=0;O<=r;O++){let T=[],E=O/r,P=E*(e-t)+t;for(let G=0;G<=n;G++){let Y=G/n,D=Y*c+o,B=Math.sin(D),V=Math.cos(D);w.x=P*B,w.y=-E*i+g,w.z=P*V,f.push(w.x,w.y,w.z),b.set(B,C,V).normalize(),u.push(b.x,b.y,b.z),m.push(Y,1-E),T.push(x++)}_.push(T)}for(let O=0;O<n;O++)for(let T=0;T<r;T++){let E=_[T][O],P=_[T+1][O],G=_[T+1][O+1],Y=_[T][O+1];d.push(E,P,Y),d.push(P,G,Y),M+=6}l.addGroup(p,M,0),p+=M}function y(b){let w=x,M=new ht,C=new I,O=0,T=b===!0?t:e,E=b===!0?1:-1;for(let G=1;G<=n;G++)f.push(0,g*E,0),u.push(0,E,0),m.push(.5,.5),x++;let P=x;for(let G=0;G<=n;G++){let D=G/n*c+o,B=Math.cos(D),V=Math.sin(D);C.x=T*V,C.y=g*E,C.z=T*B,f.push(C.x,C.y,C.z),u.push(0,E,0),M.x=B*.5+.5,M.y=V*.5*E+.5,m.push(M.x,M.y),x++}for(let G=0;G<n;G++){let Y=w+G,D=P+G;b===!0?d.push(D,D+1,Y):d.push(D+1,D,Y),O+=3}l.addGroup(p,O,b===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ie=class s extends me{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class s extends Te{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),l(i),d(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,b=new I,w=new I;for(let M=0;M<e.length;M+=3)m(e[M+0],y),m(e[M+1],b),m(e[M+2],w),c(y,b,w,v)}function c(v,y,b,w){let M=w+1,C=[];for(let O=0;O<=M;O++){C[O]=[];let T=v.clone().lerp(b,O/M),E=y.clone().lerp(b,O/M),P=M-O;for(let G=0;G<=P;G++)G===0&&O===M?C[O][G]=T:C[O][G]=T.clone().lerp(E,G/P)}for(let O=0;O<M;O++)for(let T=0;T<2*(M-O)-1;T++){let E=Math.floor(T/2);T%2===0?(u(C[O][E+1]),u(C[O+1][E]),u(C[O][E])):(u(C[O][E+1]),u(C[O+1][E+1]),u(C[O+1][E]))}}function l(v){let y=new I;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(v),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let b=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(b,1-w)}x(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],b=a[v+2],w=a[v+4],M=Math.max(y,b,w),C=Math.min(y,b,w);M>.9&&C<.1&&(y<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,y){let b=v*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function x(){let v=new I,y=new I,b=new I,w=new I,M=new ht,C=new ht,O=new ht;for(let T=0,E=0;T<r.length;T+=9,E+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),M.set(a[E+0],a[E+1]),C.set(a[E+2],a[E+3]),O.set(a[E+4],a[E+5]),w.copy(v).add(y).add(b).divideScalar(3);let P=g(w);_(M,E+0,v,P),_(C,E+2,y,P),_(O,E+4,b,P)}}function _(v,y,b,w){w<0&&v.x===1&&(a[y]=v.x-1),b.x===0&&b.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},xr=class s extends ia{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var _r=class extends ea{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ea().fromJSON(n))}return this}},fx={triangulate:function(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=vu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,d,f,u,m;if(i&&(r=xx(s,t,r,e)),s.length>80*e){o=l=s[0],c=d=s[1];for(let x=e;x<n;x+=e)f=s[x],u=s[x+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>d&&(d=u);m=Math.max(l-o,d-c),m=m!==0?32767/m:0}return na(r,a,e,o,c,m,0),a}};function vu(s,t,e,i,n){let r,a;if(n===Cx(s,t,e,i)>0)for(r=t;r<e;r+=i)a=qd(r,s[r],s[r+1],a);else for(r=e-i;r>=t;r-=i)a=qd(r,s[r],s[r+1],a);return a&&Io(a,a.next)&&(ra(a),a=a.next),a}function Cs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Io(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function na(s,t,e,i,n,r,a){if(!s)return;!a&&r&&wx(s,i,n,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?mx(s,i,n,r):px(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ra(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=gx(Cs(s),t,e),na(s,t,e,i,n,r,2)):a===2&&yx(s,t,e,i,n,r):na(Cs(s),t,e,i,n,r,1);break}}}function px(s){let t=s.prev,e=s,i=s.next;if(Ke(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,d=n<r?n<a?n:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=n>r?n>a?n:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,x=i.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=f&&x.y<=m&&ar(n,o,r,c,a,l,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function mx(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ke(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,d=n.y,f=r.y,u=a.y,m=o<c?o<l?o:l:c<l?c:l,x=d<f?d<u?d:u:f<u?f:u,_=o>c?o>l?o:l:c>l?c:l,g=d>f?d>u?d:u:f>u?f:u,p=bl(m,x,t,e,i),v=bl(_,g,t,e,i),y=s.prevZ,b=s.nextZ;for(;y&&y.z>=p&&b&&b.z<=v;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==n&&y!==a&&ar(o,d,c,f,l,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=m&&b.x<=_&&b.y>=x&&b.y<=g&&b!==n&&b!==a&&ar(o,d,c,f,l,u,b.x,b.y)&&Ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==n&&y!==a&&ar(o,d,c,f,l,u,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=m&&b.x<=_&&b.y>=x&&b.y<=g&&b!==n&&b!==a&&ar(o,d,c,f,l,u,b.x,b.y)&&Ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gx(s,t,e){let i=s;do{let n=i.prev,r=i.next.next;!Io(n,r)&&bu(n,i,i.next,r)&&sa(n,r)&&sa(r,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ra(i),ra(i.next),i=s=r),i=i.next}while(i!==s);return Cs(i)}function yx(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tx(a,o)){let c=Mu(a,o);a=Cs(a,a.next),c=Cs(c,c.next),na(a,t,e,i,n,r,0),na(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function xx(s,t,e,i){let n=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=vu(s,o,c,i,!1),l===l.next&&(l.steiner=!0),n.push(Sx(l));for(n.sort(_x),r=0;r<n.length;r++)e=vx(n[r],e);return e}function _x(s,t){return s.x-t.x}function vx(s,t){let e=bx(s,t);if(!e)return t;let i=Mu(e,s);return Cs(i,i.next),Cs(e,e.next)}function bx(s,t){let e=t,i=-1/0,n,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,n=e.x<e.next.x?e:e.next,u===r))return n}e=e.next}while(e!==t);if(!n)return null;let o=n,c=n.x,l=n.y,d=1/0,f;e=n;do r>=e.x&&e.x>=c&&r!==e.x&&ar(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),sa(e,s)&&(f<d||f===d&&(e.x>n.x||e.x===n.x&&Mx(n,e)))&&(n=e,d=f)),e=e.next;while(e!==o);return n}function Mx(s,t){return Ke(s.prev,s,t.prev)<0&&Ke(t.next,s,s.next)<0}function wx(s,t,e,i){let n=s;do n.z===0&&(n.z=bl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Ex(n)}function Ex(s){let t,e,i,n,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;e=i}r.nextZ=null,l*=2}while(a>1);return s}function bl(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Sx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ar(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Tx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ax(s,t)&&(sa(s,t)&&sa(t,s)&&Rx(s,t)&&(Ke(s.prev,s,t.prev)||Ke(s,t.prev,t))||Io(s,t)&&Ke(s.prev,s,s.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Io(s,t){return s.x===t.x&&s.y===t.y}function bu(s,t,e,i){let n=Ya(Ke(s,t,e)),r=Ya(Ke(s,t,i)),a=Ya(Ke(e,i,s)),o=Ya(Ke(e,i,t));return!!(n!==r&&a!==o||n===0&&qa(s,e,t)||r===0&&qa(s,i,t)||a===0&&qa(e,s,i)||o===0&&qa(e,t,i))}function qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ya(s){return s>0?1:s<0?-1:0}function Ax(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function sa(s,t){return Ke(s.prev,s,s.next)<0?Ke(s,t,s.next)>=0&&Ke(s,s.prev,t)>=0:Ke(s,t,s.prev)<0||Ke(s,s.next,t)<0}function Rx(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Mu(s,t){let e=new Ml(s.i,s.x,s.y),i=new Ml(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qd(s,t,e,i){let n=new Ml(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ra(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ml(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cx(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var qr=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Yd(t),jd(i,t);let a=t.length;e.forEach(Yd);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,jd(i,e[c]);let o=fx.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Yd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var aa=class s extends Te{constructor(t=new _r([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ne(n,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Px,y,b=!1,w,M,C,O;p&&(y=p.getSpacedPoints(d),b=!0,u=!1,w=p.computeFrenetFrames(d,!1),M=new I,C=new I,O=new I),u||(g=0,m=0,x=0,_=0);let T=o.extractPoints(l),E=T.shape,P=T.holes;if(!qr.isClockWise(E)){E=E.reverse();for(let k=0,ft=P.length;k<ft;k++){let et=P[k];qr.isClockWise(et)&&(P[k]=et.reverse())}}let Y=qr.triangulateShape(E,P),D=E;for(let k=0,ft=P.length;k<ft;k++){let et=P[k];E=E.concat(et)}function B(k,ft,et){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(ft,et)}let V=E.length,J=Y.length;function Q(k,ft,et){let ut,tt,Ft,Mt=k.x-ft.x,A=k.y-ft.y,S=et.x-k.x,z=et.y-k.y,lt=Mt*Mt+A*A,rt=Mt*z-A*S;if(Math.abs(rt)>Number.EPSILON){let it=Math.sqrt(lt),Lt=Math.sqrt(S*S+z*z),yt=ft.x-A/it,Tt=ft.y+Mt/it,Gt=et.x-z/Lt,ce=et.y+S/Lt,at=((Gt-yt)*z-(ce-Tt)*S)/(Mt*z-A*S);ut=yt+Mt*at-k.x,tt=Tt+A*at-k.y;let Se=ut*ut+tt*tt;if(Se<=2)return new ht(ut,tt);Ft=Math.sqrt(Se/2)}else{let it=!1;Mt>Number.EPSILON?S>Number.EPSILON&&(it=!0):Mt<-Number.EPSILON?S<-Number.EPSILON&&(it=!0):Math.sign(A)===Math.sign(z)&&(it=!0),it?(ut=-A,tt=Mt,Ft=Math.sqrt(lt)):(ut=Mt,tt=A,Ft=Math.sqrt(lt/2))}return new ht(ut/Ft,tt/Ft)}let K=[];for(let k=0,ft=D.length,et=ft-1,ut=k+1;k<ft;k++,et++,ut++)et===ft&&(et=0),ut===ft&&(ut=0),K[k]=Q(D[k],D[et],D[ut]);let ot=[],ct,vt=K.concat();for(let k=0,ft=P.length;k<ft;k++){let et=P[k];ct=[];for(let ut=0,tt=et.length,Ft=tt-1,Mt=ut+1;ut<tt;ut++,Ft++,Mt++)Ft===tt&&(Ft=0),Mt===tt&&(Mt=0),ct[ut]=Q(et[ut],et[Ft],et[Mt]);ot.push(ct),vt=vt.concat(ct)}for(let k=0;k<g;k++){let ft=k/g,et=m*Math.cos(ft*Math.PI/2),ut=x*Math.sin(ft*Math.PI/2)+_;for(let tt=0,Ft=D.length;tt<Ft;tt++){let Mt=B(D[tt],K[tt],ut);St(Mt.x,Mt.y,-et)}for(let tt=0,Ft=P.length;tt<Ft;tt++){let Mt=P[tt];ct=ot[tt];for(let A=0,S=Mt.length;A<S;A++){let z=B(Mt[A],ct[A],ut);St(z.x,z.y,-et)}}}let Z=x+_;for(let k=0;k<V;k++){let ft=u?B(E[k],vt[k],Z):E[k];b?(C.copy(w.normals[0]).multiplyScalar(ft.x),M.copy(w.binormals[0]).multiplyScalar(ft.y),O.copy(y[0]).add(C).add(M),St(O.x,O.y,O.z)):St(ft.x,ft.y,0)}for(let k=1;k<=d;k++)for(let ft=0;ft<V;ft++){let et=u?B(E[ft],vt[ft],Z):E[ft];b?(C.copy(w.normals[k]).multiplyScalar(et.x),M.copy(w.binormals[k]).multiplyScalar(et.y),O.copy(y[k]).add(C).add(M),St(O.x,O.y,O.z)):St(et.x,et.y,f/d*k)}for(let k=g-1;k>=0;k--){let ft=k/g,et=m*Math.cos(ft*Math.PI/2),ut=x*Math.sin(ft*Math.PI/2)+_;for(let tt=0,Ft=D.length;tt<Ft;tt++){let Mt=B(D[tt],K[tt],ut);St(Mt.x,Mt.y,f+et)}for(let tt=0,Ft=P.length;tt<Ft;tt++){let Mt=P[tt];ct=ot[tt];for(let A=0,S=Mt.length;A<S;A++){let z=B(Mt[A],ct[A],ut);b?St(z.x,z.y+y[d-1].y,y[d-1].x+et):St(z.x,z.y,f+et)}}}st(),bt();function st(){let k=n.length/3;if(u){let ft=0,et=V*ft;for(let ut=0;ut<J;ut++){let tt=Y[ut];$t(tt[2]+et,tt[1]+et,tt[0]+et)}ft=d+g*2,et=V*ft;for(let ut=0;ut<J;ut++){let tt=Y[ut];$t(tt[0]+et,tt[1]+et,tt[2]+et)}}else{for(let ft=0;ft<J;ft++){let et=Y[ft];$t(et[2],et[1],et[0])}for(let ft=0;ft<J;ft++){let et=Y[ft];$t(et[0]+V*d,et[1]+V*d,et[2]+V*d)}}i.addGroup(k,n.length/3-k,0)}function bt(){let k=n.length/3,ft=0;kt(D,ft),ft+=D.length;for(let et=0,ut=P.length;et<ut;et++){let tt=P[et];kt(tt,ft),ft+=tt.length}i.addGroup(k,n.length/3-k,1)}function kt(k,ft){let et=k.length;for(;--et>=0;){let ut=et,tt=et-1;tt<0&&(tt=k.length-1);for(let Ft=0,Mt=d+g*2;Ft<Mt;Ft++){let A=V*Ft,S=V*(Ft+1),z=ft+ut+A,lt=ft+tt+A,rt=ft+tt+S,it=ft+ut+S;se(z,lt,rt,it)}}}function St(k,ft,et){c.push(k),c.push(ft),c.push(et)}function $t(k,ft,et){Dt(k),Dt(ft),Dt(et);let ut=n.length/3,tt=v.generateTopUV(i,n,ut-3,ut-2,ut-1);ee(tt[0]),ee(tt[1]),ee(tt[2])}function se(k,ft,et,ut){Dt(k),Dt(ft),Dt(ut),Dt(ft),Dt(et),Dt(ut);let tt=n.length/3,Ft=v.generateSideWallUV(i,n,tt-6,tt-3,tt-2,tt-1);ee(Ft[0]),ee(Ft[1]),ee(Ft[3]),ee(Ft[1]),ee(Ft[2]),ee(Ft[3])}function Dt(k){n.push(c[k*3+0]),n.push(c[k*3+1]),n.push(c[k*3+2])}function ee(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Lx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Eo[n.type]().fromJSON(n)),new s(i,t.options)}},Px={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],d=t[n*3+1];return[new ht(r,a),new ht(o,c),new ht(l,d)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],d=t[i*3+1],f=t[i*3+2],u=t[n*3],m=t[n*3+1],x=t[n*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-f),new ht(u,1-x),new ht(_,1-p)]:[new ht(o,1-c),new ht(d,1-f),new ht(m,1-x),new ht(g,1-p)]}};function Lx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hs=class s extends ia{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},vr=class s extends ia{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},br=class s extends Te{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],d=[],f=t,u=(e-t)/n,m=new I,x=new ht;for(let _=0;_<=n;_++){for(let g=0;g<=i;g++){let p=r+g/i*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,d.push(x.x,x.y)}f+=u}for(let _=0;_<n;_++){let g=_*(i+1);for(let p=0;p<i;p++){let v=p+g,y=v,b=v+i+1,w=v+i+2,M=v+1;o.push(y,b,M),o.push(b,w,M)}}this.setIndex(o),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var we=class s extends Te{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,d=[],f=new I,u=new I,m=[],x=[],_=[],g=[];for(let p=0;p<=i;p++){let v=[],y=p/i,b=0;p===0&&a===0?b=.5/e:p===i&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let M=w/e;f.x=-t*Math.cos(n+M*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(n+M*r)*Math.sin(a+y*o),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(M+b,1-y),v.push(l++)}d.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=d[p][v+1],b=d[p][v],w=d[p+1][v],M=d[p+1][v+1];(p!==0||a>0)&&m.push(y,b,M),(p!==i-1||c<Math.PI)&&m.push(b,w,M)}this.setIndex(m),this.setAttribute("position",new ne(x,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ke=class s extends Te{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],d=new I,f=new I,u=new I;for(let m=0;m<=i;m++)for(let x=0;x<=n;x++){let _=x/n*r,g=m/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/n),l.push(m/i)}for(let m=1;m<=i;m++)for(let x=1;x<=n;x++){let _=(n+1)*m+x-1,g=(n+1)*(m-1)+x-1,p=(n+1)*(m-1)+x,v=(n+1)*m+x;a.push(_,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var So=class s extends Te{constructor(t=new Mo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ht,d=new I,f=[],u=[],m=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(m,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),p()}function g(y){d=t.getPointAt(y/e,d);let b=a.normals[y],w=a.binormals[y];for(let M=0;M<=n;M++){let C=M/n*Math.PI*2,O=Math.sin(C),T=-Math.cos(C);c.x=T*b.x+O*w.x,c.y=T*b.y+O*w.y,c.z=T*b.z+O*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){let w=(n+1)*(y-1)+(b-1),M=(n+1)*y+(b-1),C=(n+1)*y+b,O=(n+1)*(y-1)+b;x.push(w,M,O),x.push(M,C,O)}}function v(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)l.x=y/e,l.y=b/n,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var De=class extends wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ja(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ix(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Mr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Mr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-i;break;case Yh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,c=2*i-e;break;case Yh:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(i-e)/(n-e),_=x*x,g=_*x,p=-u*g+2*u*_-u*x,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,y=(-1-m)*g+(1.5+m)*_+.5*x,b=m*g-m*_;for(let w=0;w!==o;++w)r[w]=p*a[d+w]+v*a[l+w]+y*a[c+w]+b*a[f+w];return r}},El=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(i-e)/(n-e),f=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*d;return r}},Sl=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Za:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Ix(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===dc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(n)c=!0;else{let f=o*i,u=f-i,m=f+i;for(let x=0;x!==i;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ja;var Ps=class extends fn{};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Za;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends fn{};Tl.prototype.ValueTypeName="color";var Al=class extends fn{};Al.prototype.ValueTypeName="number";var Rl=class extends Mr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let d=l+o;l!==d;l+=4)hi.slerpFlat(r,0,a,l-o,a,l,c);return r}},oa=class extends fn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.DefaultInterpolation=Ja;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends fn{};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Za;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends fn{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(d){o++,r===!1&&n.onStart!==void 0&&n.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,n.onProgress!==void 0&&n.onProgress(d,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null}}},kx=new Pl,Ll=class{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends bi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ao=class extends To{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new pe,$d=new I,Zd=new I,Il=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new vi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kl=class extends Il{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gl="\\[\\]\\.:\\/",Dx=new RegExp("["+Gl+"]","g"),Vl="[^"+Gl+"]",Ux="[^"+Gl.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Vl),Ox=/(WCOD+)?/.source.replace("WCOD",Ux),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),Hx=new RegExp("^"+Nx+Ox+Fx+Bx+"$"),zx=["material","materials","bones","map"],Dl=class{constructor(t,e,i){let n=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(t){let e=Hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Dl;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ul);var q=(s=0,t=0,e=0)=>new I(s,t,e),A_=q(0,1,0),Ti=(s,t,e)=>Math.max(t,Math.min(e,s)),Is=(s,t,e)=>s+(t-s)*e,pi=(s,t)=>1-Math.exp(-s*t),Ct=(s,t)=>s+Math.random()*(t-s),Ae=s=>s[Math.floor(Math.random()*s.length)],wu=Math.PI/180;function ae(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nt(s,t){let e=s*wu,i=t*wu;return q(Math.cos(e)*Math.sin(i),Math.sin(e),Math.cos(e)*Math.cos(i)).normalize()}function Gx(s,t){return Math.acos(Ti(s.dot(t),-1,1))}function Wt(s){let t=Math.abs(s.y)<.9?q(0,1,0):q(0,0,1);return t.clone().sub(s.clone().multiplyScalar(t.dot(s))).normalize()}function Ye(s,t){return s.clone().sub(t.clone().multiplyScalar(s.dot(t)))}var Eu=new pe;function Me(s,t,e){let i=Ye(e,t);i.lengthSq()<1e-8&&(i=Wt(t)),i.normalize();let n=q().crossVectors(t,i).normalize();Eu.makeBasis(n,t,i),s.quaternion.setFromRotationMatrix(Eu)}function zt(s,t,e,i=0,n=0){let r=t.clone().normalize();s.position.copy(r).multiplyScalar(e+i);let a=Wt(r).applyAxisAngle(r,n);return Me(s,r,a),s}function gt(s,t,e,i){let n=q().crossVectors(s,t);return n.lengthSq()<1e-10?s.clone():(n.normalize(),s.clone().applyAxisAngle(n,e/i).normalize())}function qt(s,t){let e=Ye(t,s);return e.lengthSq()<1e-10?Wt(s):e.normalize()}function oe(s,t,e){return Gx(s,t)*e}var Wl=new Map;function F(s,t={}){let{unique:e,...i}=t,n=s+JSON.stringify(i);if(!e&&Wl.has(n))return Wl.get(n);let r=new De({color:s,...i});return e||(Wl.set(n,r),r.userData.cached=!0),r}function je(s,t={}){return new ji({color:s,...t})}function N(s,t,e=0,i=0,n=0){let r=new Kt(s,t);return r.position.set(e,i,n),r}function Vx(s,t={}){let{font:e='700 64px "Baloo 2", system-ui, sans-serif',color:i="#222",bg:n=null,pad:r=24,lineH:a=1.15,stroke:o=null,strokeW:c=10,radius:l=40,maxW:d=900,align:f="center"}=t,u=document.createElement("canvas"),m=u.getContext("2d");m.font=e;let x=parseInt(e.match(/(\d+)px/)[1],10),_=[];for(let v of[].concat(s)){let y=String(v).split(" "),b="";for(let w of y){let M=b?b+" "+w:w;m.measureText(M).width>d&&b?(_.push(b),b=w):b=M}_.push(b)}let g=Math.min(d,Math.max(..._.map(v=>m.measureText(v).width)))+r*2+(o?c:0),p=_.length*x*a+r*2;return u.width=Math.ceil(g),u.height=Math.ceil(p),m.font=e,m.textBaseline="middle",m.textAlign=f,n&&(m.fillStyle=n,Wx(m,0,0,u.width,u.height,l),m.fill()),_.forEach((v,y)=>{let b=f==="center"?u.width/2:r,w=r+x*a*(y+.5);o&&(m.lineWidth=c,m.strokeStyle=o,m.lineJoin="round",m.strokeText(v,b,w)),m.fillStyle=i,m.fillText(v,b,w)}),u}function Wx(s,t,e,i,n,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+i,e,t+i,e+n,r),s.arcTo(t+i,e+n,t,e+n,r),s.arcTo(t,e+n,t,e,r),s.arcTo(t,e,t+i,e,r),s.closePath()}function Ee(s,t={}){let e=Vx(s,t),i=new qn(e);i.colorSpace=qe,i.anisotropy=4;let n=new As({map:i,transparent:!0,depthWrite:!1}),r=new mr(n),a=t.scale||1;return r.scale.set(e.width/100*a,e.height/100*a,1),r.userData.aspect=e.width/e.height,r}function Su(s){s.traverse(t=>{t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose();let e=t.material?[].concat(t.material):[];for(let i of e)i.userData&&i.userData.cached||(i.map&&i.map.dispose(),i.dispose())})}var ge=s=>new Promise(t=>setTimeout(t,s));var Xx=window.AudioContext||window.webkitAudioContext,Xl=class{constructor(){this.ctx=null,this.buffers=new Map,this.manifest={},this.muted={music:!1,sfx:!1},this.amb=new Map,this.music=null,this.duckLevel=1,this.voicesPlaying=0,this.active=0,this.lastPlay=new Map}init(){if(this.ctx)return;try{this.ctx=new Xx}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.9;let e=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=4,e.attack.value=.003,e.release.value=.2,this.master.connect(e),e.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.connect(this.master),this.ambBus=t.createGain(),this.ambBus.gain.value=.8,this.ambBus.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=.55,this.musicBus.connect(this.master),this.voiceBus=t.createGain(),this.voiceBus.gain.value=.5,this.voiceBus.connect(this.master)}unlock(){if(this.init(),this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.ctx&&!this._unlockedOnce){this._unlockedOnce=!0;let t=this.ctx.createBuffer(1,1,22050),e=this.ctx.createBufferSource();e.buffer=t,e.connect(this.ctx.destination),e.start(0)}}async loadAll(t){this.init();try{if(window.FLAT){let a=await(await fetch("sfx.json")).json();this.manifest=a.manifest,this.packed={bin:await(await fetch("sfx.bin")).arrayBuffer(),offsets:a.offsets}}else{let a=await fetch("sfx/manifest.json");this.manifest=await a.json()}}catch{this.manifest={};return}let e=[];for(let[a,o]of Object.entries(this.manifest))if(!a.startsWith("amb_")){if(a==="piano"){for(let c of o)e.push("piano_"+c);continue}for(let c of o)e.push(c)}let i=0,n=e.slice(),r=async()=>{for(;n.length;){let a=n.shift();await this.loadBuffer(a),i++,t&&t(i/e.length)}};await Promise.all([r(),r(),r(),r(),r(),r()])}async loadBuffer(t){if(this.buffers.has(t)||!this.ctx)return this.buffers.get(t);try{let e;if(this.packed){let n=this.packed.offsets[t];if(!n)return null;e=this.packed.bin.slice(n[0],n[0]+n[1])}else e=await(await fetch("sfx/"+t+".mp3")).arrayBuffer();let i=await new Promise((n,r)=>{let a=this.ctx.decodeAudioData(e,n,r);a&&a.then&&a.then(n,r)});return this.buffers.set(t,i),i}catch{return null}}play(t,e={}){if(!this.ctx||this.muted.sfx&&!e.voice||this.ctx.state!=="running")return null;let i=this.manifest[t]||[t],n=i[Math.floor(Math.random()*i.length)];t==="piano"&&e.note&&(n="piano_"+e.note);let r=this.buffers.get(n);if(!r)return null;let a=this.ctx.currentTime,o=e.minGap??.04;if(a-(this.lastPlay.get(t)||-1)<o||(this.lastPlay.set(t,a),this.active>14&&!e.important))return null;let c=this.ctx,l=c.createBufferSource();l.buffer=r;let d=e.jitter??.06;l.playbackRate.value=(e.rate||1)*(1+(Math.random()*2-1)*d);let f=c.createGain(),u=e.vjitter??.15;f.gain.value=(e.vol??1)*(1-Math.random()*u);let m=l;if(m.connect(f),m=f,e.pan&&c.createStereoPanner){let x=c.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,e.pan)),m.connect(x),m=x}if(e.lowpass){let x=c.createBiquadFilter();x.type="lowpass",x.frequency.value=e.lowpass,m.connect(x),m=x}return m.connect(e.voice?this.voiceBus:this.sfxBus),l.loop=!!e.loop,this.active++,l.onended=()=>{this.active--},l.start(a+(e.delay||0)),{src:l,gain:f,stop:(x=.1)=>{try{f.gain.setTargetAtTime(0,c.currentTime,x/3),l.stop(c.currentTime+x)}catch{}}}}play3D(t,e,i,n={}){if(!i)return this.play(t,n);let r=e.clone().sub(i.position),a=r.length(),o=i.userData.right,c=o?r.normalize().dot(o)*.8:0,l=n.range||30,d=(n.vol??1)*Math.max(0,1-Math.max(0,a-6)/l);return d<.03?null:this.play(t,{...n,vol:d,pan:c,lowpass:a>18?2500:void 0})}blip(t=1){!this.ctx||this.muted.sfx||this.play("voice",{rate:t*(.92+Math.random()*.16),jitter:0,vjitter:.2,vol:.55,minGap:.035,voice:!0})}async setAmbience(t=[]){if(!this.ctx)return;let e=new Set(t);for(let[i,n]of this.amb)if(!e.has(i)){n.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.6);let r=n.src;setTimeout(()=>{try{r.stop()}catch{}},2500),this.amb.delete(i)}for(let i of t){if(this.amb.has(i))continue;let n=await this.loadBuffer(i);if(!n||this.amb.has(i))continue;let r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;let a=this.ctx.createGain();a.gain.value=0,r.connect(a),a.connect(this.ambBus),r.start(),a.gain.setTargetAtTime(this.muted.sfx?0:1,this.ctx.currentTime,.8),this.amb.set(i,{src:r,gain:a})}for(let i of[...this.buffers.keys()])i.startsWith("amb_")&&!e.has(i)&&setTimeout(()=>{this.amb.has(i)||this.buffers.delete(i)},3e3)}ambVolume(t,e,i=1){let n=this.amb.get(t);n&&this.ctx&&n.gain.gain.setTargetAtTime(this.muted.sfx?0:e,this.ctx.currentTime,i)}playMusic(t,e=2){if(!this.ctx||this.music&&this.music.name===t)return;let i=this.music;if(i&&(i.gain.gain.setTargetAtTime(0,this.ctx.currentTime,e/3),setTimeout(()=>{try{i.el.pause(),i.src.disconnect()}catch{}},e*1e3+600)),!t){this.music=null;return}let n=new window.Audio;n.src=(window.FLAT?"":"music/")+t+".mp3",n.loop=!0,n.preload="auto";let r;try{r=this.ctx.createMediaElementSource(n)}catch{return}let a=this.ctx.createGain();a.gain.value=0,r.connect(a),a.connect(this.musicBus),n.play().catch(()=>{}),a.gain.setTargetAtTime(1,this.ctx.currentTime+.1,e/3),this.music={el:n,src:r,gain:a,name:t}}duck(t){if(!this.ctx)return;let e=this.muted.music?0:t?.22:.55;this.musicBus.gain.setTargetAtTime(e,this.ctx.currentTime,.25)}setMuted(t,e){this.muted[t]=e,this.ctx&&(t==="music"&&this.musicBus.gain.setTargetAtTime(e?0:.55,this.ctx.currentTime,.2),t==="sfx"&&(this.sfxBus.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.1),this.ambBus.gain.setTargetAtTime(e?0:.8,this.ctx.currentTime,.1)))}pauseAll(t){this.ctx&&(t?(this.ctx.suspend().catch(()=>{}),this.music&&this.music.el.pause()):(this.ctx.resume().catch(()=>{}),this.music&&this.music.el.play().catch(()=>{})))}},L=new Xl;var dt=s=>document.getElementById(s);var $e=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);var At={mx:0,my:0,jump:!1,jumpHeld:!1,action:!1,camDX:0,keys:new Set,lastInput:0,enabled:!0};function Tu(s){let t=dt("joy"),e=dt("knob"),i=null,n=null,r=0,a=0,o=0,c=52,l=()=>{At.keys.clear(),At.mx=At.my=0,At.jumpHeld=!1,i=n=null,t.classList.remove("on")};At.clearAll=l,window.addEventListener("contextmenu",u=>{u.preventDefault(),l()}),document.addEventListener("visibilitychange",l),window.addEventListener("mouseleave",()=>{n=null}),s.addEventListener("pointerdown",u=>{if(L.unlock(),!At.enabled||u.pointerType==="mouse"&&u.button!==0)return;let m=u.pointerType!=="mouse"&&u.clientX<window.innerWidth*.5;m&&i===null?(i=u.pointerId,r=u.clientX,a=u.clientY,t.style.left=r+"px",t.style.top=a+"px",t.classList.add("on"),e.style.transform="translate(0,0)",dt("joyhint").classList.add("hide")):!m&&n===null&&(n=u.pointerId,o=u.clientX);try{s.setPointerCapture(u.pointerId)}catch{}}),s.addEventListener("pointermove",u=>{if(u.pointerId===i){let m=u.clientX-r,x=u.clientY-a,_=Math.hypot(m,x);_>c&&(m*=c/_,x*=c/_),e.style.transform=`translate(${m}px,${x}px)`,At.mx=m/c,At.my=-x/c,At.lastInput=performance.now()}else u.pointerId===n&&(At.camDX+=u.clientX-o,o=u.clientX)});let d=u=>{u.pointerId===i&&(i=null,At.mx=At.my=0,t.classList.remove("on")),u.pointerId===n&&(n=null)};s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d),s.addEventListener("lostpointercapture",d);let f=(u,m,x)=>{u.addEventListener("pointerdown",_=>{_.preventDefault(),L.unlock(),m()}),x&&(u.addEventListener("pointerup",x),u.addEventListener("pointerleave",x),u.addEventListener("pointercancel",x))};f(dt("jumpBtn"),()=>{At.jump=!0,At.jumpHeld=!0,At.lastInput=performance.now()},()=>{At.jumpHeld=!1}),f(dt("actBtn"),()=>{At.action=!0,At.lastInput=performance.now()}),window.addEventListener("keydown",u=>{u.target&&(u.target.tagName==="INPUT"||u.target.tagName==="TEXTAREA")||(L.unlock(),!(u.ctrlKey||u.metaKey||u.altKey)&&(At.keys.add(u.code),/^(Key[WASD]|Arrow)/.test(u.code)&&!At.hintTimer&&(At.hintTimer=setTimeout(()=>dt("joyhint").classList.add("hide"),9e3)),u.code==="Space"&&(u.repeat||(At.jump=!0),At.jumpHeld=!0,u.preventDefault()),(u.code==="KeyE"||u.code==="Enter")&&(u.repeat||(At.action=!0)),At.lastInput=performance.now()))}),window.addEventListener("keyup",u=>{At.keys.delete(u.code),(u.key==="Meta"||u.key==="Control"||u.key==="Alt")&&At.keys.clear(),u.code==="Space"&&(At.jumpHeld=!1)}),s.addEventListener("wheel",u=>{u.preventDefault(),At.zoom=Math.max(-1,Math.min(1,(At.zoom||0)+Math.sign(u.deltaY)*.12))},{passive:!1}),document.addEventListener("click",u=>{let m=u.target.closest&&u.target.closest("button");m&&m.blur()}),window.addEventListener("blur",()=>{At.keys.clear(),At.mx=At.my=0,i=n=null,t.classList.remove("on")})}function ko(){let s=At.keys,t=0,e=0;return(s.has("KeyA")||s.has("ArrowLeft"))&&(t-=1),(s.has("KeyD")||s.has("ArrowRight"))&&(t+=1),(s.has("KeyW")||s.has("ArrowUp"))&&(e+=1),(s.has("KeyS")||s.has("ArrowDown"))&&(e-=1),s.has("KeyQ")&&(At.camDX-=6),s.has("KeyR")&&(At.camDX+=6),{x:t,y:e}}function Rt(s,t="",e=2600){let i=document.createElement("div");i.className="toast "+t,i.textContent=s,dt("toasts").appendChild(i);let n=dt("toasts").children;n.length>3&&n[0].remove(),setTimeout(()=>{i.style.transition="opacity .4s",i.style.opacity="0",setTimeout(()=>i.remove(),450)},e)}var Er=[];function It(s,t,e={}){let{dur:i=2.6,pitch:n=1,think:r=!1,height:a=2.3,voice:o=!0}=e;for(let d of Er)d.target===s&&(d.ttl=0);let c=document.createElement("div");c.className="bub"+(r?" think":""),dt("bubbles").appendChild(c);let l={target:s,text:String(t),shown:0,el:c,ttl:i+t.length*.035,height:a,pitch:n,voice:o,acc:0};return Er.push(l),new Promise(d=>{l.done=d})}function Au(){for(let s of Er)s.ttl=0}var ca=new I;function Ru(s,t){let e=window.innerWidth,i=window.innerHeight;for(let n=Er.length-1;n>=0;n--){let r=Er[n];if(r.shown<r.text.length){for(r.acc+=s;r.acc>.03&&r.shown<r.text.length;){r.acc-=.03,r.shown++;let l=r.text[r.shown-1];r.voice&&/[a-z0-9]/i.test(l)&&r.shown%2===0&&L.blip(r.pitch)}r.el.textContent=r.text.slice(0,r.shown)}else r.ttl-=s;if(r.ttl<=0){r.el.remove(),Er.splice(n,1),r.done&&r.done();continue}if(typeof r.target=="function")ca.copy(r.target());else{r.target.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(r.target.matrixWorld);let l=ca.clone().normalize();r.target.userData.flat&&l.set(0,1,0),ca.addScaledVector(r.target.userData.flatUp||l,r.height*(r.target.scale.y||1))}let a=ca.project(t),o=a.z<1&&a.z>-1;r.el.style.display=o?"block":"none";let c=Math.min(e/2-8,(r.el.offsetWidth||140)/2+8);r.el.style.left=Math.max(c,Math.min(e-c,(a.x*.5+.5)*e))+"px",r.el.style.top=Math.max(60,Math.min(i-20,(-a.y*.5+.5)*i))+"px"}}var ds={open:!1},ql=null;function pn(s,{onClose:t,closable:e=!0}={}){return dt("sheet").innerHTML=(e?'<button class="close" data-close aria-label="Close">\xD7</button>':"")+s,dt("modal").classList.remove("hide"),ds.open=!0,At.clearAll&&At.clearAll(),L.play("ui_open",{vol:.6}),L.duck(!0),new Promise(i=>{ql=n=>{t&&t(n),i(n)}})}function Sn(s){if(!ds.open)return;dt("modal").classList.add("hide"),ds.open=!1,L.play("ui_close",{vol:.5}),L.duck(!1);let t=ql;ql=null,t&&t(s)}document.addEventListener("click",s=>{let t=s.target.closest("[data-close]");t&&dt("modal").contains(t)&&Sn(t.dataset.close||null)});function Cu({kicker:s="",title:t="",text:e="",quote:i="",reply:n="",photo:r=null,button:a="Keep going",who:o=!0}){L.play("shutter",{vol:.7});let l=`<div class="polaroid">${r?`<div class="photo" style="background:${r.bg||"#ffe4ee"}">${r.html||""}</div>`:""}${s?`<div class="kicker">${$e(s)}</div>`:""}<h2>${$e(t)}</h2>
    ${i?`${o?'<div class="who">Lamoyte wrote</div>':""}<p class="quote">\u201C${$e(i)}\u201D</p>`:""}
    ${n?`${o?'<div class="who">Moha</div>':""}<p class="reply">${$e(n)}</p>`:""}
    ${e?`<p>${$e(e)}</p>`:""}</div>
    <div class="row"><button class="btn pink" data-close>${$e(a)}</button></div>`;return pn(l,{closable:!1})}var Qe={hello:{bg:"linear-gradient(135deg,#c5b3ff,#ffd1ea)",html:'<svg viewBox="0 0 120 80" width="150"><rect x="10" y="12" width="60" height="28" rx="12" fill="#fff"/><path d="M24 40l-6 10 14-10z" fill="#fff"/><rect x="48" y="40" width="62" height="28" rx="12" fill="#ff5d8f"/><circle cx="66" cy="54" r="3" fill="#fff"/><circle cx="79" cy="54" r="3" fill="#fff"/><circle cx="92" cy="54" r="3" fill="#fff"/></svg>'},vc:{bg:"linear-gradient(#9fd6ff,#ffe3a8)",html:'<svg viewBox="0 0 120 80" width="150"><path d="M15 70a45 45 0 0 1 90 0" stroke="#ff6b6b" stroke-width="5" fill="none"/><path d="M22 70a38 38 0 0 1 76 0" stroke="#ffd93b" stroke-width="5" fill="none"/><path d="M29 70a31 31 0 0 1 62 0" stroke="#5fd3b0" stroke-width="5" fill="none"/><rect x="50" y="34" width="20" height="34" rx="5" fill="#2a2140"/><rect x="53" y="38" width="14" height="22" rx="2" fill="#7fd0ff"/></svg>'},lol:{bg:"linear-gradient(#ffe066,#ffb238)",html:'<svg viewBox="0 0 120 80" width="150"><text x="60" y="50" font-size="30" font-weight="800" text-anchor="middle" fill="#fff" font-family="Baloo 2">HAHA</text></svg>'},blocks:{bg:"linear-gradient(#7fd0ff,#c7f0ff)",html:'<svg viewBox="0 0 120 80" width="150"><rect x="14" y="50" width="20" height="20" fill="#ff6b6b"/><rect x="40" y="38" width="20" height="20" fill="#ffd93b"/><rect x="66" y="26" width="20" height="20" fill="#5fd3b0"/><rect x="92" y="14" width="20" height="20" fill="#5b8dff"/></svg>'},pals:{bg:"linear-gradient(#bff0a8,#7fd0ff)",html:'<svg viewBox="0 0 120 80" width="150"><circle cx="60" cy="44" r="22" fill="#7fd8ff" opacity=".9"/><rect x="38" y="41" width="44" height="6" fill="#ffcc33"/><circle cx="60" cy="44" r="5" fill="#fff6b0"/></svg>'},squeak:{bg:"linear-gradient(#fff3a0,#ffd400)",html:'<svg viewBox="0 0 120 80" width="150"><ellipse cx="60" cy="58" rx="16" ry="18" fill="#ffd60a" stroke="#b38f00"/><rect x="56" y="20" width="8" height="26" fill="#ffd60a"/><circle cx="60" cy="18" r="9" fill="#ffd60a"/><circle cx="57" cy="16" r="2" fill="#111"/><circle cx="63" cy="16" r="2" fill="#111"/><ellipse cx="60" cy="23" rx="4" ry="3" fill="#e3242b"/><circle cx="60" cy="7" r="3" fill="#e3242b"/></svg>'},paper:{bg:"repeating-linear-gradient(#fffdf5 0 14px,#cfe0ff 14px 15px)",html:'<svg viewBox="0 0 120 80" width="150"><text x="60" y="46" font-size="15" text-anchor="middle" fill="#2b3a8f" font-family="Gochi Hand, cursive">Heyyy Shawtyy</text></svg>'},box:{bg:"linear-gradient(#ffb38a,#ff7eb6)",html:'<svg viewBox="0 0 120 80" width="150"><rect x="35" y="34" width="50" height="36" rx="4" fill="#fff"/><rect x="30" y="24" width="60" height="12" rx="3" fill="#fff"/></svg>'}};function Ii(s){let t=dt("panel");return t.innerHTML=s,t.classList.remove("hide"),t}function ri(){dt("panel").classList.add("hide"),dt("panel").innerHTML=""}function Pu({title:s,goal:t,prog:e}){s!==void 0&&(dt("pTitle").textContent=s),t!==void 0&&(dt("pGoal").textContent=t),e!==void 0&&(dt("pProg").style.width=Math.round(Math.max(0,Math.min(1,e))*100)+"%")}function Lu(s){dt("bananaCount").textContent=s}function Iu(s,t){dt("mm").setAttribute("stroke-dashoffset",String(113-113*Math.min(1,s/10))),dt("mmTxt").textContent=t?"GO":`${s}/10`,dt("monkeyBtn").classList.toggle("hide",!t)}function Mi(s,t){let e=dt("extraMeter");if(s===null){e.classList.add("hide");return}e.classList.remove("hide"),dt("extraLabel").textContent=s,dt("extraBar").style.width=Math.round(Math.min(1,t)*100)+"%"}function Do(s){let t=dt("actBtn");s?(t.classList.remove("off"),t.classList.add("pulse"),dt("actLabel").textContent=s,dt("actLabel").classList.remove("hide")):(t.classList.add("off"),t.classList.remove("pulse"),dt("actLabel").classList.add("hide"))}function ks(s){dt("hud").classList.toggle("hide",!s),dt("controls").classList.toggle("hide",!s)}function Yl(s,t=!1){let e=dt("fade");return e.classList.toggle("white",t),e.style.opacity=s?"1":"0",new Promise(i=>setTimeout(i,850))}var Yt={sph:new we(1,18,14),sphLo:new we(1,10,8),sphHair:new we(1,8,6),cap:(s,t)=>new yr(s,t,4,10),cyl:(s,t,e,i=12)=>new me(s,t,e,i),box:(s,t,e)=>new Et(s,t,e)};Yt.sph.userData.shared=!0;Yt.sphLo.userData.shared=!0;Yt.sphHair.userData.shared=!0;function Qt(s,t,e,i,n,r=1,a=1,o=1,c=!1){let l=N(c?Yt.sphLo:Yt.sph,typeof t=="string"||typeof t=="number"?F(t):t,e,i,n);return l.scale.set(s*r,s*a,s*o),l}function qx(s,t,e={}){let i=ae(t),n=[],r=e.n||120;for(let c=0;c<r;c++){let l=1-c/(r-1)*2,d=Math.sqrt(1-l*l),f=c*2.39996,u=q(Math.cos(f)*d,l,Math.sin(f)*d);u.z>.25&&u.y<.55||u.y<-.55&&u.z>-.3||n.push(u.multiplyScalar(.44+i()*.07))}for(let c=0;c<(e.back??46);c++){let l=Math.PI*(.55+i()*.9),d=-.15-i()*.55,f=.4+i()*.16;n.push(q(Math.cos(l)*f*1.05,d,Math.sin(l)*f*-.9-.05))}for(let c=0;c<9;c++){let l=-.3+c/8*.6;n.push(q(l,.33+i()*.06,.3+i()*.04))}let a=new En(Yt.sphHair,F(s),n.length),o=new pe;return n.forEach((c,l)=>{let d=.1+i()*.07;o.compose(c,new hi,q(d,d,d)),a.setMatrixAt(l,o)}),a.instanceMatrix.needsUpdate=!0,a}function Yx(s,t){let e=ae(t),i=new $,n=F(s),r=new Kt(new we(.455,22,14,0,Math.PI*2,0,1.45),n);r.rotation.x=-.38,r.position.set(0,.03,-.03),i.add(r);let a=new Kt(Yt.sph,n);a.scale.set(.44,.4,.4),a.position.set(0,-.04,-.1),i.add(a);let o=[];for(let d=0;d<12;d++){let f=d/12*Math.PI*2;if(Math.cos(f)>.6)continue;let u=.3+e()*.1,m=Math.sqrt(Math.max(0,.455*.455-u*u));o.push([q(Math.sin(f)*m,u,Math.cos(f)*m-.03),q(.15,.06,.1),f])}for(let d=0;d<3;d++)o.push([q(-.12+d*.14,.45,-.02-d*.06),q(.16,.06,.14),e()*6]);for(let d=0;d<6;d++){let f=-.26+d/5*.5;o.push([q(f,.3-Math.abs(f)*.15-(d===1||d===2?.06:0),.36-Math.abs(f)*.18),q(.07,.14,.05),.4])}for(let d of[-1,1])o.push([q(d*.43,.05,-.02),q(.07,.16,.14),0]);let c=new En(Yt.sphHair,n,o.length),l=new pe;return o.forEach(([d,f,u],m)=>{l.compose(d,new hi().setFromEuler(new fr((e()-.5)*.5,u,(e()-.5)*.5)),f),c.setMatrixAt(m,l)}),c.instanceMatrix.needsUpdate=!0,i.add(c),i}function Zl(){let s=new $;s.add(N(Yt.cyl(.03,.03,.18,6),F("#1d1d22"),0,-.02,0));let t=new Kt(new we(.11,12,6,0,Math.PI*2,0,Math.PI/2),F("#d8dde6",{side:Fe}));return t.rotation.x=Math.PI,t.position.y=-.1,s.add(t),s.add(N(Yt.cyl(.012,.006,1.15,5),F("#e9edf3"),0,-.68,0)),s}function Uo(s="#2a2a33"){let t=new $,e=N(Yt.cyl(.025,.025,.42,6),F("#b9bec8"),0,0,0);e.rotation.z=Math.PI/2,t.add(e);for(let i of[-1,1]){let n=N(Yt.cyl(.09,.09,.08,10),F(s),i*.17,0,0);n.rotation.z=Math.PI/2,t.add(n)}return t}function ku(s="#d4a73a",t=.14,e=.41){let i=new $,n=new ke(.105,.016,8,22),r=F(s);i.add(N(n,r,-t,.02,e),N(n,r,t,.02,e));let a=N(Yt.cyl(.012,.012,.08,6),r,0,.04,e+.01);a.rotation.z=Math.PI/2,i.add(a);for(let d of[-1,1]){let f=N(Yt.box(.02,.02,.32),r,d*(t+.1),.03,e-.16);f.rotation.y=d*.25,i.add(f)}let o=new Kt(new $i(.1,18),new De({color:"#cfe6ff",transparent:!0,opacity:.25})),c=o.clone();c.position.set(-t,.02,e);let l=o.clone();return l.position.set(t,.02,e),i.add(c,l),i}function jl(s="classic"){let t=new $,e=F("#1a1210");if(s==="classic")for(let i of[-1,1]){let n=Qt(.1,e,i*.08,0,0,1,.45,.5);n.rotation.z=i*-.35,t.add(n)}else if(s==="handlebar")for(let i of[-1,1]){let n=Qt(.09,e,i*.07,0,0,1,.4,.5);n.rotation.z=i*-.2,t.add(n);let r=N(new ke(.06,.018,6,10,Math.PI),e,i*.18,.04,0);r.rotation.z=i>0?-Math.PI/2:Math.PI/2,t.add(r)}else if(s==="curly")for(let i of[-1,1])for(let n=0;n<3;n++)t.add(Qt(.055,e,i*(.05+n*.07),-n*.015,0,1,1,.6,!0));else s==="boss"&&t.add(Qt(.2,e,0,-.02,0,1.1,.5,.45));return t}function jx(s){let t=new $;if(s==="hat_party"){let e=N(new Ie(.2,.5,14),F("#ff5fa2"),0,.22,0);t.add(e,Qt(.06,"#ffe14d",0,.5,0));let i=N(new ke(.17,.025,6,16),F("#7cd6ff"),0,.05,0);i.rotation.x=Math.PI/2,t.add(i)}else if(s&&s.startsWith("hat_crown")){let e=s==="hat_crown_pink"?"#ff8cc6":"#ffcc33",i=F(e,{emissive:e,emissiveIntensity:.15});t.add(N(Yt.cyl(.24,.22,.14,16),i,0,.07,0));for(let n=0;n<6;n++){let r=n/6*Math.PI*2;t.add(N(new Ie(.05,.14,6),i,Math.cos(r)*.21,.2,Math.sin(r)*.21)),t.add(Qt(.025,n%2?"#ff4d6d":"#4dd2ff",Math.cos(r)*.235,.08,Math.sin(r)*.235,1,1,1,!0))}}else if(s==="hat_redcap"){let e=F("#e2231a"),i=new Kt(new we(.47,22,12,0,Math.PI*2,0,Math.PI/2),e);i.scale.set(1.02,.62,1.04),i.position.set(0,-.1,-.02),t.add(i);let n=N(Yt.cyl(.3,.3,.035,20),e,0,-.1,.36);n.scale.set(1.15,1,.85),n.rotation.x=.12,t.add(n),t.add(N(Yt.cyl(.47,.47,.06,22,1),F("#c41d15"),0,-.1,-.02))}else if(s==="hat_fencing"){let e=new Kt(new we(.52,20,14,0,Math.PI,.3,2.2),new De({color:"#2b2e36",transparent:!0,opacity:.82,side:Fe}));e.position.set(0,-.42,.02),t.add(e);let i=N(new ke(.5,.03,6,24,Math.PI),F("#f4f4f6"),0,-.42,.02);i.rotation.y=-Math.PI/2,i.rotation.z=Math.PI/2,t.add(i);let n=new Kt(new we(.5,16,6,0,Math.PI,2.3,.6),F("#f4f4f6",{side:Fe}));n.position.set(0,-.42,.04),t.add(n)}else if(s==="hat_chicken"){let e=jn(.22);e.rotation.x=-.3,e.position.y=.02,t.add(e)}return t}function la(s={}){let t={skin:"#d39d78",hair:"curly",hairColor:"#1b1411",top:"#22305e",pants:"#2c3150",shoes:"#f4f4f4",glasses:!0,beard:!1,scale:1,ears:null,seed:7,...s},e=new $,i=new $;e.add(i);let n=F(t.skin),r=F(t.top,{unique:!0}),a={root:e,body:i},o=[];for(let E of[-1,1]){let P=new $;P.position.set(E*.13,.5,0),P.add(N(Yt.cap(.11,.26),F(t.pants),0,-.22,0));let G=Qt(.13,t.shoes,0,-.45,.05,1,.6,1.4);P.add(G),i.add(P),o.push(P)}let c=N(Yt.cap(.31,.3),r,0,.78,0);c.scale.set(1,1,.86),i.add(c);let l=Qt(.2,r,0,1,-.2,1.3,.8,.9);if(i.add(l),!t.tee)for(let E of[-1,1])i.add(N(Yt.cyl(.012,.012,.18,5),F("#ffffff"),E*.07,.86,.27));let d=[];t.buff&&c.scale.set(1.16,1,.92);for(let E of[-1,1]){let P=new $;P.position.set(E*(t.buff?.42:.37),.98,0);let G=N(Yt.cap(t.buff?.1:.085,.3),t.tee?n:r,0,-.22,0);P.add(G),t.tee&&(P.add(Qt(.13,r,0,-.04,0,1,.9,1)),t.buff&&P.add(Qt(.11,n,0,-.17,.02,1,1.15,1))),P.add(Qt(.085,n,0,-.44,0)),P.rotation.z=E*.12,i.add(P),d.push(P)}let f=new $;f.add(N(Yt.cyl(.3,.52,1.02,18),F("#141418"),0,.55,0)),f.visible=!1,i.add(f);let u=new $;u.position.set(0,1.3,0),i.add(u);let m=Qt(.42,n,0,0,0);u.add(m);let x=new $;u.add(x);let _=[];for(let E of[-1,1]){let P=Qt(.055,"#15151a",E*.14,.02,.38,1,1.15,.6);_.push(P),x.add(P),x.add(Qt(.018,"#ffffff",E*.14+.02,.05,.41,1,1,1,!0)),x.add(Qt(.06,"#ff9aa8",E*.25,-.1,.33,1,.6,.3,!0))}if(t.sleepy)for(let E of[-1,1]){let P=Qt(.07,n,E*.14,.05,.37,1.05,.5,.55);x.add(P)}let g=N(new ke(.05,.013,6,12,Math.PI),F("#5a2a2a"),0,-.14,.395);g.rotation.z=Math.PI,x.add(g),t.glasses&&x.add(ku());let p=new $;p.position.set(0,-.085,.405),x.add(p),a.stacheSlot=p;let v=null;if(t.hair==="curly")v=qx(t.hairColor,t.seed,t.hairOpts),u.add(v);else if(t.hair==="wavy"){v=Yx(t.hairColor,t.seed),u.add(v);for(let E of[-1,1]){let P=N(Yt.box(.15,.045,.04),F(t.hairColor),E*.15,.13,.385);P.rotation.z=E*-.08,x.add(P)}}else if(t.hair==="short"){let E=new Kt(new we(.445,20,12,0,Math.PI*2,0,1.25),F(t.hairColor));E.rotation.x=-.32,E.position.set(0,.02,-.02),u.add(E);let P=Qt(.43,t.hairColor,0,-.06,-.08,1,.9,.9);P.scale.z*=.95,u.add(P),m.position.z=.02;for(let G of[-1,1]){let Y=N(Yt.box(.12,.03,.03),F(t.hairColor),G*.14,.14,.39);Y.rotation.z=G*-.1,x.add(Y)}}if(t.beard==="goatee"){let E=new Kt(new we(.425,20,10,0,Math.PI*2,Math.PI*.58,Math.PI*.36),F(t.stubble||"#9a7660"));E.position.set(0,0,.012),u.add(E);let P=Qt(.1,t.hairColor,0,-.29,.31,1.05,.9,.6);u.add(P);let G=jl("classic");G.scale.set(.85,.8,.8),p.add(G),g.position.z=.425,g.position.y=-.16}else if(t.beard){let E=new Kt(new we(.43,20,12,0,Math.PI*2,Math.PI*.56,Math.PI*.4),F(t.hairColor));E.scale.set(1.02,1.05,1.05),E.position.set(0,.01,.02),u.add(E),g.position.z=.445,g.position.y=-.17;let P=jl("classic");P.scale.set(.9,.9,.9),p.add(P);for(let G of[-1,1])u.add(Qt(.16,t.hairColor,G*.33,-.12,.12,.6,1.2,1))}if(t.ears==="goblin"){for(let E of[-1,1]){let P=N(new Ie(.11,.42,8),n,E*.48,.08,0);P.rotation.z=E*-1.25,u.add(P)}g.scale.set(1.4,1.2,1);for(let E of[-1,1])x.add(N(Yt.box(.04,.05,.02),F("#ffffff"),E*.035,-.12,.41))}else if(t.ears==="cat")for(let E of[-1,1]){let P=N(new Ie(.12,.25,4),F("#f2b5c8"),E*.26,.42,0);P.rotation.z=E*-.35,u.add(P)}let y=new $;y.add(Qt(.5,"#141418",0,.02,-.03));let b=Qt(.37,n,0,-.04,.3,1,1.12,.66);y.add(b),y.add(N(new Ie(.62,.55,20,1,!0),F("#141418",{side:Fe}),0,-.48,-.02)),y.visible=!1,u.add(y);let w=new $;w.position.set(0,.42,0),u.add(w);let M=new $;for(let E of[-1,1])M.add(Qt(.13,"#8a5a3c",E*.47,.06,0,.5,1,1)),M.add(Qt(.08,"#f2b9a0",E*.5,.06,.02,.4,1,1,!0));M.visible=!1,u.add(M);let C=new ta([q(0,.6,-.22),q(0,.45,-.5),q(0,.7,-.75),q(0,1,-.62),q(0,.95,-.45)]),O=N(new So(C,20,.04,6),F("#8a5a3c"));O.visible=!1,i.add(O);let T=new Kt(new $i(.45,20),new ji({color:0,transparent:!0,opacity:.12,depthWrite:!1}));return T.rotation.x=-Math.PI/2,T.position.y=.02,e.add(T),e.scale.setScalar(t.scale),Object.assign(a,{legs:o,arms:d,head:u,face:x,skull:m,hairMesh:v,hijab:y,abaya:f,torso:c,hood:l,hatSlot:w,monkey:M,tail:O,topM:r,shadow:T,mouth:g,eyes:_}),new $l(a,t)}var $l=class{constructor(t,e){this.p=t,this.opt=e,this.obj=t.root,this.t=Math.random()*10,this.mode="idle",this.speed=0,this.idleTimer=0,this.blend=0,this.emote=null,this.emoteT=0,this.lean=0,this.tilt=0,this.sq=0,this.sqv=0,this.blinkT=1+Math.random()*3,this.twist=0}kick(t){this.sqv+=t}setOutfit(t){let e=t==="hijab";this.outfit=t,this.p.hijab.visible=e,this.p.abaya.visible=e,this.p.hairMesh&&(this.p.hairMesh.visible=!e),this.p.skull.visible=!e,this.p.face.position.z=e?.16:0,this.p.face.position.y=e?-.03:0,this.p.torso.visible=!e,this.p.hood.visible=!e;for(let i of this.p.legs)i.children[0].visible=!e;for(let i of this.p.arms)i.children[0].material=e?F("#141418"):this.p.topM;this.p.hatSlot.position.y=e?.5:.42}setHoodie(t){this.p.topM.color.set(t)}setMustache(t){let e=this.p.stacheSlot;for(;e.children.length;)e.remove(e.children[0]);t&&e.add(jl(t))}setHat(t){let e=this.p.hatSlot;for(;e.children.length;)e.remove(e.children[0]);t&&e.add(jx(t))}setMonkey(t){this.p.monkey.visible=t,this.p.tail.visible=t}play(t,e=2){this.emote=t,this.emoteT=e}update(t){this.t+=t;let e=this.p,i=this.t;this.emoteT>0&&(this.emoteT-=t,this.emoteT<=0&&(this.emote=null));let n=this.emote||this.mode,r=Math.min(1,this.speed/6);e.body.position.set(0,0,0),e.body.rotation.set(0,0,0),e.head.rotation.set(0,0,0);let a=0,o=0,c=.12,l=-.12,d=0,f=0,u=0,m=0;if(n==="walk"){let v=Math.sin(i*(8+r*4));d=v*.7*r,f=-d,a=-v*.6*r,o=v*.6*r,e.body.position.y=Math.abs(Math.cos(i*(8+r*4)))*.07*r,e.body.rotation.x=.08*r}else n==="air"?(d=-.5,f=.3,a=-2.4,o=-2.4,c=.4,l=-.4):n==="idle"?(e.body.position.y=Math.sin(i*2)*.012,a=Math.sin(i*1.3)*.04,o=-a,e.head.rotation.y=Math.sin(i*.5)*.15):n==="sit"?(d=-1.45,f=-1.45,e.body.position.y=-.42,e.body.position.z=-.05,a=-.5,o=-.5):n==="hug"?(a=-1.3,o=-1.3,c=.8,l=-.8,e.body.rotation.x=.08,e.head.rotation.z=.25+Math.sin(i*1.5)*.04,e.body.rotation.z=Math.sin(i*1.5)*.04):n==="wave"?(o=-2.8,l=-.3+Math.sin(i*10)*.35):n==="dance"?(e.body.rotation.y=Math.sin(i*6)*.5,e.body.position.y=Math.abs(Math.sin(i*6))*.12,a=-2.6+Math.sin(i*12)*.4,o=-2.6-Math.sin(i*12)*.4,d=Math.sin(i*6)*.3,f=-d):n==="laugh"?(e.body.rotation.x=-.15+Math.sin(i*18)*.05,e.head.rotation.x=-.25,a=-.4,o=-.4,c=.6,l=-.6,e.body.position.y=Math.abs(Math.sin(i*18))*.04):n==="lie"?(e.body.rotation.x=-Math.PI/2,e.body.position.y=.35,e.body.position.z=-.6):n==="hand"?(e.body.rotation.x=Math.PI,e.body.position.y=1.76,e.body.rotation.z=this.tilt,a=-Math.PI,o=-Math.PI,c=-.12,l=.12,d=.15,f=-.15):n==="fallen"?(e.body.rotation.x=-Math.PI/2+.1,e.body.position.y=.3,e.body.position.z=-.4,a=-2.8,o=-2.8):n==="kick"?(e.body.rotation.y=this.spin||0,d=-1.3,a=-1.2,o=1.2,c=1,l=-1):n==="throw"?o=-2.6+Math.min(1,(2-this.emoteT)*4)*2.4:n==="guard"?(e.body.position.y=-.06,d=-.35,f=.3,o=-1.25,l=-.15,a=.3,c=-1.9,e.body.rotation.y=-.5,e.head.rotation.y=.45):n==="lunge"?(e.body.position.y=-.16,e.body.position.z=.25,d=-1.1,f=.85,o=-1.55,l=0,a=.5,c=-1.3,e.body.rotation.y=-.6,e.body.rotation.x=.15,e.head.rotation.y=.5):n==="flex"?(a=-.25,o=-.25,c=-2+Math.sin(i*6)*.08,l=2-Math.sin(i*6)*.08,e.body.position.y=Math.abs(Math.sin(i*4))*.03):n==="lift"?(a=-.2-Math.max(0,Math.sin(i*5))*1.9,o=-.2-Math.max(0,Math.sin(i*5+Math.PI))*1.9,c=.25,l=-.25):n==="ride"&&(d=-1.2,f=-1.2,c=.1,a=-.4,o=-.4);(n==="walk"||n==="idle")&&(e.body.rotation.z=this.lean*.15),n==="walk"&&(e.body.rotation.y=Math.sin(i*(8+r*4))*.1*r,e.head.rotation.y=-e.body.rotation.y*.8,e.head.rotation.x=Math.cos(i*(16+r*8))*.04*r),this.sqv+=(-this.sq*170-this.sqv*13)*Math.min(t,.05),this.sq+=this.sqv*Math.min(t,.05);let x=Math.max(-.35,Math.min(.35,this.sq));e.body.scale.set(1-x*.35,1+x*.5,1-x*.35),e.hairMesh&&(e.hairMesh.position.y=-x*.08+(n==="walk"?Math.abs(Math.sin(i*(8+r*4)))*.025*r:0),e.hairMesh.scale.set(1+x*.06,1-x*.1,1+x*.06)),this.blinkT-=t;let _=this.blinkT<.12&&this.blinkT>0;this.blinkT<=0&&(this.blinkT=2+Math.random()*3.5);let g=this.opt.sleepy?.026:.055*1.15;if(e.eyes)for(let v of e.eyes)v.scale.y=_?.006:g;e.legs[0].rotation.set(d,0,n==="ride"?.5:0),e.legs[1].rotation.set(f,0,n==="ride"?-.5:0);let p=n==="hand"?1.7:1;if(e.arms[0].scale.y=p,e.arms[1].scale.y=p,e.arms[0].rotation.set(a+u,0,c),e.arms[1].rotation.set(o+m,0,l),n==="idle"){if(this.idleTimer+=t,this.idleTimer>7){let v=this.idleTimer-7;e.arms[1].rotation.set(-2.2,0,.6),v>1&&(this.idleTimer=Math.random()*-4)}}else this.idleTimer=0;this.headTilt&&(e.head.rotation.z+=this.headTilt),this.roll&&(e.body.rotation.z+=this.roll),this.armAround&&n==="sit"&&e.arms[0].rotation.set(-.35,0,-1.25),e.shadow.visible=n!=="lie"&&n!=="hand"&&n!=="fallen"}};function Du(){return la({skin:"#cf9a76",hair:"curly",top:"#22305e",seed:11})}function Yn(s={}){return la({skin:"#ebc5a3",hair:"wavy",hairColor:"#14100d",beard:"goatee",stubble:"#a48168",glasses:!1,top:"#25252d",pants:"#2d3446",shoes:"#f2f2f2",tee:!0,buff:!0,sleepy:!0,scale:1.1,seed:3,...s})}function Ds(){return la({skin:"#86c96e",hair:"curly",top:"#2f5a33",pants:"#3b3b2f",ears:"goblin",scale:.55,seed:21,hairOpts:{n:90,back:30}})}function Uu(){let s=new $,t=F("#f2d2b8"),e=F("#e94b4b"),i=F("#2f5bd6");s.add(N(Yt.box(.8,.8,.8),t,0,2.05,0)),s.add(N(Yt.box(.82,.25,.82),F("#2a1d15"),0,2.4,0)),s.add(N(Yt.box(.82,.32,.2),F("#2a1d15"),0,1.78,.32));for(let r of[-1,1])s.add(N(Yt.box(.1,.12,.05),F("#111111"),r*.18,2.1,.41));s.add(N(Yt.box(.9,.95,.5),e,0,1.15,0));let n=[];for(let r of[-1,1]){let a=new $;a.position.set(r*.65,1.55,0),a.add(N(Yt.box(.38,.9,.42),e,0,-.4,0)),s.add(a),n.push(a),s.add(N(Yt.box(.42,.75,.46),i,r*.22,.35,0))}return s.userData.arms=n,s}function jn(s=1,t=!1){let e=new $,i=(d,f,u,m,x,_,g,p)=>{let v=N(t?Yt.sphLo:Yt.sph,typeof f=="string"?F(f):f,u,m,x);return v.scale.set(d*(_??1),d*(g??1),d*(p??1)),v},n=F("#ffd60a"),r=F("#e3242b"),a=i(.42,n,0,.95,0,.85,1.05,.75);e.add(a);for(let d of[-1,1]){e.add(N(Yt.cyl(.05,.05,.6,6),n,d*.14,.35,0));let f=N(Yt.box(.16,.05,.22),r,d*.14,.04,.05);e.add(f);let u=i(.16,n,d*.36,1.05,-.02,.4,.9,.7);u.rotation.z=d*.3,e.add(u)}let o=N(Yt.cyl(.1,.14,.75,10),n,0,1.65,.02);e.add(o);let c=new $;c.position.set(0,2.08,.04),e.add(c),c.add(i(.22,n,0,0,0,1,1.05,1));for(let d of[-1,1])c.add(i(.085,"#ffffff",d*.09,.08,.15)),c.add(i(.04,"#111111",d*.09,.08,.22,1,1,1,!0));for(let d=0;d<3;d++)c.add(i(.07,r,0,.22+(d===1?.05:0),-.06+d*.07,.6,1,1,!0));let l=N(new ke(.08,.035,8,14),r,0,-.05,.2);l.scale.set(1,1.3,1),c.add(l),c.add(i(.06,"#4a0d0d",0,-.05,.19,1,1.3,.4,!0)),c.add(i(.05,r,0,-.2,.15,1,1.4,1,!0));for(let d of[-1,1]){let f=N(new Ie(.08,.16,8),r,d*.08,1.34,.17);f.rotation.z=d*Math.PI/2,e.add(f)}return e.add(i(.04,r,0,1.34,.18,1,1,1,!0)),e.scale.setScalar(s),e.userData.head=c,e.userData.body=a,e}var Nu=new ke(.32,.085,8,16,Math.PI*.75);Nu.userData.shared=!0;function Ou(){let s=new $,t=N(Nu,F("#ffd93b",{emissive:"#5a4a00",emissiveIntensity:.25}));t.rotation.z=Math.PI*.62,s.add(t);let e=Qt(.05,"#5b3b1a",Math.cos(Math.PI*.62)*.32,Math.sin(Math.PI*.62)*.32,0,1,1,1,!0),i=Math.PI*.62+Math.PI*.75,n=Qt(.05,"#5b3b1a",Math.cos(i)*.32,Math.sin(i)*.32,0,1,1,1,!0);return s.add(e,n),s}function Fu(){let s=new $;s.add(N(Yt.cyl(.62,.72,2.3,20),F("#f6f6fb"),0,1.75,0)),s.add(N(new Ie(.62,1.1,20),F("#ff5a6e"),0,3.45,0));let t=N(new ke(.26,.06,8,20),F("#9aa4b8"),0,2.2,.66);s.add(t),s.add(N(new $i(.24,20),F("#7fd0ff",{emissive:"#2a6d99",emissiveIntensity:.6}),0,2.2,.69));for(let n=0;n<3;n++){let r=n/3*Math.PI*2,a=N(Yt.box(.08,.9,.6),F("#ff5a6e"),Math.sin(r)*.75,.75,Math.cos(r)*.75);a.rotation.y=r,s.add(a)}let e=N(new Ie(.42,1.1,14),je("#ffb238",{transparent:!0,opacity:.9}),0,.05,0);e.rotation.x=Math.PI,s.add(e);let i=N(new Ie(.25,.7,12),je("#fff3a0"),0,.15,0);return i.rotation.x=Math.PI,s.add(i),s.userData.flames=[e,i],e.visible=i.visible=!1,s}function Bu(s){let t=new $,e=N(new ke(.22,.035,8,22),F("#c9ccd4"));t.add(e),e.position.y=.55;let i=N(Yt.cyl(.02,.02,.2,5),F("#c9ccd4"),0,.28,0);if(t.add(i),s===0){let n=jn(.16);n.position.y=-.2,t.add(n)}else if(s===1)t.add(N(Yt.box(.7,.28,.05),F("#ffe234"),0,.05,0)),t.add(N(Yt.cyl(.04,.04,.06,8),F("#333333"),-.26,.05,0));else if(s===2){let n=N(new ke(.22,.06,6,18),F("#f08a24"),0,-.05,0);n.scale.set(.6,1.3,1),t.add(n)}else if(s===3){let n=new _r;n.moveTo(0,-.18),n.bezierCurveTo(-.3,.05,-.15,.3,0,.12),n.bezierCurveTo(.15,.3,.3,.05,0,-.18),t.add(N(new aa(n,{depth:.06,bevelEnabled:!1}),F("#1d1d22"),0,.02,-.03))}else{for(let r=0;r<3;r++){let a=N(Yt.box(.07,.38,.02),F("#d8d8de"),-.12+r*.12,.05,0);a.rotation.z=-.3+r*.3,t.add(a)}let n=N(Yt.cyl(.17,.17,.08,20),F("#1d1d22"),.2,-.12,.05);n.rotation.x=Math.PI/2,t.add(n)}return t}function Hu(){let s=new $;s.add(Qt(.22,new De({color:"#7fd8ff",transparent:!0,opacity:.85,emissive:"#1d5b7a",emissiveIntensity:.5}),0,0,0));let t=N(new ke(.22,.03,6,20),F("#ffcc33"));return t.rotation.x=Math.PI/2,s.add(t),s.add(Qt(.06,"#fff6b0",0,0,.22,1,1,.5,!0)),s}function Jl(s){let t=new $,e=(i,n,r=.12,a=.06)=>{for(let o of[-1,1])t.add(Qt(a,"#111",o*r,i,n)),t.add(Qt(a*.35,"#fff",o*r+a*.3,i+a*.3,n+a*.7,1,1,1,!0))};if(s==="squawko"){let i=jn(.42);t.add(i),t.userData.anim="waddle"}else if(s==="specs"){t.add(Qt(.42,"#8b6b52",0,.55,0,1,1.15,.95)),t.add(Qt(.3,"#e6cfa8",0,.45,.17,1,1.1,.6));for(let r of[-1,1]){t.add(Qt(.13,"#ffffff",r*.15,.75,.33)),t.add(Qt(.07,"#111",r*.15,.75,.43,1,1,.6,!0));let a=N(new Ie(.07,.22,6),F("#6e533f"),r*.22,1.05,.05);a.rotation.z=r*-.4,t.add(a);let o=Qt(.2,"#7a5c45",r*.4,.55,0,.35,.9,.8);t.add(o)}let i=ku("#d4a73a",.15,.47);i.position.y=.73,i.scale.setScalar(1.2),t.add(i);let n=N(new Ie(.05,.13,6),F("#f0a030"),0,.62,.42);n.rotation.x=Math.PI/2,t.add(n),t.userData.anim="hop"}else if(s==="curlee"){let i=ae(5),n=new En(Yt.sphLo,F("#221a18"),60),r=new pe;for(let a=0;a<60;a++){let o=q(i()-.5,i()-.5,i()-.5).normalize().multiplyScalar(.5);o.y*=.7,o.z*=1.25;let c=.17+i()*.08;r.compose(o.add(q(0,.75,0)),new hi,q(c,c,c)),n.setMatrixAt(a,r)}t.add(n),t.add(Qt(.24,"#f1e3cc",0,.85,.62,.85,1,.9)),e(.92,.8,.1,.045);for(let a of[-1,1]){let o=Qt(.12,"#f1e3cc",a*.25,.95,.55,.4,.8,1);o.rotation.z=a*.6,t.add(o)}for(let[a,o]of[[-.25,.35],[.25,.35],[-.25,-.35],[.25,-.35]])t.add(N(Yt.cyl(.06,.06,.45,6),F("#1a1a1a"),a,.22,o));t.userData.anim="waddle"}else if(s==="kickbun"){t.add(Qt(.36,"#fbfbfb",0,.42,0,1,.95,1.05)),t.add(Qt(.26,"#fbfbfb",0,.88,.12));for(let n of[-1,1]){let r=N(Yt.cap(.07,.35),F("#fbfbfb"),n*.11,1.28,.05);r.rotation.z=n*-.18,t.add(r),t.add(Qt(.04,"#ffb3c6",n*.11,1.26,.11,1,3.2,.4,!0))}let i=N(new ke(.26,.035,6,18),F("#e3242b"),0,1,.12);i.rotation.x=Math.PI/2-.2,t.add(i),e(.92,.35,.1,.045),t.add(Qt(.03,"#ff8fab",0,.84,.38,1,.8,1,!0)),t.userData.anim="hop"}else if(s==="bloop"){let i=Qt(.5,new De({color:"#ff7eb6",transparent:!0,opacity:.8,emissive:"#7a1d4a",emissiveIntensity:.3}),0,.45,0,1,.9,1);t.add(i),e(.55,.42,.15,.06),t.add(Qt(.12,"#ffd0e6",-.2,.75,.25,1,.6,.6,!0)),t.userData.anim="bounce",t.userData.jelly=i}else if(s==="nanaboo"){let i=N(new ke(.4,.2,10,18,Math.PI*.8),F("#ffd93b"),0,.55,0);i.rotation.y=Math.PI/2,i.rotation.x=Math.PI*.1,t.add(i),t.add(Qt(.26,"#ffd93b",0,.85,.42));for(let n of[-1,1]){let r=Qt(.13,"#8a5a2b",n*.24,.85,.38,.5,1.2,.8);r.rotation.z=n*.4,t.add(r)}e(.92,.64,.1,.045),t.add(Qt(.05,"#3b2414",0,.82,.68,1,.8,1,!0));for(let[n,r]of[[-.15,.25],[.15,.25],[-.15,-.25],[.15,-.25]])t.add(N(Yt.cyl(.06,.06,.3,6),F("#e8c22e"),n,.15,r));t.userData.anim="waddle"}return t}function Sr(s="#ff5d8f",t=.3){let e=new _r;e.moveTo(0,-1),e.bezierCurveTo(-1.6,.1,-.8,1.3,0,.55),e.bezierCurveTo(.8,1.3,1.6,.1,0,-1);let i=new aa(e,{depth:.35,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2});i.center();let n=new Kt(i,F(s,{emissive:s,emissiveIntensity:.25}));return n.scale.setScalar(t),n}var zu=["29092003","2992003"],Kl=["Nope. Try again, monkey.","Hint: it's someone's birthday.","Hint: it's Moha's birthday.","Hint: the year is 2003.","hehe you forgot his birthday??","*goblin slow clap*"],Gu={note:"Heyyy shawtyy. You got the password right (finally). Yes, I know your birthday was yesterday. Good things take time. I hid our memories on 7 planets. Collect them all and come find me. - Moha"},Us=[{id:"moon",name:"Tiny Moon",short:"Moon",color:"#c9c3d9"},{id:"hello",name:"Planet Hello",short:"Hello",color:"#b9a6f2",memory:"Where it started"},{id:"vc",name:"Planet VC",short:"VC",color:"#8fb3d9",memory:"The night you cried in VC"},{id:"lol",name:"Planet LOL",short:"LOL",color:"#ffc94d",memory:"Laughing together"},{id:"blocks",name:"Planet Blocks",short:"Blocks",color:"#ff6b6b",memory:"The Roblox days"},{id:"pals",name:"Planet Pals",short:"Pals",color:"#79c96b",memory:"The Palworld days"},{id:"squeak",name:"Planet Squeak",short:"Squeak",color:"#ffd400",memory:"The gifts I kept"},{id:"paper",name:"Planet Paper",short:"Paper",color:"#f3e6c8",memory:"Your letter"},{id:"box",name:"The White Box",short:"Box",color:"#ffb38a",memory:"Happy birthday"}],No={hello:[["bubbles","Pop 5 chat bubbles",!0],["dots","Catch the typing dots"],["rain","Catch 10 emoji in the emoji rain"],["mail","Open the friend request mailbox"],["secret","Find the secret"]],vc:[["bars","Collect 5 signal bars"],["call","Answer Moha's call",!0],["flowers","Pick 10 flowers for a bouquet"],["booth","Find the longest call"],["secret","Find the secret"]],lol:[["meter","Fill the laugh meter",!0],["fence","Beat Moha in a fencing duel"],["gym","Visit Moha's gym corner"],["kick","Help Moha land the spinning kick"],["hand","Try the handstand challenge"],["jokes","Get 3 jokes from the joke machine"],["bounce","Bounce 10 times on the mushrooms"],["secret","Find the secret"]],blocks:[["top","Reach the top of the course",!0],["coins","Collect all 10 coins"],["dance","Dance at the top"],["secret","Find the secret"]],pals:[["six","Catch all 6 creatures",!0],["feed","Feed a creature a banana"],["camp","Build the camp"],["goblin","Catch Goblin Lamoyte"],["ride","Ride Curlee"],["secret","Find the secret"]],squeak:[["keys","Find 5 keychains",!0],["choir","Play Happy Birthday on the chicken choir"],["strike","Bowl a strike"],["statue","Climb the giant chicken"],["shop","Buy something at the banana shop"],["secret","Find the secret"]],paper:[["pages","Catch the 8 pages of your letter",!0],["plane","Fly the paper plane through 6 rings"],["hearts","Fold 3 paper hearts"],["secret","Find the secret"]]},Tn={arrive:"this place feels... familiar.",bubbles:["heyy","wyd","lmaooo","ur so random","gn"],dots:{title:"Moha is typing...",text:"ok this is random but ur actually so fun to talk to"},mail:{title:"Friends... to more",quote:"I never expected we'd go from friends to more than that.",reply:"Me neither. Best plot twist ever."},secret:"Moha is online",memory:{title:"Where it started",text:"It started with normal chats. Nothing special. Then every day I was waiting for your next message."}},Zi={arrive:"why is it only raining on ME??",noSignal:"No signal. Find the signal bars.",call:["hey... I'm here.","take your time. I'm not going anywhere.","we don't even know each other that well yet...","but I want you to be okay."],card:{title:"The night in VC",quote:"I'll never forget the time you comforted me while I was crying in VC.",reply:"We barely knew each other, but I already wanted you to be okay."},sun:"oh... the sun came out.",booths:["2h 14m","4h 32m","6h 10m"],longest:{title:"The longest call",text:"6 hours and 10 minutes. Who fell asleep first? (it was you)"},secret:"zzz... someone fell asleep on call again",memory:{title:"The night you cried in VC",text:"You don't have to be okay all the time. I'll always pick up."}},Ue={arrive:"why are the clouds laughing",kickStart:"ok ok watch this. spinning kick. first try.",kickFail:["...that was a warm-up.","the floor moved.","one more. ONE more.","ok the wind got me","I'm just getting started"],kickWin:"DID YOU SEE THAT??",handStart:"ok together. 3... 2... 1...",handEnd:["ok that hurt.","why are you laughing","why am I laughing"],handSneeze:"a-a-ACHOO",handCard:{title:"The handstand",quote:"we both ended up falling and kinda hurting ourselves, really funny too.",reply:"Still the funniest fail of my life."},kickCard:{title:"The spinning kick",quote:"remember that one time you were tryna learn that spinning kick in VC, that was genuinely goofy and funny",reply:"For the record, it was a GOOD kick. Almost."},jokes:["The spinning kick is still undefeated. 0 wins, 47 losses.","Fun fact: Moha has never won an argument against Lamoyte. Not once.","Warning: this planet may contain one (1) goblin.","Lamoyte's laugh: 10/10. Would make a fool of myself again.","The floor is not lava. Unless you are on Planet Blocks. Then it is.","Monkey see, monkey do, monkey steals my hoodie too."],full:"Most of my favorite memories are just us laughing. Like this.",fenceStart:"ok fencing champ. go easy on me, I only do gym",fenceWin:"ok ok, you're the fencer. I just lift heavy things.",fenceHit:["AAA","how is she so fast","that tickled","unfair, you train for this","my gym gains cannot save me"],fenceMiss:["gym power","beginner luck","did you see that?!"],gym:["light weight!","this rep is for you","fencing who? gym is life","look at these arms","one more... ONE more"],gymHer:"Lamoyte lifts the tiny pink dumbbell. Moha cheers like she broke a world record.",memory:{title:"Laughing together",text:"Most of my favorite memories are just us laughing at nothing until we cannot breathe."}},$n={arrive:"is the floor... lava?",cheer:["you got this, monkey.","don't look down.","ok you fell. it's fine. I fell 40 times making this.","almost there!!"],shortcut:"a SHORTCUT? cheater.",top:"Obby Queen!",memory:{title:"The Roblox days",text:"Hours of Roblox with you, laughing at nothing. Best hours."}},rn={arrive:"so many cute little guys",creatures:{squawko:["Squawko","Screams at everything. Has no reason to."],specs:["Specs","Pushes up its glasses when it thinks. Looks familiar."],curlee:["Curlee","The curliest wool in the galaxy. Do not touch the hair."],kickbun:["Kickbun","Tries a spinning kick every 5 minutes. Has never landed one."],bloop:["Bloop","Bounces when happy. Is always happy."],nanaboo:["Nanaboo","Smells like bananas. Loves monkeys."],goblin:["Goblin Lamoyte","Extremely rare. Steals snacks. Cute anyway."],moha:["Wild Moha","Follows Lamoyte everywhere. Cannot be released."]},goblinAppear:"A wild Goblin Lamoyte appeared!",memory:{title:"The Palworld days",text:"Palworld nights with you were the best nights."}},ha={arrive:"is that... screaming?",keychains:["Still on my keys. Every single day.","You gave me this one. I never take it off.","My keys are basically a shrine to you now.","This one jingles every time I walk. I think of you every time.","All of them. Still here. Still mine."],choir:"Happy Birthday... performed by chickens.",memory:{title:"The gifts I kept",text:"I kept everything you ever gave me. Even the screaming chicken. Especially the screaming chicken."}},us={arrive:"wait... I know this handwriting.",pages:[["Heyyy Shawtyy","Heyyy Lamoyte."],["The past 2 months really changed how we see eachother","And it kept changing, in the best way."],["You REALLY mean alot to me","You REALLY REALLY mean a lot to me too."],["I'll never forget the time you comforted me while I was crying in VC","I'd do it again, every single time."],["remember that one time you were tryna learn that spinning kick","Still haven't landed it. One day."],["we both ended up falling and kinda hurting ourselves","10/10 fall. Would fall with you again."],["I love spending time with you and I'll never get bored of that","Me neither. Not even a little."],["I hope things do work out for us, and end up together","That's still the plan."]],secret:["I Love youuu. - Lamooya","I love you more. - Moha"],memory:{title:"Your letter",text:"I still read your letter. A lot."}},mn={arrive:"where is he...",box:"HAPPY BIRTHDAY LAMOYTE",moha:["Heyyy shawtyy. You found me.","Happy birthday, monkey.","(yes, I know it's a day late.)"],flowers:"...are those for me?",hug:"Hold to hug",after:"come. I saved us a spot on the beach.",letter:["Happy birthday, Lamoyte.","I know I'm a day late. I wanted this to be perfect for you.","It started with normal chats. Then calls that lasted for hours.","Then games, and laughing until we couldn't breathe.","I still remember the night you cried in VC. That's when I knew I always want to be there for you.","You make my worst days lighter and my good days even better.","I still have every gift you gave me. The chicken. The keychains. The white box.","And I still read your letter. More than you think.","You're the funniest, sweetest, most beautiful person I know.","You'd beat me in a fencing match. I'd beat you in the gym. Perfect team.","Thank you for choosing me, every single day.","I hope this year gives you everything you deserve, and more.","And I hope I get to sit next to you for every sunset after this one.","I love you so much, monkey. (yes, and goblin too)","Forever yours, Moha"],wish:"Make a wish"},Vu=["hehe","mine now","banana tax","you'll never catch me","goblin mode activated","hehehe"],Oo=[["shawty","Shawty","Open the gift with the right password"],["monkey","Certified Monkey","Use Monkey Mode 5 times"],["goblin","Goblin Hunter","Catch Goblin Lamoyte on Planet Pals"],["faller","Professional Faller","Fall 20 times anywhere"],["kungfu","Kung Fu Moha","Help Moha land the spinning kick"],["choir","Chicken Choir Director","Play Happy Birthday on the chickens"],["collector","Collector","Find all 5 keychains"],["letters","Letter Keeper","Catch all 8 letter pages"],["bananas","Banana Millionaire","Find all 100 bananas"],["mustache","Mustache Queen","Wear the mustache on every planet"],["found","Found You","Hug Moha"],["stars","Until the Stars","Stay on the bench until the sky is fully dark"]],Ns=[["hat_party","Party hat",5,"hat"],["hat_crown_pink","Pink crown",8,"hat"],["hat_chicken","Rubber chicken hat",10,"hat"],["hat_fencing","Fencing mask",8,"hat"],["stache_handlebar","Handlebar mustache",6,"stache"],["stache_curly","Curly mustache",6,"stache"],["stache_boss","Big boss mustache",10,"stache"],["hoodie_pink","Pink hoodie",5,"hoodie"],["hoodie_purple","Purple hoodie",5,"hoodie"],["hoodie_mint","Mint hoodie",5,"hoodie"],["hoodie_yellow","Yellow hoodie",5,"hoodie"],["trail","Sparkle trail",12,"trail"]],Ql=["Made with love by Moha","For Lamoyte, on her birthday","",'Music: "Escape - Beautiful Chill Music Mix"','Sound effects: "Oculus Audio Pack 01" by Oculus VR, LLC (CC BY 4.0), SFX Kit by Wyzowl (CC0), Meta Piano (CC0)'];var da="lamoyte-journey-v1",th=()=>({v:1,started:!1,unlocked:0,current:0,done:{},checks:{},bananas:0,found:{},totalFound:0,monkey:0,monkeyUses:0,ach:{},owned:{},equip:{hat:null,stache:"classic",hoodie:"#22305e",outfit:"hoodie",trail:!1},stats:{falls:0,chickens:0,creatures:0,jumps:0,time:0,laughs:0},flowers:0,pals:{},stacheOn:{},lol:0,keys:[],pages:[],hearts:0,camp:0,petGoblin:!1,coins:[],finale:!1,bars:[],vcCall:!1,booths:[],secrets:{}});function ju(){try{let s=JSON.parse(localStorage.getItem(da));if(s&&s.v===1)return Object.assign(th(),s)}catch{}return th()}var h={state:th(),planets:{},planet:null,idx:0,R:18,entities:[],platforms:[],solids:[],particles:[],cards:Promise.resolve(),locked:!1,cam:null,time:0,lastProgress:0,monkeyT:0,riding:null};window.__G=h;function Ot(){try{localStorage.setItem(da,JSON.stringify(h.state))}catch{}}function $x(s,t){if(!s.length)return;t.updateMatrixWorld(!0);let e=new pe().copy(t.matrixWorld).invert(),i=new Map,n=[];for(let r of s)r.updateMatrixWorld(!0),r.traverse(a=>{a.isMesh&&!a.isInstancedMesh&&a.material&&!Array.isArray(a.material)&&a.geometry.attributes.position?(i.has(a.material.uuid)||i.set(a.material.uuid,{mat:a.material,list:[]}),i.get(a.material.uuid).list.push(a)):(a.isSprite||a.isInstancedMesh||a.isPoints||a.isLine)&&n.push(a)});for(let r of n){let a=new pe().multiplyMatrices(e,r.matrixWorld);r.removeFromParent(),a.decompose(r.position,r.quaternion,r.scale),t.add(r)}for(let{mat:r,list:a}of i.values()){let o=[],c=0;for(let x of a){let _=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone();_.applyMatrix4(new pe().multiplyMatrices(e,x.matrixWorld)),_.attributes.normal||_.computeVertexNormals(),o.push(_),c+=_.attributes.position.count}let l=new Float32Array(c*3),d=new Float32Array(c*3),f=0;for(let x of o)l.set(x.attributes.position.array,f*3),d.set(x.attributes.normal.array,f*3),f+=x.attributes.position.count,x.dispose();let u=new Te;u.setAttribute("position",new Ge(l,3)),u.setAttribute("normal",new Ge(d,3)),u.computeBoundingSphere();let m=new Kt(u,r);m.castShadow=!0,m.receiveShadow=!0,m.userData.merged=!0,t.add(m)}for(let r of s)r.removeFromParent(),r.traverse(a=>{a.geometry&&!a.geometry.userData.shared&&!a.isInstancedMesh&&a.geometry.dispose()})}var Tr=class{constructor(t,e,i){t.updateMatrixWorld(!0);let n=new pe().copy(t.matrixWorld).invert(),r=new Map;t.traverse(a=>{a.isMesh&&!a.isInstancedMesh&&(r.has(a.material.uuid)||r.set(a.material.uuid,{mat:a.material,list:[]}),r.get(a.material.uuid).list.push(a))}),this.meshes=[];for(let{mat:a,list:o}of r.values()){let c=[],l=0;for(let _ of o){let g=_.geometry.index?_.geometry.toNonIndexed():_.geometry.clone();g.applyMatrix4(new pe().multiplyMatrices(n,_.matrixWorld)),c.push(g),l+=g.attributes.position.count}let d=new Float32Array(l*3),f=new Float32Array(l*3),u=0;for(let _ of c)d.set(_.attributes.position.array,u*3),f.set(_.attributes.normal.array,u*3),u+=_.attributes.position.count,_.dispose();let m=new Te;m.setAttribute("position",new Ge(d,3)),m.setAttribute("normal",new Ge(f,3));let x=new En(m,a,e);x.instanceMatrix.setUsage(lu),x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1,i.add(x),this.meshes.push(x)}this.count=e}set(t,e){e.updateMatrix();for(let i of this.meshes)i.setMatrixAt(t,e.matrix)}commit(){for(let t of this.meshes)t.instanceMatrix.needsUpdate=!0}};function $u(s){let t=new Jr({canvas:s,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setSize(window.innerWidth,window.innerHeight,!1),t.shadowMap.enabled=!0,t.shadowMap.type=Nl,h.renderer=t,h.pixelRatio=Math.min(window.devicePixelRatio||1,2);let e=new mo;h.scene=e;let i=new Hi(58,window.innerWidth/window.innerHeight,.1,4e3);h.camera=i,i.userData.right=q(1,0,0),h.hemi=new Ao("#ffffff","#6a5a8a",1.6),e.add(h.hemi),h.sun=new Ro("#fff4e0",2),h.sun.castShadow=!0,h.sun.shadow.mapSize.set(1024,1024);let n=h.sun.shadow.camera;n.left=-15,n.right=15,n.top=15,n.bottom=-15,n.near=1,n.far=45,h.sun.shadow.bias=-8e-4,h.sun.shadow.normalBias=.035,h.sun.shadow.radius=3,e.add(h.sun,h.sun.target),h.skyMat=new un({side:Li,depthWrite:!1,uniforms:{top:{value:new Ut("#141a4a")},bot:{value:new Ut("#2b1d55")},mid:{value:new Ut("#2b1d55")},horizon:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bot; uniform vec3 mid; uniform float horizon; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > horizon ? mix(mid, top, smoothstep(horizon, 0.6, h)) : mix(mid, bot, smoothstep(horizon, -0.5, h)); gl_FragColor = vec4(c,1.0); }"}),h.sky=new Kt(new we(1500,32,16),h.skyMat),h.sky.renderOrder=-10,e.add(h.sky);let r=new Te,a=1400,o=new Float32Array(a*3),c=new Float32Array(a*3),l=ae(99);for(let u=0;u<a;u++){let m=q(l()*2-1,l()*2-1,l()*2-1).normalize().multiplyScalar(1300);o.set([m.x,m.y,m.z],u*3);let x=new Ut().setHSL(.6+l()*.3,.5,.75+l()*.25);c.set([x.r,x.g,x.b],u*3)}r.setAttribute("position",new Ge(o,3)),r.setAttribute("color",new Ge(c,3)),h.stars=new gr(r,new Rs({size:3,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1})),e.add(h.stars),h.backdrop=new $,Us.forEach((u,m)=>{if(m===0)return;let x=N(new we(7+m%3*3,20,14),new De({color:u.color,emissive:u.color,emissiveIntensity:.35})),_=m*.8;x.position.set(Math.cos(_)*900,250+Math.sin(m*1.7)*200,Math.sin(_)*900),x.userData.idx=m,h.backdrop.add(x)}),e.add(h.backdrop),h.rig=Du(),e.add(h.rig.obj),h.rig.obj.traverse(u=>{u.isMesh&&!u.material.transparent&&(u.castShadow=!0)}),h.player={dir:q(0,1,0),h:0,vy:0,vel:q(),facing:q(0,0,1),grounded:!0,coyote:0,jumpBuf:0,stepAcc:0,plat:null,peak:0},h.camFwd=q(0,0,1);let d=new $,f=N(new Ie(.28,.7,12),je("#ff5d8f"));f.rotation.x=Math.PI/2,d.add(f),d.visible=!1,e.add(d),h.arrow=d,h.ring=new Kt(new br(.85,1.05,40),new ji({color:"#ff5d8f",transparent:!0,opacity:.7,depthWrite:!1,side:Fe})),h.ring.visible=!1,e.add(h.ring),window.addEventListener("resize",Wu),Wu()}function Fo(s,t){h.pixelRatio=s,h.renderer.setPixelRatio(s),h.renderer.setSize(window.innerWidth,window.innerHeight,!1),t!==void 0&&h.renderer.shadowMap.enabled!==t&&(h.renderer.shadowMap.enabled=t,h.sun.castShadow=t,h.scene.traverse(e=>{e.material&&[].concat(e.material).forEach(i=>i.needsUpdate=!0)}),h.rig.p.shadow.visible=!t)}function Wu(){let s=window.innerWidth,t=window.innerHeight;h.renderer.setSize(s,t,!1),h.camera.aspect=s/t,h.camera.fov=s<t?66:56,h.baseFov=h.camera.fov,h.camera.updateProjectionMatrix()}function Gi(s,t,e,i=0){h.skyMat.uniforms.top.value.set(s),h.skyMat.uniforms.mid.value.set(t),h.skyMat.uniforms.bot.value.set(e),h.skyMat.uniforms.horizon.value=i}function Ar(){let s=h.state.equip;h.rig.setOutfit(s.outfit),h.rig.setHoodie(s.hoodie),h.rig.setHat(h.stacheOn&&!s.hat?"hat_redcap":s.hat),h.rig.setMustache(h.stacheOn?s.stache:null)}var ci=class{constructor(t){this.idx=t,this.meta=Us[t],this.id=this.meta.id,this.R=18,this.g=new $,this.spawn={dir:q(0,1,0),facing:q(0,0,1)},this.ambience=[],this.music="music_a",this.surface="grass",this.goalText="",this.statics=[],this.space=!1}stat(t){return this.statics.push(t),t}later(t,e){setTimeout(()=>{h.planet===this&&!h.locked&&t()},e)}addGround(t,e=1,i=14,n={}){let r=new hs(this.R,i),a=[],o=ae(e),c=[];for(let u=0;u<26;u++)c.push([q(o()*2-1,o()*2-1,o()*2-1).normalize(),.2+o()*.35,Math.floor(o()*t.length)]);let l=r.attributes.position,d=new Ut;for(let u=0;u<l.count;u++){let m=q(l.getX(u),l.getY(u),l.getZ(u)).normalize(),x=0;for(let[g,p,v]of c)m.angleTo(g)<p&&(x=v);d.set(t[x]);let _=Math.sin(m.x*9+e)*Math.sin(m.y*7)*Math.sin(m.z*8)*.05;d.offsetHSL(0,0,_),n.paint&&n.paint(m,d),a.push(d.r,d.g,d.b)}r.setAttribute("color",new ne(a,3));let f=new Kt(r,new De({vertexColors:!0}));return this.g.add(f),this.ground=f,f}put(t,e,i=0,n=0){return zt(t,e,this.R,i,n),this.g.add(t),t}scatter(t,e,i,{avoid:n=[],minLat:r=-90,maxLat:a=90,solid:o=0,h:c=0,occ:l=0,keep:d=!1}={}){let f=ae(i),u=[],m=0;for(;u.length<e&&m++<e*30;){let x=r+f()*(a-r),_=f()*360,g=nt(x,_);if(n.some(([v,y])=>oe(g,v,this.R)<y))continue;let p=t(f,u.length);this.put(p,g,c,f()*Math.PI*2),o&&h.solids.push({dir:g,r:o*p.scale.x,top:2*p.scale.y,occ:l?l*p.scale.x:0,occTop:l?3.2*p.scale.y:0}),d||this.statics.push(p),u.push({obj:p,dir:g})}return u}surfaceType(){return this.surface}build(){}enter(){}update(){}hint(){return null}onEmote(){}dispose(){}};function Ht(s){let t=Object.assign({h:0,r:1,alive:!0,yaw:0,t:Math.random()*10},s);return t.obj&&!t.noPlace&&zt(t.obj,t.dir,h.R,t.h+(t.bob,0),t.yaw),t.obj&&!t.obj.parent&&h.planet.g.add(t.obj),h.entities.push(t),t}function We(s){s.alive=!1,s.obj&&s.obj.parent&&s.obj.parent.remove(s.obj)}function Re(s){return s.dir.clone().multiplyScalar(h.R+s.h)}function wi(){return h.player.dir.clone().multiplyScalar(h.R+h.player.h)}function ki(s){let t=Object.assign({r:1.2,top:1,thick:.8,active:!0,type:"hard"},s);return h.platforms.push(t),t}function li(){h.lastProgress=h.time,h.arrow.visible=!1}function jt(s,t=!1){let e=h.planet.id,i=h.state.checks[e]=h.state.checks[e]||{};if(i[s])return!1;i[s]=!0,Ot(),li();let n=(No[e]||[]).find(r=>r[0]===s);return n&&!t&&(Rt("Done: "+n[1],"gold",3e3),L.play("badge",{vol:.7,important:!0})),Ze(),!0}function Ne(s,t=h.planet.id){return!!(h.state.checks[t]&&h.state.checks[t][s])}function mi(s){if(h.state.ach[s])return;h.state.ach[s]=!0,Ot();let t=Oo.find(e=>e[0]===s);t&&setTimeout(()=>{Rt("Achievement: "+t[1],"pink",3400),L.play("levelup",{vol:.8,important:!0}),h.planet&&te(wi().addScaledVector(h.player.dir,2),{count:24,kind:"spark",colors:["#ff5d8f","#ffd93b","#ffffff"]})},400)}function Ze(){let s=h.planet;if(!s)return;let t=No[s.id]||[],e=t.filter(i=>Ne(i[0])).length;Pu({title:s.meta.name,goal:s.goalText||"",prog:t.length?e/t.length:0}),Lu(h.state.bananas),Iu(h.state.monkey,h.state.monkey>=10&&h.monkeyT<=0)}function ii(s){return h.cards=h.cards.then(()=>Cu(s)),h.cards}function Di(s,t=2600){let e=h.planet;setTimeout(()=>{!h.locked&&h.planet===e&&It(h.rig.obj,s,{pitch:1.25,dur:2.2})},t)}function eh(){if(!h.state.petGoblin||h.planet.noPet)return;let s=Ds(),t=gt(h.player.dir,Wt(h.player.dir),2,h.R),e=Wt(t),i=Ht({obj:s.obj,dir:t,h:0,r:0,kind:"pet"}),n=12;i.update=r=>{let a=h.player,o=oe(i.dir,a.dir,h.R);n-=r;let c=null;if(h.arrow.visible&&h.planet.hint()?c=gt(a.dir,qt(a.dir,h.planet.hint()),2.2,h.R):o>2.4&&(c=a.dir),c&&oe(i.dir,c,h.R)>.8){let l=qt(i.dir,c),d=o>8?9:5.5;i.dir.copy(gt(i.dir,l,Math.min(d*r,oe(i.dir,c,h.R)),h.R)),e.lerp(l,pi(8,r)).normalize(),s.mode="walk",s.speed=d}else s.mode="idle",e.lerp(qt(i.dir,a.dir),pi(4,r)).normalize();o>25&&i.dir.copy(gt(a.dir,Wt(a.dir),2,h.R)),n<0&&(n=Ct(18,30),h.locked||It(s.obj,Ae(["hehe","snack?","I found a banana once","goblin approved","this way maybe","love u"]),{pitch:1.8,dur:1.4,height:2})),zt(i.obj,i.dir,h.R,0),Me(i.obj,i.dir,e),s.update(r)},h.pet=i}function Ce(){return!!h.state.done[h.planet.id]}function be(){let s=h.planet.id;return h.state.bag=h.state.bag||{},h.state.bag[s]=h.state.bag[s]||{}}async function Vi(s){let t=h.planet.id;h.state.done[t]||(h.state.done[t]=!0,h.state.unlocked=Math.max(h.state.unlocked,h.idx+1),Ot(),L.play("victory",{important:!0}),te(wi().add(h.player.dir.clone().multiplyScalar(2)),{count:50,kind:"confetti"}),await ge(900),s&&await ii({kicker:"Memory unlocked",title:s.title,text:s.text,photo:Qe[t]}),Ei(h.planet.rocketDir?h.planet.rocketDir():void 0),Rt("The rocket is ready! Keep exploring, or fly on.","gold",4200))}function Wi(s){let t=h.planet.id,e=new Set(h.state.found[t]||[]);s.forEach(([i,n=.9],r)=>{if(e.has(r))return;let a=Ou();Ht({obj:a,dir:i,h:n,r:1.05,bob:!0,spin:!0,kind:"banana",idx:r,touch:o=>Zx(o)})})}function Zx(s){let t=h.planet.id;(h.state.found[t]=h.state.found[t]||[]).push(s.idx),h.state.totalFound++,h.state.bananas++,h.monkeyT<=0&&(h.state.monkey=Math.min(10,h.state.monkey+1)),L.play("banana",{rate:1+Math.min(.5,(h.streak||0)*.06),jitter:.02}),h.streak=h.streakT>0?(h.streak||0)+1:0,h.streakT=2.5,te(Re(s),{count:10,kind:"spark",colors:["#ffd93b","#fff6b0"]}),Qx("+1",Re(s).addScaledVector(s.dir,.6),s.dir,"#fff6b0","#c99a00"),We(s),h.state.monkey>=10&&h.monkeyT<=0&&!h.monkeyToldReady&&(h.monkeyToldReady=!0,Rt("Monkey Mode ready! Tap GO","gold")),h.state.totalFound>=100&&mi("bananas"),Ot(),Ze()}function Bo(s){return h.state.bananas<s?!1:(h.state.bananas-=s,Ot(),Ze(),!0)}function ih(){h.state.monkey<10||h.monkeyT>0||(h.state.monkey=0,h.monkeyT=15,h.monkeyToldReady=!1,h.state.monkeyUses++,h.state.monkeyUses>=5&&mi("monkey"),h.rig.setMonkey(!0),L.play("powerup",{important:!0}),te(wi(),{count:24,kind:"spark",colors:["#c58a5a","#ffd93b"]}),Rt("MONKEY MODE! Super jumps for 15s","gold"),Ot(),Ze())}var Jx=new di(.16,.1),Kx=new we(1,8,6);function fs(s,t,e=6,i=.25,n="#ffffff"){for(let r=0;r<e;r++){let a=new Kt(Kx,new ji({color:n,transparent:!0,opacity:.55,depthWrite:!1})),o=Wt(t).applyAxisAngle(t,r/e*6.28+Ct(-.3,.3));a.position.copy(s).addScaledVector(o,Ct(.1,.35)).addScaledVector(t,.1),a.scale.setScalar(i*Ct(.6,1)),h.scene.add(a),h.particles.push({m:a,v:o.multiplyScalar(Ct(1.2,2.4)).addScaledVector(t,Ct(.3,1)),life:Ct(.45,.75),t:0,kind:"dust",up:t,spin:q(),s0:a.scale.x})}}function Qx(s,t,e,i="#ffffff",n="#ff5d8f"){let r=Ee(s,{color:i,font:'800 64px "Baloo 2", sans-serif',pad:8,stroke:n,strokeW:10,scale:.55});r.position.copy(t),h.scene.add(r),h.particles.push({m:r,v:e.clone().multiplyScalar(1.6),life:.9,t:0,kind:"text",up:e,spin:q()})}function Zu(s){h.shakeA=Math.max(h.shakeA||0,s)}var t_=new vr(.08);function te(s,{count:t=20,kind:e="spark",colors:i=["#ff5d8f","#ffd93b","#5fd3b0","#7fd0ff","#b38bff"],speed:n=5,life:r=1.4,up:a=null}={}){let o=a||s.clone().normalize();for(let c=0;c<t;c++){let l;e==="heart"?l=Sr(Ae(["#ff5d8f","#ff8fb5","#ff3d6e"]),.12):l=new Kt(e==="confetti"?Jx:t_,je(Ae(i),{side:Fe,transparent:!0})),l.position.copy(s);let d=q(Ct(-1,1),Ct(-1,1),Ct(-1,1)).normalize().multiplyScalar(n*Ct(.4,1)).add(o.clone().multiplyScalar(n*(e==="heart"?.3:.8)));e==="heart"&&d.multiplyScalar(.35),h.scene.add(l),h.particles.push({m:l,v:d,life:r*Ct(.7,1.2),t:0,kind:e,up:o,spin:q(Ct(-8,8),Ct(-8,8),Ct(-8,8))})}}function e_(s){for(let t=h.particles.length-1;t>=0;t--){let e=h.particles[t];if(e.t+=s,e.t>e.life){h.scene.remove(e.m),e.kind==="heart"?e.m.geometry.dispose():(e.m.material.map&&e.m.material.map.dispose(),e.m.material.dispose()),h.particles.splice(t,1);continue}if(e.kind==="dust"){e.m.position.addScaledVector(e.v,s),e.v.multiplyScalar(1-4*s);let r=e.t/e.life;e.m.scale.setScalar(e.s0*(1+r*1.6)),e.m.material.opacity=.55*(1-r);continue}if(e.kind==="text"){e.m.position.addScaledVector(e.v,s),e.m.material.opacity=Math.min(1,(1-e.t/e.life)*2.5);continue}let i=e.kind==="heart"?-1.5:e.kind==="confetti"?4:7;e.v.addScaledVector(e.up,-i*s),e.kind==="confetti"&&e.v.multiplyScalar(1-1.5*s),e.m.position.addScaledVector(e.v,s),e.m.rotation.x+=e.spin.x*s,e.m.rotation.y+=e.spin.y*s;let n=1-e.t/e.life;e.kind!=="heart"?e.m.material.opacity=Math.min(1,n*2):e.m.scale.setScalar(.12*Math.min(1,n*3))}}var An=class{constructor(t){this.rig=Ds(),this.rig.mode="walk",this.e=Ht({obj:this.rig.obj,dir:t,h:0,r:.9,kind:"goblin",noFace:!0}),this.facing=Wt(t),this.state="wander",this.t=0,this.cool=12,this.stolen=0,this.steals=0,this.target=null,this.e.update=e=>this.update(e)}update(t){let e=this.e,i=h.player;this.t-=t,this.cool-=t;let n=oe(e.dir,i.dir,h.R),r=2.2,a=null;if(this.state==="wander")(!this.target||this.t<=0)&&(this.target=gt(e.dir,Wt(e.dir).applyAxisAngle(e.dir,Ct(0,6.28)),Ct(4,9),h.R),this.t=Ct(3,6)),a=this.target,n<7&&this.cool<=0&&h.state.bananas>0&&this.steals<3&&!h.locked&&(this.state="chase",It(this.rig.obj,"hehe",{pitch:1.8,dur:1,height:2}));else if(this.state==="chase")a=i.dir,r=4.6,(n>14||h.state.bananas<=0)&&(this.state="wander",this.cool=8),n<.95&&Math.abs(i.h)<1.2&&(h.state.bananas--,this.stolen++,this.steals++,Ot(),Ze(),L.play3D("snatch",Re(e),h.camera),L.play3D("goblin",Re(e),h.camera),It(this.rig.obj,Ae(Vu),{pitch:1.8,dur:1.4,height:2}),Rt("Goblin Lamoyte stole a banana! Catch her to get it back"),this.state="flee",this.t=7);else if(this.state==="flee"){if(a=gt(e.dir,qt(i.dir,e.dir),5,h.R),r=4.4,n<.95&&Math.abs(i.h)<1.4&&this.stolen>0){let o=this.stolen+1;this.stolen=0,h.state.bananas+=o,Ot(),Ze(),L.play("banana"),L.play3D("goblin",Re(e),h.camera,{rate:.85}),It(this.rig.obj,"noooo",{pitch:1.8,dur:1.2,height:2}),Rt(`Got it back! +${o} bananas (with interest)`,"gold"),this.state="wander",this.cool=25}this.t<=0&&(this.state="wander",this.cool=20)}if(a){let o=qt(e.dir,a),c=oe(e.dir,a,h.R);c>.3?(e.dir.copy(gt(e.dir,o,Math.min(c,r*t),h.R)),this.facing.lerp(o,pi(8,t)).normalize(),this.rig.mode="walk",this.rig.speed=r):this.rig.mode="idle"}h.planet.clampEntity&&h.planet.clampEntity(e),zt(e.obj,e.dir,h.R,0),Me(e.obj,e.dir,this.facing),this.rig.update(t)}};function Ei(s){if(h.rocket&&h.rocket.alive)return h.rocket;let t=s;if(!t){let i=Ye(h.camFwd,h.player.dir).normalize().negate();for(let n=0;n<24&&!t;n++){let r=gt(h.player.dir,i.clone().applyAxisAngle(h.player.dir,.9+n*.52),5+(n>=12?3:0),h.R);h.solids.every(o=>oe(r,o.dir,h.R)>o.r+1.6)&&h.platforms.every(o=>oe(r,o.dir,h.R)>o.r+1.4)&&h.entities.every(o=>!o.alive||!o.action||oe(r,o.dir,h.R)>2.2)&&h.planet.surfaceType(r)!=="lava"&&(t=r)}t||(t=gt(h.player.dir,i,5,h.R))}let e=Fu();return h.rocket=Ht({obj:e,dir:t,h:0,r:2.2,kind:"rocket",solidR:.9,action:{label:h.idx===Us.length-2?"Fly to the last planet":"Fly to the next planet",r:2.6,fn:()=>i_()}}),h.solids.push({dir:t,r:.85,top:4,ent:h.rocket}),te(Re(h.rocket).add(t.clone().multiplyScalar(1)),{count:30,kind:"spark"}),L.play("sparkle",{important:!0}),h.rocket}async function i_(s){if(h.locked)return;let t=s??Math.min(Us.length-1,h.idx+1);h.locked=!0,Do(null);let e=h.rocket;if(e&&e.alive){h.rig.obj.visible=!1,L.play("riser",{important:!0}),L.play("rumble",{important:!0,delay:.8}),e.obj.userData.flames.forEach(r=>r.visible=!0);let i=e.h,n=performance.now();await new Promise(r=>{let a=()=>{let o=(performance.now()-n)/1e3;e.h=i+Math.max(0,o-.6)**2*9,zt(e.obj,e.dir,h.R,e.h),e.obj.position.add(q(Ct(-.04,.04),Ct(-.04,.04),Ct(-.04,.04))),e.obj.userData.flames.forEach(c=>c.scale.setScalar(.8+Math.random()*.5)),Math.random()<.5&&fs(e.dir.clone().multiplyScalar(h.R+Math.max(.1,e.h-.2)),e.dir,2,.4,"#f2eef8"),Zu(.05),o<2.2?requestAnimationFrame(a):r()};a()}),L.play("whoosh_big",{important:!0})}await Rr(t)}async function Rr(s,{instant:t=!1,noEnter:e=!1}={}){h.locked=!0,Au(),ri(),t||await Yl(!0),h.planet&&(h.planet.dispose(),Su(h.planet.g),h.scene.remove(h.planet.g)),h.entities=[],h.platforms=[],h.solids=[],h.rocket=null,h.riding=null;for(let a of h.particles)h.scene.remove(a.m);h.particles=[];let i=h.planets[Us[s].id],n=new i(s);h.planet=n,h.idx=s,h.R=n.R,h.state.current=s,Ot(),h.scene.add(n.g),n.build(),$x(n.statics,n.g),n.statics=[],h.backdrop.visible=!!n.space,s_(n.g);let r=h.player;r.dir.copy(n.spawn.dir).normalize(),r.h=n.spawn.h||0,r.vy=0,r.vel.set(0,0,0),r.grounded=!0,r.facing.copy(Ye(n.spawn.facing,r.dir).normalize()),h.camFwd.copy(r.facing),h._pf=r.facing.clone(),!t&&!(s===0&&!h.state.introDone)&&(r.h=6,r.grounded=!1,r.peak=6),h.rig.obj.visible=!0,h.rig.mode="idle",h.monkeyT>0&&(h.monkeyT=0,h.rig.setMonkey(!1)),Ar(),gn(),L.playMusic(n.music),L.setAmbience(n.ambience),h.lastProgress=h.time,Ze(),Mi(null),t||await Yl(!1),h.locked=!1,eh(),!e&&(s>0&&n_(n),n.enter(),h.state.stacheOn&&h.stacheOn&&sh())}function n_(s){let t=document.createElement("div");t.style.cssText="position:fixed;left:50%;top:30%;transform:translate(-50%,-50%);z-index:25;text-align:center;color:#fff;pointer-events:none;transition:opacity 1s;text-shadow:0 4px 18px rgba(0,0,0,.5)",t.innerHTML=`<div style="font-weight:800;font-size:14px;letter-spacing:.5px;opacity:.85">${s.idx<8?"Memory "+s.idx+" of 7":"The last planet"}</div><div style="font-weight:800;font-size:clamp(34px,9vw,58px);line-height:1">${$e(s.meta.name)}</div>`,document.body.appendChild(t),setTimeout(()=>t.style.opacity="0",2200),setTimeout(()=>t.remove(),3300)}function s_(s){s.traverse(t=>{if(t.isMesh){if(t===h.planet?.ground||t.material&&t.material.transparent){t.receiveShadow=!0;return}t.castShadow=!0,t.receiveShadow=!0}})}function gn(){h.camK=1;let s=h.player,t=s.dir,e=Ye(h.camFwd,t).normalize(),i=t.clone().multiplyScalar(h.R+s.h);h.camera.position.copy(i).addScaledVector(t,h.camH||4.4).addScaledVector(e,-(h.camD||8.6)),h.camera.up.copy(t),h.camera.lookAt(i.clone().addScaledVector(t,1.3))}function nh(){h.stacheOn=!h.stacheOn,Ar(),L.play("cloth",{vol:.8}),L.play("ui_pop",{vol:.5,delay:.05}),h.stacheOn&&(sh(),It(h.rig.obj,Ae(["bonjour","it's-a me","very distinguished","hmm yes","mustache mode"]),{pitch:1.25,dur:1.4}))}function sh(){if(!h.planet||h.idx<1||h.idx>7)return;h.state.stacheOn[h.planet.id]=!0,Ot(),["hello","vc","lol","blocks","pals","squeak","paper"].every(t=>h.state.stacheOn[t])&&mi("mustache")}var Xu=26;function Ju(s){h.time+=s,h.state.stats.time+=s;let t=h.player,e=t.dir,i=h.planet;if(!i)return;let n=ds.open;if(h.streakT>0&&(h.streakT-=s),!n){h.monkeyT>0&&(h.monkeyT-=s,Math.random()<s*14&&te(wi().add(e.clone().multiplyScalar(.5)),{count:1,kind:"spark",colors:["#ffd93b","#c58a5a"],speed:1.5,life:.7}),h.monkeyT<=0&&(h.rig.setMonkey(!1),Rt("Monkey Mode over"),Ze())),h.state.equip.trail&&t.vel.lengthSq()>4&&Math.random()<s*20&&te(wi().add(e.clone().multiplyScalar(.3)),{count:1,kind:"spark",speed:1,life:.8});let o=ko(),c=At.mx+o.x,l=At.my+o.y,d=Math.hypot(c,l);d>1&&(c/=d,l/=d),(h.locked||h.inputBlock)&&(c=l=0,At.jump=!1),Math.abs(At.camDX)>0&&(h.camFwd.applyAxisAngle(e,-At.camDX*.0065),At.camDX=0);let f=Ye(h.camFwd,e).normalize(),u=q().crossVectors(f,e).normalize(),m=f.clone().multiplyScalar(l).addScaledVector(u,c),x=m.length(),_=h.riding,g=6.4*(h.monkeyT>0?1.2:1)*(_?1.7:1)*(i.speedMul||1),p=m.clone().multiplyScalar(g);t.vel.lerp(p,pi(t.grounded?11:5,s)),t.vel.copy(Ye(t.vel,e));let v=0;if(!h.freeze){if(t.plat&&t.plat.dq&&t.grounded&&(t.dir.applyQuaternion(t.plat.dq).normalize(),h.camFwd.applyQuaternion(t.plat.dq),t.facing.applyQuaternion(t.plat.dq),t.vel.applyQuaternion(t.plat.dq)),v=t.vel.length(),v>1e-4){let Y=v*s,D=q().crossVectors(e,t.vel).normalize(),B=new hi().setFromAxisAngle(D,Y/h.R);if(t.dir.applyQuaternion(B).normalize(),h.camFwd.applyQuaternion(B),t.facing.applyQuaternion(B),t.vel.applyQuaternion(B),t.grounded&&(t.stepAcc+=Y,t.stepAcc>1.55)){t.stepAcc=0;let V=t.plat?t.plat.type:i.surfaceType(t.dir);a_(V),v>5&&Math.random()<.5&&fs(wi(),t.dir,2,.13,V==="water"?"#cfe6ff":"#ffffff")}}let M=t.dir;if(x>.08){let Y=m.clone().normalize();if(t.facing.lerp(Y,pi(14,s)),l>-.35){let D=Ye(h.camFwd,M).normalize(),B=D.angleTo(Y);if(B>.05&&B<2.3){let V=q().crossVectors(D,Y).dot(M)>0?1:-1;h.camFwd.applyAxisAngle(M,V*Math.min(B,.9*s*x))}}}let C=h._pf||t.facing.clone();t.facing.copy(Ye(t.facing,M)).normalize();let O=q().crossVectors(C,t.facing).dot(M);h.rig.lean+=(Ti(-O/Math.max(s,.001)*.12,-1,1)-h.rig.lean)*pi(8,s),h._pf=t.facing.clone(),At.jump&&(t.jumpBuf=.14,At.jump=!1),t.jumpBuf>0&&(t.jumpBuf-=s),t.grounded?t.coyote=.12:t.coyote-=s,t.jumpBuf>0&&t.coyote>0&&!h.locked&&(t.vy=h.monkeyT>0?14.2:i.jumpV||10,t.grounded=!1,t.coyote=0,t.jumpBuf=0,t.plat=null,h.state.stats.jumps++,h.rig.kick(5),fs(wi(),t.dir,4,.18),L.play("cloth",{vol:.5}),h.monkeyT>0&&L.play("whoosh_small",{vol:.5})),t.vy-=Xu*s,!At.jumpHeld&&t.vy>0&&!t.bouncing&&(t.vy-=Xu*1.1*s),t.vy<=0&&(t.bouncing=!1);let T=t.h,E=t.h+t.vy*s;t.grounded||(t.peak=Math.max(t.peak,E));let P=i.groundHeight?i.groundHeight(M):0,G=null;for(let Y of h.platforms){if(!Y.active)continue;oe(M,Y.dir,h.R)<Y.r+.2&&T>=Y.top-.36&&Y.top>P&&(P=Y.top,G=Y)}if(E<=P){if(!t.grounded){let Y=t.peak-P;Y>.6&&(L.play(o_(G?G.type:i.surfaceType(M)),{vol:Math.min(1,.3+Y*.12)}),h.rig.kick(-Math.min(9,3+Y*1.5)),fs(M.clone().multiplyScalar(h.R+P),M,Math.min(10,4+Math.round(Y)),.22+Math.min(.2,Y*.03)),Y>4&&Zu(.12)),G&&G.onLand&&G.onLand(G)}E=P,t.vy=Math.max(0,t.vy),t.grounded=!0,t.plat=G,t.peak=P,G&&G.bounce&&(t.vy=G.bounce,t.grounded=!1,t.plat=null,t.bouncing=!0,t.peak=P,G.onBounce&&G.onBounce(G))}else t.grounded&&E-P>.4?(t.grounded=!1,t.peak=t.h):t.grounded&&(E=P,t.plat=G);t.h=E;for(let Y of h.platforms)!Y.active||Y.noSide||t.h<Y.top-.36&&t.h+1.5>Y.top-Y.thick&&qu(Y.dir,Y.r+.3);for(let Y of h.solids)Y.ent&&!Y.ent.alive||t.h<Y.top&&qu(Y.dir,Y.r+.35);i.bounds&&i.bounds(t),t.grounded&&!t.plat&&i.onGround&&i.onGround(t),t.h<-30&&(i.respawn?i.respawn():t.h=2)}let y=null,b=1e9;for(let M of h.entities){if(!M.alive||(M.t+=s,M.update&&M.update(s,M),!M.alive))continue;if(M.kind==="banana"&&Math.random()<s*.35&&te(Re(M).addScaledVector(M.dir,.3),{count:1,kind:"spark",colors:["#fff6b0"],speed:.8,life:.6}),M.bob||M.spin){let T=M.h+(M.bob?Math.sin(M.t*2.4)*.15:0);zt(M.obj,M.dir,h.R,T,M.spin?M.t*1.8:M.yaw)}let C=oe(M.dir,t.dir,h.R),O=Math.abs(M.h+(M.hc||0)-t.h);if(M.touch&&C<M.r&&O<(M.rh||1.6)&&(!M.touchCool||M.touchCool<=0)&&(M.touch(M),M.touchCool=M.repeat||1e9),M.touchCool>0&&M.repeat&&(M.touchCool-=s),M.action&&!h.locked){let T=M.action.r||2.3;C<T&&O<(M.action.rh||2.6)&&C<b&&(!M.action.when||M.action.when())&&(y=M,b=C)}}if((h.entities.length>400||h.entities.some(M=>!M.alive))&&(h.entities=h.entities.filter(M=>M.alive)),h.focus=y,y&&!h.inputBlock&&!(h.riding&&y.kind==="camper")){let M=y.dir;zt(h.ring,M,h.R,(y.ringH??(y.h<1.6?0:y.h))+.06),h.ring.rotateX(-Math.PI/2);let C=1+Math.sin(h.time*6)*.08,O=y.ringS||Math.min(2.2,Math.max(.9,(y.action.r||2.3)*.55));h.ring.scale.set(O*C,O*C,1),h.ring.visible=!0}else h.ring.visible=!1;if(Do(y&&!h.inputBlock?typeof y.action.label=="function"?y.action.label():y.action.label:null),At.action&&(At.action=!1,y&&!h.locked&&!h.inputBlock&&(L.play("ui_click",{vol:.5}),y.action.fn(y),r_())),i.update(s),!h.locked&&h.time-h.lastProgress>60){let M=i.hint();if(M){h.arrow.visible||(h.arrow.visible=!0,Rt("Psst... follow the pink arrow"));let C=wi().addScaledVector(t.dir,2.7);h.arrow.position.copy(C);let O=qt(t.dir,M);Me(h.arrow,t.dir,O)}}else h.arrow.visible&&h.time-h.lastProgress<=60&&(h.arrow.visible=!1);h.riding&&h.riding.sync(s);let w=h.rig;h.rigOverride||(w.mode=h.riding?"ride":t.grounded?v>.6?"walk":"idle":"air",w.speed=v),zt(w.obj,t.dir,h.R,t.h+(h.riding?.55:0)),Me(w.obj,t.dir,t.facing)}h.rig.update(n?0:s),c_(s),e_(n?0:s),Ru(s,h.camera);let r=wi(),a=h.camera.userData.right;if(!h.sunFixed){let o=Ye(q(.62,.25,.74),e);o.lengthSq()<.01&&o.copy(Wt(e)),o.normalize(),h.sun.position.copy(r).addScaledVector(e,16).addScaledVector(o,8)}h.sunFixed||h.sun.target.position.copy(r),h.sky.position.copy(h.camera.position),h.stars.position.copy(h.camera.position),h.backdrop.position.copy(h.camera.position)}function r_(){h.lastProgress=Math.max(h.lastProgress,h.time-30)}function qu(s,t){let e=h.player,i=oe(e.dir,s,h.R);if(i<t&&i>1e-4){let n=qt(s,e.dir);e.dir.copy(gt(s,n,t,h.R));let r=qt(e.dir,s),a=e.vel.dot(r);a>0&&e.vel.addScaledVector(r,-a)}else i<=1e-4&&e.dir.copy(gt(s,Wt(s),t,h.R))}function a_(s){let t={grass:"step_grass",wood:"step_wood",hard:"step_hard",dirt:"step_dirt",snow:"step_snow",paper:"step_snow",block:"block_step",water:"splash",sand:"step_dirt"};L.play(t[s]||"step_grass",{vol:s==="block"?.3:.42,minGap:.12})}function o_(s){return{grass:"land_grass",wood:"land_wood",hard:"land_hard",block:"land_hard",dirt:"land_grass",snow:"land_grass",paper:"land_grass",sand:"land_grass"}[s]||"land_grass"}function c_(s){let t=h.camera,e=h.player,i=e.dir;if(h.camOverride){let r=h.camOverride,a=pi(r.rate||2.5,s);t.position.lerp(r.pos,a),t.up.lerp(r.up||i,a).normalize(),h._look=(h._look||r.look.clone()).lerp(r.look,a),t.lookAt(h._look)}else{let r=Ye(h.camFwd,i).normalize(),a=i.clone().multiplyScalar(h.R+e.h*.85),o=1+(At.zoom||0)*.45,c=(h.camD||8.6)*o,l=(h.camH||4.4)*o,d=a.clone().addScaledVector(i,1.4),f=a.clone().addScaledVector(i,l).addScaledVector(r,-c),u=1;for(let p=2;p<=8&&u===1;p++){let v=p/8,y=d.clone().lerp(f,v),b=y.length()-h.R,w=y.normalize();for(let M of h.solids){let C=M.occ||M.r;if(b<(M.occTop||M.top)+.3&&oe(w,M.dir,h.R)<C+.35){u=Math.max(.3,v-.18);break}}}h.camK=(h.camK??1)+(u-(h.camK??1))*pi(u<(h.camK??1)?10:2,s);let m=h.camK,x=a.clone().addScaledVector(i,l*(.45+.55*m)).addScaledVector(r,-c*m),_=h.R+1.2;x.length()<_&&x.setLength(_),t.position.lerp(x,pi(7,s)),t.up.lerp(i,pi(6,s)).normalize();let g=a.clone().addScaledVector(i,1.35);h._look=(h._look||g.clone()).lerp(g,pi(10,s)),t.lookAt(h._look)}h.shakeA>.002&&(t.position.add(q(Ct(-1,1),Ct(-1,1),Ct(-1,1)).multiplyScalar(h.shakeA)),h.shakeA*=Math.exp(-6*s));let n=(h.baseFov||t.fov)+(h.monkeyT>0?6:0);Math.abs(t.fov-n)>.05&&(t.fov+=(n-t.fov)*pi(4,s),t.updateProjectionMatrix()),t.updateMatrixWorld(),t.userData.right=q().setFromMatrixColumn(t.matrixWorld,0)}function he(s){h.locked=s,s&&(At.mx=At.my=0,Do(null))}function Ai(s,t,e=2.5,i=null){h.camOverride={pos:s,look:t,rate:e,up:i}}function Ji(){h.camOverride=null}function rh(){let s=h.planet,t=No[s.id];if(!t){Rt(s.goalText||"Explore!");return}let e=t.map(([i,n,r])=>`<li class="${Ne(i)?"done":""} ${r?"goal":""}"><span class="box"></span><span>${r?"<b>Main goal:</b> ":""}${$e(n)}</span></li>`).join("");pn(`<div class="kicker">${$e(s.meta.name)}</div><h2>Things to do here</h2><ul class="list">${e}</ul><p style="font-size:14px;color:#6b6084">The main goal unlocks the rocket. Everything else is for fun, bananas and secrets.</p><div class="row"><button class="btn small" id="hintBtn">Give me a hint</button><button class="btn pink small" data-close>Back to playing</button></div>`),dt("hintBtn").onclick=()=>{Sn(),h.lastProgress=h.time-61}}function ua(){if(h.locked)return;let s=h.state,t=[[40,300],[95,240],[55,175],[130,125],[215,150],[265,85],[210,35],[300,25],[345,85]],e=t.map((n,r)=>(r?"L":"M")+n[0]+" "+n[1]).join(" "),i=Us.map((n,r)=>{let[a,o]=t[r],c=a>300?a-26:a+26,l=a>300?"end":"start",d=r<=s.unlocked,f=r===h.idx;return`<g data-go="${r}" style="cursor:${d?"pointer":"default"}"><circle cx="${a}" cy="${o}" r="${f?22:18}" fill="${d?n.color:"#4a4670"}" stroke="${f?"#ff5d8f":"#fff"}" stroke-width="${f?5:3}"/>${s.done[n.id]?`<path d="M${a-7} ${o}l5 5 9-10" stroke="#2a2140" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:""}<text x="${c}" y="${o+5}" text-anchor="${l}" font-size="13" font-weight="800" fill="${d?"#2a2140":"#9a95b5"}" font-family="Baloo 2">${$e(n.short)}</text></g>`}).join("");pn(`<div class="kicker">Galaxy map</div><h2>Our planets</h2><p style="font-size:14px;color:#6b6084">Tap a planet you have reached to fly there.</p><div class="mapwrap"><svg viewBox="0 0 380 340"><rect width="380" height="340" rx="18" fill="#1b1f52"/><path d="${e}" stroke="#ffffff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="6 8" fill="none"/>${i}</svg></div>`),dt("sheet").querySelectorAll("[data-go]").forEach(n=>n.addEventListener("click",()=>{let r=+n.dataset.go;if(r>s.unlocked){Rt("Not yet! Finish the planets before it");return}if(r===h.idx){Sn();return}Sn(),h.rocket=null,Rr(r)}))}function Ku(){let s=h.state,t=Oo.map(([i,n,r])=>`<div class="tile ${s.ach[i]?"":"locked"}"><b>${$e(n)}</b><span>${$e(r)}</span></div>`).join(""),e=(i,n,r)=>`<div class="toggle"><span>${r}</span><button class="sw ${n?"on":""}" id="${i}" aria-label="${r}"></button></div>`;pn(`<div class="kicker">Menu</div><h2>Settings and stuff</h2>
    ${e("swMusic",!L.muted.music,"Music")}${e("swSfx",!L.muted.sfx,"Sounds")}
    <div class="toggle"><span>Outfit</span><span><button class="btn small" id="outfitBtn">${s.equip.outfit==="hijab"?"Hijab and abaya":"Hoodie"}</button></span></div>
    <div class="toggle"><span>Wardrobe (from the banana shop)</span><button class="btn small" id="wardBtn">Open</button></div>
    <div class="row" style="justify-content:flex-start"><button class="btn small" id="todoBtn">Things to do here</button><button class="btn small" id="statsBtn">My stats</button></div>
    <h2 style="font-size:20px;margin-top:16px">Achievements (${Object.keys(s.ach).length}/${Oo.length})</h2>
    <div class="grid2">${t}</div>
    <div class="row"><button class="btn small" id="resetBtn" style="background:#f1e9f7">Start over from the beginning</button></div>`),dt("swMusic").onclick=i=>{L.setMuted("music",!L.muted.music),i.target.classList.toggle("on",!L.muted.music),Yu()},dt("swSfx").onclick=i=>{L.setMuted("sfx",!L.muted.sfx),i.target.classList.toggle("on",!L.muted.sfx),Yu()},dt("outfitBtn").onclick=i=>{s.equip.outfit=s.equip.outfit==="hijab"?"hoodie":"hijab",Ot(),Ar(),i.target.textContent=s.equip.outfit==="hijab"?"Hijab and abaya":"Hoodie",L.play("cloth")},dt("wardBtn").onclick=()=>{Sn(),setTimeout(h_,50)},dt("todoBtn").onclick=()=>{Sn(),setTimeout(rh,50)},dt("statsBtn").onclick=()=>{Sn(),setTimeout(l_,50)},dt("resetBtn").onclick=i=>{i.target.dataset.sure?(localStorage.removeItem(da),location.reload()):(i.target.dataset.sure="1",i.target.textContent="Tap again to erase all progress",i.target.style.background="#ffd6e5")}}function Yu(){try{localStorage.setItem(da+"-prefs",JSON.stringify(L.muted))}catch{}}function Qu(){try{let s=JSON.parse(localStorage.getItem(da+"-prefs"));s&&(L.setMuted("music",!!s.music),L.setMuted("sfx",!!s.sfx))}catch{}}function l_(){let s=h.state.stats,t=Math.round(s.time/60);pn(`<div class="kicker">My stats</div><h2>So far</h2><div class="grid2">
  <div class="tile"><b>${h.state.totalFound}/100</b><span>bananas found</span></div>
  <div class="tile"><b>${s.chickens}</b><span>chickens squeezed</span></div>
  <div class="tile"><b>${s.falls}</b><span>times you fell</span></div>
  <div class="tile"><b>${Object.keys(h.state.pals).length}</b><span>creatures caught</span></div>
  <div class="tile"><b>${s.jumps}</b><span>jumps</span></div>
  <div class="tile"><b>${t} min</b><span>played</span></div></div><div class="row"><button class="btn pink small" data-close>Back</button></div>`)}function h_(){let s=h.state,t=i=>s.owned[i],e=[["hat",null,"No hat"],["hat","hat_redcap","Red cap"],...Ns.filter(i=>i[3]==="hat"&&t(i[0])).map(i=>["hat",i[0],i[1]]),["stache","classic","Classic mustache"],...Ns.filter(i=>i[3]==="stache"&&t(i[0])).map(i=>["stache",i[0].replace("stache_",""),i[1]]),["hoodie","#22305e","Navy hoodie"],...Ns.filter(i=>i[3]==="hoodie"&&t(i[0])).map(i=>["hoodie",{hoodie_pink:"#ff8fb5",hoodie_purple:"#8e6bd8",hoodie_mint:"#5fd3b0",hoodie_yellow:"#ffd93b"}[i[0]],i[1]]),...t("trail")?[["trail",!s.equip.trail,s.equip.trail?"Sparkle trail: on":"Sparkle trail: off"]]:[]];s.owned.hat_crown&&e.splice(1,0,["hat","hat_crown","Gold crown"]),pn(`<div class="kicker">Wardrobe</div><h2>Dress up</h2><p style="font-size:14px;color:#6b6084">Buy more at the banana shop on Planet Squeak.</p><div class="grid2">${e.map((i,n)=>`<button class="tile" data-w="${n}"><b>${$e(i[2])}</b><span>${i[0]}</span></button>`).join("")}</div><div class="row"><button class="btn pink small" data-close>Done</button></div>`),dt("sheet").querySelectorAll("[data-w]").forEach(i=>i.addEventListener("click",()=>{let[n,r]=e[+i.dataset.w];n==="trail"?s.equip.trail=r:s.equip[n]=r,n==="stache"&&!h.stacheOn&&(h.stacheOn=!0,sh()),Ot(),Ar(),L.play("cloth"),te(wi().add(h.player.dir.clone().multiplyScalar(1.4)),{count:12,kind:"spark"})}))}function tf(){Ii(`<h3>Emotes</h3><div class="row" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    <button class="btn small" data-em="wave">Wave</button><button class="btn small" data-em="laugh">Laugh</button><button class="btn small" data-em="dance">Dance</button><button class="btn small" data-em="sit">Sit</button><button class="btn small yellow" data-em="close">Close</button></div>`).querySelectorAll("[data-em]").forEach(t=>t.addEventListener("click",()=>{let e=t.dataset.em;ri(),e!=="close"&&(h.rig.play(e,e==="sit"?6:e==="dance"?5:3),e==="laugh"&&L.play("laugh_f",{vol:.6}),e==="wave"&&It(h.rig.obj,Ae(["hiii","heyyy","hello!!"]),{pitch:1.25,dur:1.2}),h.planet.onEmote(e))}))}var Rn={rock:new xr(1,0),cone:new Ie(1,1,7),trunk:new me(.18,.24,1,7),tuft:new Ie(.07,.4,4),sph:new we(1,12,10),petal:new we(1,7,5),ico:new hs(1,0),stem:new me(.025,.025,.45,5)};for(let s of Object.values(Rn))s.userData.shared=!0;function yn(s,t="#9b93b5"){let e=N(Rn.rock,F(t,{flatShading:!0})),i=.4+s()*.9;e.scale.set(i*(.8+s()*.5),i*(.6+s()*.4),i*(.8+s()*.5)),e.position.y=i*.25;let n=new $;return n.add(e),n.userData.size=i,n}function xn(s,t="#5fbf6a",e="#8a5a3c",i="round"){let n=new $,r=1.2+s()*.9,a=N(Rn.trunk,F(e),0,r/2,0);if(a.scale.y=r,n.add(a),i==="pine")for(let o=0;o<3;o++){let c=N(Rn.cone,F(t,{flatShading:!0}),0,r+o*.55,0);c.scale.set(1.1-o*.28,1.1,1.1-o*.28),n.add(c)}else{let o=3+Math.floor(s()*2);for(let c=0;c<o;c++){let l=.65+s()*.4,d=N(Rn.ico,F(t,{flatShading:!0}),(s()-.5)*.7,r+.3+s()*.5,(s()-.5)*.7);d.scale.setScalar(l),n.add(d)}}return n}function an(s,t,e,i=["#4fae5c","#6cc46f"],n=[]){let r=ae(e),a=new En(Rn.tuft,F(i[0]),t),o=new pe,c=new hi,l=q(0,1,0),d=0;for(let f=0;f<t*3&&d<t;f++){let u=q(r()*2-1,r()*2-1,r()*2-1).normalize();if(n.some(([x,_])=>u.angleTo(x)*s.R<_))continue;c.setFromUnitVectors(l,u);let m=.7+r()*.8;o.compose(u.clone().multiplyScalar(s.R+.12*m),c,q(m,m,m)),a.setMatrixAt(d++,o)}return a.count=d,a.instanceMatrix.needsUpdate=!0,s.g.add(a),a}function _n(s,t){let e=new $;e.add(N(Rn.stem,F("#4c9a4f"),0,.22,0));let i=t||["#ff7eb6","#ffd93b","#ffffff","#b38bff","#ff8a5b"][Math.floor(s()*5)];for(let r=0;r<5;r++){let a=r/5*Math.PI*2,o=N(Rn.petal,F(i),Math.cos(a)*.09,.47,Math.sin(a)*.09);o.scale.set(.08,.035,.08),e.add(o)}let n=N(Rn.petal,F("#ffcc33"),0,.48,0);return n.scale.setScalar(.05),e.add(n),e}function Ho(s="#ffffff",t=1){let e=new $,i=new De({color:s,transparent:t<1,opacity:t,emissive:s,emissiveIntensity:.25});for(let[n,r,a]of[[0,0,1],[.9,-.1,.75],[-.9,-.1,.8],[.4,.4,.7],[-.4,.35,.65]]){let o=N(Rn.sph,i,n,r,0);o.scale.set(a,a*.8,a*.85),e.add(o)}return e}function zo(s,t){let e=new $,i=F(t,{emissive:t,emissiveIntensity:.35,flatShading:!0});for(let n=0;n<3;n++){let r=N(new vr(.3,0),i,(s()-.5)*.5,.35,(s()-.5)*.5);r.scale.set(.6,1.6+s(),.6),r.rotation.z=(s()-.5)*.6,e.add(r)}return e}function ef(s=1.4,t="#ffd93b",e=.12){return N(new ke(s,e,8,28),F(t,{emissive:t,emissiveIntensity:.4}))}function Cn(s,t,e,i,n=1.2,r=null){let a=new $,o=e/(s+t),c=new Kt(new we(s+t,40,4,0,Math.PI*2,0,o),F(i));c.position.y=-s,a.add(c);let l=(s+t)*Math.cos(o)-s,d=(s+t)*Math.sin(o),f=l+n,u=new Kt(new me(d,d*.97,f,40,1,!0),F(r||i));return u.position.y=l-f/2,a.add(u),a}var Go=class extends ci{constructor(t){super(t),this.R=8,this.ambience=["amb_space"],this.music="music_soft",this.surface="dirt",this.goalText="Walk to the rocket",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#0d1030","#241a52","#0d1030"),this.space=!0,this.addGround(["#c9c3d9","#b4accb","#ddd8ea","#a69dc0"],4,10);let t=ae(3);for(let e=0;e<9;e++){let i=N(new ke(.6+t()*.5,.15,6,18),F("#a79fc0"));i.rotation.x=Math.PI/2;let n=new $;n.add(i);let r=nt(-60+t()*120,t()*360);r.angleTo(q(0,1,0))<.5||this.stat(this.put(n,r,.02))}this.scatter(e=>yn(e,"#9c94b8"),8,5,{avoid:[[q(0,1,0),3],[nt(60,0),3]]}),this.scatter(e=>zo(e,"#9fe7ff"),5,9,{avoid:[[q(0,1,0),3],[nt(60,0),3]]}),h.rocketDir=nt(58,0)}async enter(){if(h.state.introDone){Ei(h.rocketDir);return}he(!0),h.rigOverride=!0,h.rig.mode="lie",await ge(1400),h.rig.mode="idle",L.play("cloth"),await ge(500),await It(h.rig.obj,"where am i?",{pitch:1.25,dur:1.4});let t=new $,e=N(new Et(.5,.02,.36),F("#fffaf0"));t.add(e);let i=8,n=h.player.dir.clone(),r=h.player.facing.clone(),a=n.clone().multiplyScalar(this.R).addScaledVector(r,1.2);this.g.add(t),L.play("paper",{vol:.8});let o=performance.now();await new Promise(c=>{let l=()=>{let d=Math.min(1,(performance.now()-o)/2600);t.position.copy(a).addScaledVector(n,i*(1-d)+.6),t.position.addScaledVector(h.camera.userData.right,Math.sin(d*9)*.6*(1-d)),t.quaternion.setFromUnitVectors(q(0,1,0),n),t.rotateY(d*6),t.rotateX(Math.sin(d*12)*.4),d<1?requestAnimationFrame(l):c()};l()}),L.play("crinkle"),this.g.remove(t),await ii({kicker:"A note",title:"Hey you",text:Gu.note,photo:Qe.box,button:"Let's go"}),h.rigOverride=!1,he(!1),h.state.introDone=!0,Ot(),Ei(h.rocketDir),await ge(400),await It(h.rig.obj,"wait... is that a rocket?",{pitch:1.25,dur:1.6}),Rt("Drag on the left side to walk. Drag on the right to look around.","",4500),this.later(()=>Rt("Tip: tap the mustache button. Trust me.","",4e3),5e3)}hint(){return h.rocketDir}};var d_=["\u{1F602}","\u2764\uFE0F","\u{1F97A}","\u{1F62D}","\u2728","\u{1F412}","\u{1F480}","\u{1FAF6}"],Vo=class extends ci{constructor(t){super(t),this.R=17,this.ambience=["amb_space"],this.music="music_a",this.surface="grass",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#1a1550","#5a3d9a","#1a1550"),this.space=!0,this.addGround(["#bba7f0","#cdbcf7","#a993e6","#e2d7ff"],11,16),an(this,500,12,["#9d84e6"]);let t=be();t.popped=t.popped||[];let e=[[q(0,1,0),3]],i=this.scatter(g=>yn(g,"#9f8fd0"),10,21,{avoid:e,solid:.7});this.scatter(g=>zo(g,g()>.5?"#ff9fd6":"#9fe7ff"),14,22,{avoid:e,solid:.45});let n=ae(5);for(let g=0;g<5;g++){let p=new $;for(let v=0;v<3;v++){let y=N(new ke(.5+v*.45,.09,6,20,Math.PI),F("#ffffff",{emissive:"#ffffff",emissiveIntensity:.3}));y.position.y=.1,p.add(y)}this.stat(this.put(p,nt(-30+n()*80,n()*360),0,n()*6))}this.hearts=[];for(let g=0;g<10;g++){let p=Sr(Ae(["#ff7eb6","#ffffff","#ffd1ea"]),.35),v=nt(-70+n()*140,n()*360),y=new $;y.add(p),this.put(y,v,6+n()*4),this.hearts.push(y)}this.bubbles=[];let r=[nt(52,28),nt(24,140),nt(8,250),nt(-22,80),nt(-48,205)];if(Tn.bubbles.forEach((g,p)=>{if(t.popped.includes(p))return;let v=Ee("\u2022 \u2022 \u2022",{bg:p%2?"#ff5d8f":"#ffffff",color:p%2?"#ffffff":"#2a2140",font:'800 60px "Baloo 2", sans-serif',pad:26,radius:46,scale:.6}),y=new $;y.add(v),v.position.y=0;let b=Ht({obj:y,dir:r[p],h:1.4,r:1.3,rh:2.2,bob:!0,kind:"bubble",idx:p,touch:w=>this.pop(w,g)});this.bubbles.push(b)}),!Ne("dots")){let g=Ee("typing...",{bg:"#7fd0ff",color:"#16324a",font:'800 52px "Baloo 2", sans-serif',pad:22,radius:40,scale:.55}),p=new $;p.add(g),this.dots=Ht({obj:p,dir:nt(-5,320),h:1.2,r:1.2,rh:2.2,kind:"dots",touch:()=>this.catchDots()}),this.dots.face=Wt(this.dots.dir),this.dots.update=(v,y)=>this.updateDots(v,y)}let a=Ho("#ffffff");a.scale.setScalar(.9);let o=new $;a.position.y=2.6,o.add(a),o.add(N(new me(.08,.08,2.2,6),F("#ffffff"),0,1.1,0));let c=Ee("Emoji rain",{bg:"#ffd93b",font:'800 40px "Baloo 2", sans-serif',pad:16,radius:20,scale:.45});c.position.y=3.8,o.add(c),this.rainSpot=nt(18,200),Ht({obj:o,dir:this.rainSpot,r:1.2,kind:"raincloud",action:{label:"Start emoji rain",fn:()=>this.startRain(),when:()=>!this.raining}}),h.solids.push({dir:this.rainSpot,r:.3,top:3});let l=new $;l.add(N(new me(.07,.07,1.1,6),F("#8a5a3c"),0,.55,0));let d=N(new yr(.28,.45,4,10),F("#ff5d8f"),0,1.25,0);d.rotation.x=Math.PI/2,l.add(d);let f=new $;f.position.set(.32,1.2,-.1),f.add(N(new Et(.04,.5,.04),F("#ffd93b"),0,.25,0),N(new Et(.04,.16,.2),F("#ffd93b"),0,.42,.1)),l.add(f),this.mailFlag=f,f.rotation.x=Ne("mail")?0:-1.4,this.mailDir=nt(-58,30),Ht({obj:l,dir:this.mailDir,r:1,kind:"mail",action:{label:"Open the mailbox",fn:()=>this.openMail()}}),h.solids.push({dir:this.mailDir,r:.35,top:1.6}),this.secretDir=nt(-76,300);let u=new $;u.add(N(new me(.03,.03,1,5),F("#cccccc"),0,.5,0));let m=N(new we(.16,12,10),je("#4dff88"),0,1.05,0);u.add(m),this.bulb=m,Ht({obj:u,dir:this.secretDir,r:.8,kind:"secret",action:{label:"Tap the green light",fn:()=>this.secret()}});for(let g=0;g<4;g++){let p=yn(ae(70+g),"#8f7fc4");p.scale.setScalar(1.4);let v=g/4*Math.PI*2;this.stat(this.put(p,gt(this.secretDir,Wt(this.secretDir).applyAxisAngle(this.secretDir,v),1.8,this.R)))}let x=[],_=ae(101);for(let g=0;g<14;g++)x.push([nt(-75+_()*145,_()*360),g%4===3?2.6:.9]);Wi(x),h.state.petGoblin||(this.goblin=new An(nt(-10,180))),this.updateGoal()}updateGoal(){let t=(be().popped||[]).length;this.goalText=Ce()?"Goal done! Explore or take the rocket":`Pop the chat bubbles (${t}/5)`,Ze()}enter(){Di(Tn.arrive),Ce()&&Ei(nt(70,180))}pop(t,e){let i=be();i.popped.push(t.idx),Ot(),L.play3D("bubble",Re(t),h.camera,{important:!0}),L.play("msg",{vol:.5,delay:.15}),te(Re(t),{count:16,kind:"spark",colors:["#ffffff","#ff5d8f","#c5b3ff"]}),We(t);let n=Ee(e,{bg:"#ffffff",color:"#2a2140",font:'800 60px "Baloo 2", sans-serif',pad:26,radius:46,scale:.6}),r=new $;r.add(n);let a=Ht({obj:r,dir:t.dir.clone(),h:1.6,r:0,kind:"fx"});a.update=(o,c)=>{c.h+=o*1.5,zt(c.obj,c.dir,this.R,c.h),n.material.opacity=Math.max(0,1-c.t/2.2),c.t>2.2&&We(c)},a.t=0,li(),this.updateGoal(),i.popped.length>=5?(jt("bubbles",!0),Vi(Tn.memory).then(()=>this.updateGoal())):Rt(`Chat bubble ${i.popped.length}/5`)}updateDots(t,e){let i=h.player;if(oe(e.dir,i.dir,this.R)<6.5&&!this.dotsCaught){let r=qt(i.dir,e.dir),a=Wt(e.dir).applyAxisAngle(e.dir,e.t*.9),o=r.multiplyScalar(1).add(a.multiplyScalar(.55)).normalize();e.dir.copy(gt(e.dir,o,4.6*t,this.R)),this.dotsSaid||(this.dotsSaid=!0,It(e.obj,"nope",{pitch:1.6,dur:1,height:1.2}),L.play("typing",{vol:.6}))}zt(e.obj,e.dir,this.R,e.h+Math.sin(e.t*3)*.2)}catchDots(){this.dotsCaught=!0,L.play("typing",{important:!0}),L.play("msg",{delay:.6}),te(Re(this.dots),{count:20,kind:"spark"}),We(this.dots),jt("dots"),ii({kicker:"Caught it",title:Tn.dots.title,reply:Tn.dots.text,photo:Qe.hello})}startRain(){this.raining=!0,this.rainT=30,this.rainCaught=0,this.rainSpawn=0,this.drops=[],L.play("whoosh",{important:!0}),Rt("Catch the falling emoji! 30 seconds","gold")}updateRain(t){this.rainT-=t,this.rainSpawn-=t,Mi(`Emoji rain: ${this.rainCaught} caught`,this.rainT/30);let e=h.player;if(this.rainSpawn<=0&&this.rainT>0){this.rainSpawn=.32;let i=Wt(e.dir).applyAxisAngle(e.dir,Ct(0,6.28)),n=gt(e.dir,i,Ct(.5,6.5),this.R),r=Ee(Ae(d_),{font:'72px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif',pad:8,scale:.55}),a=new $;a.add(r);let o=Ht({obj:a,dir:n,h:11,r:0,kind:"drop"});o.update=(c,l)=>{l.h-=c*4.2,zt(l.obj,l.dir,this.R,l.h),oe(l.dir,h.player.dir,this.R)<1.3&&l.h<h.player.h+2.3&&l.h>h.player.h-.4?(this.rainCaught++,L.play("plink",{vol:.7}),te(Re(l),{count:6,kind:"spark"}),We(l)):l.h<0&&We(l)}}if(this.rainT<=0){this.raining=!1,Mi(null);let i=this.rainCaught;L.play(i>=10?"victory":"banjo",{important:!0}),Rt(`Emoji rain over: ${i} caught${i>=10?"!":". Try for 10!"}`,i>=10?"gold":"",3500),i>=10&&jt("rain");for(let n of h.entities)n.kind==="drop"&&We(n)}}openMail(){L.play("mailbox",{important:!0}),this.mailFlag.rotation.x=0,jt("mail",!0),ii({kicker:"Friend request accepted",title:Tn.mail.title,quote:Tn.mail.quote,reply:Tn.mail.reply,photo:Qe.hello}).then(()=>jt("mail"))}secret(){L.play("msg",{important:!0}),Rt(Tn.secret,"pink",3e3),It(h.rig.obj,"hehe he is always online",{pitch:1.25}),h.state.secrets.hello=!0,jt("secret")}update(t){this.raining&&this.updateRain(t),this.bulb&&this.bulb.material.color.setHSL(.38,1,.5+Math.sin(h.time*4)*.15);for(let e of this.hearts)e.children[0].rotation.y+=t}hint(){let t=this.bubbles.filter(e=>e.alive);if(t.length){let e=t[0],i=1e9;for(let n of t){let r=oe(n.dir,h.player.dir,this.R);r<i&&(i=r,e=n)}return e.dir}return this.dots&&this.dots.alive?this.dots.dir:Ne("mail")?Ne("rain")?Ne("secret")?h.rocket&&h.rocket.alive?h.rocket.dir:null:this.secretDir:this.rainSpot:this.mailDir}dispose(){Mi(null)}};var u_=["#7f8ea6","#8d9bb2","#6f7d96","#9aa7bd"],f_=["#7fcf7a","#95dc85","#6cc46f","#b5e88f"],Wo=class extends ci{constructor(t){super(t),this.R=19,this.music="music_soft",this.surface="grass",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}get called(){return!!h.state.vcCall}build(){let t=be();t.bars=t.bars||[],t.picked=t.picked||[],t.booths=t.booths||[],this.ambience=this.called?["amb_birds"]:["amb_rain"];let e=this.addGround(f_,31,16);this.colsB=e.geometry.attributes.color.array.slice(),this.g.remove(e),e.geometry.dispose();let i=this.addGround(u_,31,16);this.colsA=i.geometry.attributes.color.array.slice(),this.sunK=this.called?1:0,this.applySun(this.sunK),this.grass=an(this,600,32,["#5f8a6a"]);let n=[[q(0,1,0),3],[nt(-68,0),6]];this.scatter(g=>xn(g,"#4f9a5a","#7a5238"),12,33,{avoid:n,solid:.35,occ:1.2}),this.scatter(g=>yn(g,"#8a90a6"),8,34,{avoid:n,solid:.6}),this.puddles=[];let r=ae(35);for(let g=0;g<12;g++){let p=nt(-60+r()*130,r()*360),v=.8+r()*.8,y=N(new $i(v,20),new De({color:"#5d7fa8",transparent:!0,opacity:.75}));y.rotation.x=-Math.PI/2;let b=new $;b.add(y),y.position.y=.03,this.stat(this.put(b,p)),this.puddles.push([p,v,y])}this.hill=nt(-68,0),[[4.4,.32],[3.4,.64],[2.4,.96],[1.5,1.28]].forEach(([g,p],v)=>{let y=Cn(this.R,p,g,v%2?"#8fb39a":"#7fa58b",1.2,"#6d8f78");this.stat(this.put(y,this.hill)),ki({dir:this.hill.clone(),r:g,top:p,thick:2,type:"grass"}),this.terraceDiscs=(this.terraceDiscs||[]).concat(y)});let a=new $,o=N(new Et(.5,.9,.08),F("#2a2140"),0,.75,0),c=N(new di(.42,.75),je("#7fd0ff"),0,.75,.045);a.add(o,c,N(new me(.05,.08,.3,6),F("#cccccc"),0,.15,0)),this.phoneScreen=c;let l=Ht({obj:a,dir:this.hill.clone(),h:1.28,r:1.3,kind:"phone",action:{label:()=>this.called?"Call Moha again":be().bars.length>=5?"Answer Moha's call":`No signal (${be().bars.length}/5 bars)`,fn:()=>this.answer()}});l.yaw=0;let d=[[nt(40,60),1],[nt(10,160),1],[nt(-20,250),1],[nt(-45,320),1],[gt(this.hill,Wt(this.hill),2.9,this.R),1.6]];this.bars=[],d.forEach(([g,p],v)=>{if(t.bars.includes(v))return;let y=new $;for(let w=0;w<4;w++)y.add(N(new Et(.12,.15+w*.13,.12),je(w<3?"#ffffff":"#ffd93b"),-.24+w*.16,(.15+w*.13)/2,0));let b=Ht({obj:y,dir:g,h:p,r:1.1,rh:2,bob:!0,spin:!0,kind:"bar",idx:v,touch:w=>this.takeBar(w)});this.bars.push(b)}),this.cloud=Ho("#7a8396",.95),this.cloud.scale.setScalar(1.3),this.g.add(this.cloud);let f=160,u=new Float32Array(f*6);this.drops=[];for(let g=0;g<f;g++)this.drops.push([Ct(-2.4,2.4),Ct(0,5),Ct(-2.4,2.4)]);this.rainGeo=new Te,this.rainGeo.setAttribute("position",new Ge(u,3)),this.rain=new xo(this.rainGeo,new Kr({color:"#cfe3ff",transparent:!0,opacity:.7})),this.cloud.add(this.rain),this.cloud.visible=!this.called,this.booths=[],[[nt(30,300),0],[nt(-30,120),1],[nt(55,200),2]].forEach(([g,p])=>{let v=new $,y=F("#e3242b");for(let[C,O]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])v.add(N(new Et(.12,2.3,.12),y,C,1.15,O));v.add(N(new Et(1.35,.2,1.35),y,0,2.35,0));let b=new De({color:"#bfe6ff",transparent:!0,opacity:.35});v.add(N(new Et(1.2,2.1,.04),b,0,1.1,-.6)),v.add(N(new Et(.04,2.1,1.2),b,-.6,1.1,0),N(new Et(.04,2.1,1.2),b,.6,1.1,0)),v.add(N(new Et(.35,.5,.15),F("#2a2140"),0,1.3,-.5));let w=Ee("CALLS",{bg:"#e3242b",color:"#fff",font:'800 36px "Baloo 2", sans-serif',pad:10,radius:10,scale:.4});w.position.y=2.7,v.add(w);let M=Ht({obj:v,dir:g,r:1.6,kind:"booth",idx:p,yaw:Ct(0,6),action:{label:"Check the call log",fn:()=>this.booth(p)}});h.solids.push({dir:g,r:.75,top:2.4}),this.booths.push(M)}),this.bedDir=nt(-4,180);let m=new $;m.add(N(new Et(1.4,.4,2.3),F("#8a5a3c"),0,.3,0)),m.add(N(new Et(1.3,.2,2.1),F("#fffaf3"),0,.6,0)),m.add(N(new Et(1.32,.22,1.3),F("#ff8fb5"),0,.64,.4)),m.add(N(new Et(.9,.18,.45),F("#ffffff"),0,.78,-.75)),Ht({obj:m,dir:this.bedDir,r:1.8,kind:"bed",action:{label:"Lie down for a bit",fn:()=>this.sleep()}}),h.solids.push({dir:this.bedDir,r:.9,top:.8}),this.flowers=[],this.called&&this.spawnFlowers(),this.rainbow=new $,["#ff6b6b","#ffb238","#ffe14d","#5fd3b0","#5b8dff","#b38bff"].forEach((g,p)=>{let v=N(new ke(this.R+9-p*.7,.36,6,60,Math.PI),je(g,{transparent:!0,opacity:.85}));this.rainbow.add(v)}),this.rainbow.quaternion.setFromUnitVectors(q(0,0,1),q(1,0,0)),this.rainbow.rotateOnWorldAxis(q(0,1,0),.4),this.rainbow.visible=this.called,this.g.add(this.rainbow);let x=ae(202),_=[];for(let g=0;g<14;g++)_.push([nt(-70+x()*145,x()*360),g%5===4?2.6:.9]);Wi(_),h.state.petGoblin||(this.goblin=new An(nt(20,90))),this.updateGoal()}applySun(t){let e=this.ground.geometry.attributes.color;for(let r=0;r<e.array.length;r++)e.array[r]=this.colsA[r]+(this.colsB[r]-this.colsA[r])*t;e.needsUpdate=!0;let i=new Ut("#38425e").lerp(new Ut("#4f9dff"),t),n=new Ut("#6b7894").lerp(new Ut("#bfe6ff"),t);h.skyMat.uniforms.top.value.copy(i),h.skyMat.uniforms.mid.value.copy(n),h.skyMat.uniforms.bot.value.copy(i),h.skyMat.uniforms.horizon.value=0,h.stars.material.opacity=.9*(1-t),this.grass&&this.grass.material.color.set("#5f8a6a").lerp(new Ut("#4fae5c"),t)}updateGoal(){let t=be().bars.length;this.goalText=Ce()?"Goal done! Explore or take the rocket":t<5?`Find the signal bars (${t}/5)`:"Answer Moha's call on the hill",Ze()}enter(){this.called?Ce()&&Ei(nt(70,180)):Di(Zi.arrive)}takeBar(t){let e=be();e.bars.push(t.idx),Ot(),L.play("tick_high",{important:!0}),L.play("sparkle",{vol:.5}),te(Re(t),{count:14,kind:"spark",colors:["#ffffff","#ffd93b"]}),We(t),Rt(e.bars.length>=5?"Full signal! Go to the phone on the hill":`Signal ${e.bars.length}/5`,e.bars.length>=5?"gold":""),e.bars.length>=5&&jt("bars"),li(),this.updateGoal()}async answer(){if(be().bars.length<5){Rt(Zi.noSignal),L.play("ui_error",{vol:.5});return}he(!0);let e=L.play("ring",{loop:!0,important:!0}),i=L.play("vibrate",{loop:!0,important:!0,vol:.6}),n=Ii(`<h3>Moha is calling...</h3><p style="margin:4px 0 10px;color:#6b6084">${this.called?"again":"incoming call"}</p><button class="btn" id="ans" style="background:#3ccf7a;color:#fff;font-size:20px;padding:12px 40px">Answer</button>`);await new Promise(m=>n.querySelector("#ans").addEventListener("click",m,{once:!0})),e&&e.stop(.05),i&&i.stop(.05),L.play("pickup",{important:!0}),ri();let r=Yn();r.obj.traverse(m=>{m.material&&m.material.isMeshLambertMaterial&&(m.material=m.material.clone(),m.material.transparent=!0,m.material.opacity=.8,m.material.emissive=new Ut("#2a6d99"),m.material.emissiveIntensity=.35)});let a=qt(h.player.dir,this.hill),o=gt(this.hill,a,1.5,this.R);this.g.add(r.obj),zt(r.obj,o,this.R,1.28),Me(r.obj,o,qt(o,h.player.dir)),h.player.facing.copy(qt(h.player.dir,o)),this.holo=r,te(r.obj.position.clone(),{count:24,kind:"spark",colors:["#7fd0ff","#ffffff"]}),L.play("sparkle",{important:!0});let c=wi(),l=c.clone().normalize(),d=r.obj.position.clone().sub(c).normalize(),f=new I().crossVectors(l,d).normalize(),u=c.clone().lerp(r.obj.position,.5);Ai(c.clone().addScaledVector(l,2.4).addScaledVector(d,-3.6).addScaledVector(f,2.6),u.clone().addScaledVector(l,1.3),2),L.duck(!0);for(let m of Zi.call)await It(r.obj,m,{pitch:.85,height:2.6,dur:2.2});L.duck(!1),this.called?await It(r.obj,Ae(["you again? hehe","I miss you already","go find the rest of our memories!"]),{pitch:.85,height:2.6}):(await ii({kicker:"Memory",title:Zi.card.title,quote:Zi.card.quote,reply:Zi.card.reply,photo:Qe.vc}),h.state.vcCall=!0,Ot(),jt("call",!0),this.clearing=!0,L.ambVolume("amb_rain",0,1.5),await L.setAmbience(["amb_rain","amb_birds"]),setTimeout(()=>L.setAmbience(["amb_birds"]),3500),await ge(2500),await It(h.rig.obj,Zi.sun,{pitch:1.25,dur:2}),this.spawnFlowers(),Rt("Flowers are growing where the rain fell. Pick 10 for a bouquet","",4200)),await ge(400),te(r.obj.position.clone(),{count:20,kind:"spark",colors:["#7fd0ff","#ffffff"]}),this.g.remove(r.obj),this.holo=null,Ji(),he(!1),this.updateGoal(),Ce()||Vi(Zi.memory).then(()=>this.updateGoal())}spawnFlowers(){let t=be(),e=ae(77);for(let i=0;i<14;i++){let n=nt(-65+e()*140,e()*360);if(t.picked.includes(i))continue;let r=_n(e);r.scale.setScalar(1.6);let a=Ht({obj:r,dir:n,r:1,kind:"flower",idx:i,touch:o=>this.pick(o)});(!this.called||this.clearing)&&(r.scale.setScalar(.01),a.grow=0),this.flowers.push(a)}}pick(t){if(t.grow!==void 0&&t.grow<1)return;be().picked.push(t.idx),h.state.flowers=Math.min(14,(h.state.flowers||0)+1),Ot(),L.play("snap",{important:!0}),L.play("cloth",{vol:.4}),te(Re(t).addScaledVector(t.dir,.6),{count:8,kind:"spark",colors:["#ff7eb6","#ffd93b","#ffffff"]}),We(t);let i=h.state.flowers;Rt(`Bouquet: ${i} flower${i>1?"s":""}`),i>=10&&jt("flowers"),li()}booth(t){let e=be();L.play("door",{important:!0}),e.booths.includes(t)||(e.booths.push(t),Ot()),Rt(`Call log: ${Zi.booths[t]}`,t===2?"gold":"",3e3),t===2&&!Ne("booth")?setTimeout(()=>ii({kicker:"Call log",title:Zi.longest.title,text:Zi.longest.text,photo:Qe.vc}).then(()=>jt("booth")),700):t!==2&&setTimeout(()=>It(h.rig.obj,Ae(["not the longest...","we have done longer","hmm, keep looking"]),{pitch:1.25}),400)}async sleep(){he(!0),h.rigOverride=!0,h.rig.mode="lie";let t=h.player;h.freeze=!0;let e=Wt(this.bedDir);t.dir.copy(gt(this.bedDir,e,1.45,this.R)),t.h=.72,t.facing.copy(Ye(e,t.dir).normalize()),L.play("cloth");for(let i=0;i<3;i++){L.play("breath",{vol:.7,rate:.8});let n=Ee("z",{color:"#ffffff",font:'800 70px "Baloo 2", sans-serif',pad:6,stroke:"#5b6a8a",strokeW:8,scale:.6}),r=new $;r.add(n);let a=Ht({obj:r,dir:t.dir.clone(),h:1.4,r:0,kind:"fx"});a.update=(o,c)=>{c.h+=o*.8,zt(c.obj,gt(c.dir,Wt(c.dir),Math.sin(c.t*2)*.3,this.R),this.R,c.h),n.material.opacity=Math.max(0,1-c.t/2.4),c.t>2.4&&We(c)},await ge(1300)}Rt(Zi.secret,"pink",3200),h.state.secrets.vc=!0,jt("secret"),h.freeze=!1,h.rigOverride=!1,t.dir.copy(gt(this.bedDir,Wt(this.bedDir),1.6,this.R)),t.h=0,t.grounded=!0,he(!1)}surfaceType(t){for(let[e,i]of this.puddles)if(oe(t,e,this.R)<i)return"water";return"grass"}update(t){let e=h.player;if(this.cloud.visible){let i=this.clearing?Math.min(1,this.clearT=(this.clearT||0)+t/3):0,n=gt(e.dir,h.player.facing,.6,this.R);zt(this.cloud,n,this.R,e.h+5.2+i*6);let r=this.rainGeo.attributes.position.array;for(let a=0;a<this.drops.length;a++){let o=this.drops[a];o[1]-=t*14,o[1]<-5.2-e.h*0&&(o[1]=0),r.set([o[0],o[1],o[2],o[0],o[1]-.45,o[2]],a*6)}this.rainGeo.attributes.position.needsUpdate=!0,this.rain.material.opacity=.7*(1-i),this.clearing&&(this.sunK=i,this.applySun(i),this.cloud.children.forEach(a=>a.material&&(a.material.opacity=.95*(1-i))),i>=1&&(this.cloud.visible=!1,this.rainbow.visible=!0,this.rainbow.scale.setScalar(.01)))}this.rainbow.visible&&this.rainbow.scale.x<1&&this.rainbow.scale.setScalar(Math.min(1,this.rainbow.scale.x+t*.5));for(let i of this.flowers)i.alive&&i.grow!==void 0&&i.grow<1&&(this.sunK>=1||!this.clearing)&&(i.grow=Math.min(1,i.grow+t*(.6+i.idx%4*.15)),i.obj.scale.setScalar(Math.max(.01,1.6*i.grow)));this.phoneScreen&&this.phoneScreen.material.color.setHSL(.55,.9,be().bars.length>=5&&!this.called?.6+Math.sin(h.time*6)*.2:.65),this.holo&&this.holo.update(t)}hint(){if(be().bars.length<5){let i=null,n=1e9;for(let r of this.bars)if(r.alive){let a=oe(r.dir,h.player.dir,this.R);a<n&&(n=a,i=r)}if(i)return i.dir}if(!this.called)return this.hill;let e=this.flowers.find(i=>i.alive);return!Ne("flowers")&&e?e.dir:Ne("booth")?Ne("secret")?h.rocket&&h.rocket.alive?h.rocket.dir:null:this.bedDir:this.booths[2].dir}dispose(){h.stars.material.opacity=.9}};var Xo=class extends ci{constructor(t){super(t),this.R=18,this.music="music_b",this.ambience=["amb_birds"],this.surface="grass",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#4fb4ff","#ffe7a8","#4fb4ff"),h.stars.material.opacity=0;let t=be();t.jokes=t.jokes||0,t.bounces=t.bounces||0,t.kicks=t.kicks||0,t.hands=t.hands||0,this.addGround(["#ffd45e","#ffc94d","#ffe08a","#ffb84d"],41,16),an(this,500,42,["#e0a33a"]);let e=[[q(0,1,0),3],[nt(40,0),4],[nt(-12,120),4],[nt(8,240),3],[nt(46,165),6],[nt(-36,158),4]];this.scatter(w=>xn(w,"#ff9f43","#8a5a3c"),10,43,{avoid:e.concat([[q(0,1,0),7]]),solid:.35,occ:1.2}),this.scatter(w=>_n(w),30,44,{avoid:e}),this.hahas=[];let i=ae(45);for(let w=0;w<9;w++){let M=Ee(Ae(["HA","HAHA","HAHAHA","LOL","hehe"]),{color:"#ffffff",font:'800 80px "Baloo 2", sans-serif',pad:10,stroke:"#ffb238",strokeW:10,scale:1}),C=new $;C.add(M);let O=nt(-70+i()*140,i()*360);this.put(C,O,7+i()*4),this.hahas.push({g:C,s:M,d:O,h:7+i()*4,ph:i()*6})}this.dojo=nt(40,0);let n=Cn(this.R,.12,2.6,"#e3242b",.6,"#b51d23");this.stat(this.put(n,this.dojo)),ki({dir:this.dojo.clone(),r:2.6,top:.12,thick:.6,type:"wood",noSide:!0}),this.moha=Yn();let r=gt(this.dojo,qt(this.dojo,q(0,1,0)).applyAxisAngle(this.dojo,Math.PI),.9,this.R);this.mohaDir=r,this.g.add(this.moha.obj),this.mohaE=Ht({obj:this.moha.obj,dir:r,h:.12,r:2.6,kind:"moha",noPlace:!0,action:{label:"Help Moha with his spinning kick",fn:()=>this.kickGame()}}),this.mohaFace=qt(r,q(0,1,0));let a=Ee("Spinning Kick Dojo",{bg:"#ffffff",font:'800 40px "Baloo 2", sans-serif',pad:14,radius:16,scale:.5}),o=new $;a.position.y=3.6,o.add(a),this.put(o,this.dojo),this.handDir=nt(-12,120);let c=Cn(this.R,.12,2.4,"#5b8dff",.6,"#3d6ad6");this.stat(this.put(c,this.handDir)),ki({dir:this.handDir.clone(),r:2.4,top:.12,thick:.6,type:"wood",noSide:!0}),this.moha2=Yn(),this.moha2Dir=gt(this.handDir,Wt(this.handDir),.7,this.R),this.g.add(this.moha2.obj),this.handE=Ht({obj:this.moha2.obj,dir:this.moha2Dir,h:.12,r:2.6,kind:"moha2",noPlace:!0,action:{label:"Handstand challenge with Moha",fn:()=>this.handGame()}});let l=Ee("Handstand Challenge",{bg:"#ffffff",font:'800 40px "Baloo 2", sans-serif',pad:14,radius:16,scale:.5}),d=new $;l.position.y=3.6,d.add(l),this.put(d,this.handDir),this.jokeDir=nt(8,240);let f=new $;f.add(N(new Et(1.3,2.4,.9),F("#ff5d8f"),0,1.2,0)),f.add(N(new di(.9,1.1),new De({color:"#bfe6ff",emissive:"#4a7fa8",emissiveIntensity:.3}),-.1,1.5,.46)),f.add(N(new Et(.2,.6,.1),F("#2a2140"),.48,1.4,.46));let u=Ee("JOKES",{bg:"#ffd93b",font:'800 44px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45});u.position.y=2.75,f.add(u),Ht({obj:f,dir:this.jokeDir,r:1.8,kind:"jokes",yaw:0,action:{label:"Get a joke",fn:()=>this.joke()}}),h.solids.push({dir:this.jokeDir,r:.8,top:2.4}),this.pisteDir=nt(46,165),this.pisteT=qt(this.pisteDir,q(0,1,0));let m=new $;m.add(N(new Et(1.8,.06,8.5),F("#cfd6e2"),0,.03,0));for(let w of[-3,0,3])m.add(N(new Et(1.8,.065,.05),F("#ffffff"),0,.035,w));this.put(m,this.pisteDir),Me(m,this.pisteDir,this.pisteT),this.stat(m);let x=Ee("Fencing Piste",{bg:"#ffffff",font:'800 40px "Baloo 2", sans-serif',pad:14,radius:16,scale:.5}),_=new $;x.position.y=3.2,_.add(x),this.put(_,gt(this.pisteDir,q().crossVectors(this.pisteDir,this.pisteT),1.6,this.R)),this.moha3=Yn(),this.moha3.mode="guard",this.m3Dir=gt(this.pisteDir,this.pisteT,2.2,this.R),this.g.add(this.moha3.obj),this.mohaFoil=Zl(),this.moha3.p.arms[1].add(this.mohaFoil),this.mohaFoil.position.y=-.44,Ht({obj:this.moha3.obj,dir:this.m3Dir,h:0,r:2.6,kind:"moha3",noPlace:!0,action:{label:"Fencing duel with Moha",fn:()=>this.duel()}}),this.gymDir=nt(-36,158);let g=new $;g.add(N(new Et(.55,.12,1.6),F("#2a2a33"),.9,.5,0));for(let w of[-.6,.6])g.add(N(new Et(.1,.5,.1),F("#9aa0ab"),.9,.25,w));let p=new $;for(let w=0;w<4;w++){let M=Uo(["#e94b4b","#5b8dff","#2a2a33","#ff9db5"][w]);M.position.set(0,.35+w*.22,0),p.add(M)}p.add(N(new Et(.1,1.2,.5),F("#9aa0ab"),-.25,.6,0)),p.position.set(-1.1,0,0),g.add(p);let v=Ee("Moha's Gym",{bg:"#ffd93b",font:'800 40px "Baloo 2", sans-serif',pad:14,radius:16,scale:.5});v.position.y=3.1,g.add(v),this.put(g,this.gymDir,0,.6),this.stat(g),h.solids.push({dir:gt(this.gymDir,Wt(this.gymDir).applyAxisAngle(this.gymDir,.6),1,this.R),r:.5,top:.6}),this.moha4=Yn(),this.moha4.mode="lift",this.m4Dir=gt(this.gymDir,Wt(this.gymDir).applyAxisAngle(this.gymDir,.6+Math.PI/2),.4,this.R),this.g.add(this.moha4.obj);for(let w of[0,1]){let M=Uo();M.position.y=-.46,M.rotation.y=Math.PI/2,this.moha4.p.arms[w].add(M)}Ht({obj:this.moha4.obj,dir:this.m4Dir,h:0,r:2.4,kind:"moha4",noPlace:!0,action:{label:()=>be().gym?"Lift with Moha":"Cheer for Moha",fn:()=>this.gymTime()}}),this.shrooms=[],[nt(-40,10),nt(-50,200),nt(20,300),nt(-22,62)].forEach((w,M)=>{let C=new $;C.add(N(new me(.35,.45,1,10),F("#fff3df"),0,.5,0));let O=new Kt(new we(1.25,18,10,0,Math.PI*2,0,Math.PI/2),F("#ff5a5a"));O.position.y=.85,O.scale.y=.45,C.add(O);for(let E=0;E<6;E++){let P=E/6*Math.PI*2,G=N(new we(.15,8,6),F("#ffffff"),Math.cos(P)*.75,1.22,Math.sin(P)*.75);G.scale.y=.4,C.add(G)}this.put(C,w);let T=ki({dir:w.clone(),r:1.25,top:1.2,thick:1.2,bounce:17,type:"grass",onBounce:()=>this.bounce(C)});this.shrooms.push({g:C,d:w,pf:T,sq:0})});let y=[];this.shrooms.forEach(w=>{y.push([w.d,5.4]),y.push([gt(w.d,Wt(w.d),1.2,this.R),6.2])});let b=ae(303);for(let w=0;w<7;w++)y.push([nt(-65+b()*135,b()*360),.9]);Wi(y),h.state.petGoblin||(this.goblin=new An(nt(-30,280))),this.laughEmotes=0,this.updateGoal()}get meter(){return h.state.lol||0}addLaugh(t){if(Ce()){Mi("Laugh meter: full",1);return}h.state.lol=Math.min(100,this.meter+t),Ot(),Mi("Laugh meter",this.meter/100),L.play("laugh_f",{vol:.35,delay:.2}),li(),this.meter>=100&&this.full(),this.updateGoal()}async full(){jt("meter",!0),he(!0);for(let t=0;t<6;t++)setTimeout(()=>{let e=gt(h.player.dir,Wt(h.player.dir).applyAxisAngle(h.player.dir,t),5,this.R);te(e.clone().multiplyScalar(this.R+6),{count:40,kind:"spark",speed:7}),L.play("fireworks",{vol:.7})},t*350);L.play("laugh_m",{important:!0}),L.play("laugh_f",{important:!0,delay:.3}),this.moha.play("laugh",4),this.moha2.play("laugh",4),h.rig.play("laugh",3),await ge(1800),await It(this.moha.obj,Ue.full,{pitch:.85,height:2.6}),he(!1),await Vi(Ue.memory),this.updateGoal()}updateGoal(){this.goalText=Ce()?"Goal done! Explore or take the rocket":`Fill the laugh meter (${Math.round(this.meter)}%)`,Mi(Ce()?"Laugh meter: full":"Laugh meter",Ce()?1:this.meter/100),Ze()}enter(){Di(Ue.arrive),Ce()&&Ei(nt(70,180)),this.later(()=>!h.locked&&It(this.moha.obj,"heyyy over here! watch my kick",{pitch:.85,height:2.6}),6e3)}bounce(t){L.play("boing",{important:!0});let e=this.shrooms.find(n=>n.g===t);e&&(e.sq=1);let i=be();i.bounces++,Ot(),i.bounces<=20&&this.addLaugh(2),i.bounces>=10&&jt("bounce")}async kickGame(){he(!0);let t=be();(()=>{let n=this.moha.obj.position.clone(),r=this.mohaDir.clone(),a=q().crossVectors(r,this.mohaFace).normalize();Ai(n.clone().addScaledVector(r,2.2).addScaledVector(a,6).addScaledVector(this.mohaFace,1.5),n.clone().addScaledVector(r,1.3),3)})(),await It(this.moha.obj,Ue.kickStart,{pitch:.85,height:2.6,dur:1.6});let i=3;for(;i>0;){let n=await this.timingBar(i);if(n==="quit")break;if(i--,t.kicks++,Ot(),await this.doKick(n==="perfect"),n==="perfect"){t.kickLanded=!0,Ot(),L.play("applause",{important:!0}),mi("kungfu"),jt("kick",!0),this.addLaugh(20),await It(this.moha.obj,Ue.kickWin,{pitch:.85,height:2.6}),t.kickCard||(t.kickCard=!0,Ot(),await ii({kicker:"Memory",title:Ue.kickCard.title,quote:Ue.kickCard.quote,reply:Ue.kickCard.reply,photo:Qe.lol}),jt("kick"));break}else this.addLaugh(12),await It(this.moha.obj,Ae(Ue.kickFail),{pitch:.85,height:1.4,dur:1.4}),!t.kickCard&&t.kicks>=2&&(t.kickCard=!0,Ot(),await ii({kicker:"Memory",title:Ue.kickCard.title,quote:Ue.kickCard.quote,reply:Ue.kickCard.reply,photo:Qe.lol}));this.moha.mode="idle",this.moha.emote=null}ri(),this.moha.mode="idle",this.mohaH=0,Ji(),he(!1)}timingBar(t){return new Promise(e=>{let i=Ii(`<h3>Tap at the right moment!</h3><p style="margin:0;color:#6b6084;font-size:14px">Land in the dark green zone for a perfect kick. Tries left: ${t}</p>
        <div class="tbar"><div class="zone" style="left:30%;width:40%"></div><div class="zone perfect" style="left:44%;width:12%"></div><div class="mark" id="mk"></div></div>
        <div class="row" style="display:flex;gap:10px;justify-content:center"><button class="btn pink" id="kick" style="font-size:22px;padding:12px 40px">KICK!</button><button class="btn small" id="quit">Done</button></div>`),n=0,r=1,a=0,o=performance.now(),c=i.querySelector("#mk"),l=f=>{let u=Math.min(.05,(f-o)/1e3);o=f,n+=r*u*1.25,n>1&&(n=1,r=-1),n<0&&(n=0,r=1),c.style.left=n*100+"%",a=requestAnimationFrame(l)};a=requestAnimationFrame(l);let d=f=>{cancelAnimationFrame(a),ri(),e(f)};i.querySelector("#kick").addEventListener("pointerdown",f=>{f.preventDefault();let u=n>=.44&&n<=.56?"perfect":"fail";d(u)}),i.querySelector("#quit").addEventListener("click",()=>d("quit"))})}doKick(t){return new Promise(e=>{let i=this.moha,n=performance.now();L.play("effort",{important:!0}),L.play("whoosh",{delay:.15}),L.play("whoosh",{delay:.45});let r=()=>{let a=(performance.now()-n)/1e3;a<.9?(i.mode="kick",i.spin=a*Math.PI*4.4,this.mohaH=Math.sin(Math.min(1,a/.9)*Math.PI)*1.2):t?(this._thud||(this._thud=!0,L.play("kick",{important:!0}),L.play("land_wood")),i.mode="idle",i.play("dance",2),this.mohaH=0):(this._thud||(this._thud=!0,L.play("thud",{important:!0}),L.play("kick",{vol:.5}),L.play("laugh_f",{delay:.4})),i.mode="fallen",this.mohaH=0),a<1.7?requestAnimationFrame(r):(this._thud=!1,e())};r()})}async handGame(){he(!0);let t=be(),e=h.player,i=Wt(this.moha2Dir);e.dir.copy(gt(this.moha2Dir,i,1.2,this.R)),e.h=.12,e.vel.set(0,0,0);let n=this.moha2Dir.clone(),r=q().crossVectors(n,i).normalize();e.facing.copy(r),this.handFace=r;let a=this.moha2Dir.clone().multiplyScalar(this.R).lerp(e.dir.clone().multiplyScalar(this.R),.5),o=a.clone().normalize();Ai(a.clone().addScaledVector(o,1.7).addScaledVector(r,-6.2),a.clone().addScaledVector(o,.9),3),await It(this.moha2.obj,Ue.handStart,{pitch:.85,height:2.6,dur:1.4}),h.rigOverride=!0,h.rig.mode="hand",this.moha2.mode="hand",L.play("cloth",{important:!0}),await this.balance()&&await It(this.moha2.obj,Ue.handSneeze,{pitch:.85,height:1.2,dur:1}),h.rig.mode="fallen",this.moha2.mode="fallen",L.play("thud",{important:!0}),L.play("thud",{important:!0,delay:.25}),L.play("laugh_m",{delay:.6}),L.play("laugh_f",{delay:.9}),h.state.stats.falls++,await ge(1200);for(let l=0;l<Ue.handEnd.length;l++){let d=l===2;await It(d?h.rig.obj:this.moha2.obj,Ue.handEnd[l],{pitch:d?1.25:.85,height:1.3,dur:1.2})}t.hands++,Ot(),this.addLaugh(t.hands===1?25:10),t.hands===1&&await ii({kicker:"Memory",title:Ue.handCard.title,quote:Ue.handCard.quote,reply:Ue.handCard.reply,photo:Qe.lol}),jt("hand"),h.rigOverride=!1,this.moha2.mode="idle",h.rig.tilt=0,this.moha2.tilt=0,Ji(),he(!1)}balance(){return new Promise(t=>{let e=Ii(`<h3>Stay up! Hold left or right to balance</h3><div class="tbar"><div class="zone" style="left:25%;width:50%"></div><div class="mark" id="mk"></div></div>
        <div class="holdbtns"><button id="bl" aria-label="Lean left">\u25C0</button><button id="br" aria-label="Lean right">\u25B6</button></div><p id="htime" style="margin:8px 0 0;font-weight:800">0.0s</p>`),i=0,n=0,r=0,a=0,o=performance.now(),c=0,l=Ct(-1,1),d=e.querySelector("#bl"),f=e.querySelector("#br"),u=e.querySelector("#mk"),m=e.querySelector("#htime"),x=(g,p)=>{g.addEventListener("pointerdown",y=>{y.preventDefault(),a=p,g.classList.add("on")});let v=()=>{a===p&&(a=0),g.classList.remove("on")};g.addEventListener("pointerup",v),g.addEventListener("pointerleave",v),g.addEventListener("pointercancel",v)};x(d,-1),x(f,1);let _=g=>{let p=Math.min(.05,(g-o)/1e3);o=g,r+=p;let v=0;if((At.keys.has("ArrowLeft")||At.keys.has("KeyA"))&&(v=-1),(At.keys.has("ArrowRight")||At.keys.has("KeyD"))&&(v=1),Math.random()<p*.8&&(l=Ct(-1.2,1.2)),n+=(l*.9+i*1.6+(a||v)*2.6)*p,n*=1-1.2*p,i+=n*p,u.style.left=50+i*50+"%",m.textContent=r.toFixed(1)+"s",h.rig.tilt=i*.35,this.moha2.tilt=-i*.3+Math.sin(r*3)*.05,Math.abs(i)>=1){cancelAnimationFrame(c),ri(),t(!1);return}if(r>=8){cancelAnimationFrame(c),ri(),t(!0);return}c=requestAnimationFrame(_)};c=requestAnimationFrame(_)})}async duel(){he(!0);let t=h.player,e=gt(this.pisteDir,this.pisteT,-2.2,this.R);t.dir.copy(e),t.h=0,t.vel.set(0,0,0),t.facing.copy(qt(e,this.m3Dir)),h.rigOverride=!0,h.rig.mode="guard";let i=Zl();h.rig.p.arms[1].add(i),i.position.y=-.44;let n=this.pisteDir.clone(),r=q().crossVectors(n,this.pisteT).normalize(),a=this.pisteDir.clone().multiplyScalar(this.R);Ai(a.clone().addScaledVector(n,3.2).addScaledVector(r,10.5),a.clone().addScaledVector(n,1),3),await It(this.moha3.obj,Ue.fenceStart,{pitch:.85,height:2.7});let o=0,c=0,l=[["attack","Moha raises his blade... he is about to ATTACK","parry"],["parry","Moha hides behind his guard... he will PARRY","feint"],["feint","Moha wiggles his foil... he will FEINT","lunge"]];for(;o<5;){let d=Ae(l),u=await new Promise(x=>{Ii(`<h3>Touches: you ${o} - ${c} Moha</h3><p style="margin:2px 0 10px;color:#6b6084;font-weight:700">${d[1]}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn pink small" data-f="lunge">Lunge</button><button class="btn small" data-f="parry">Parry</button><button class="btn small yellow" data-f="feint">Feint</button></div><p style="margin:8px 0 0;font-size:13px;color:#8b819e">Parry beats an attack, a feint beats a parry, a lunge beats a feint.</p>`).querySelectorAll("[data-f]").forEach(g=>g.addEventListener("click",()=>{ri(),x(g.dataset.f)},{once:!0}))})===d[2],m=performance.now();L.play("whoosh",{important:!0}),await new Promise(x=>{let _=()=>{let g=(performance.now()-m)/1e3,p=Math.sin(Math.min(1,g/.5)*Math.PI);u?(h.rig.mode=g<.5?"lunge":"guard",t.dir.copy(gt(e,this.pisteT,p*1.4,this.R)),this.moha3.mode="guard"):(this.moha3.mode=g<.5?"lunge":"guard",this.m3Off=p*1.4,h.rig.mode="guard"),g<.75?requestAnimationFrame(_):(this.m3Off=0,t.dir.copy(e),x())};_()}),L.play("kick",{important:!0,vol:.6}),u?(o++,te(this.moha3.obj.position.clone().addScaledVector(n,1.4),{count:14,kind:"spark",colors:["#ffffff","#ff5d8f"]}),Rt(`Touche! ${o}-${c}`,"gold",1500),It(this.moha3.obj,Ae(Ue.fenceHit),{pitch:.85,height:2.7,dur:1.2})):(c++,Rt(`Moha scores. ${o}-${c}`,"",1500),this.moha3.play("flex",1.4),It(this.moha3.obj,Ae(Ue.fenceMiss),{pitch:.85,height:2.7,dur:1.2})),await ge(1300)}L.play("fanfare",{important:!0}),h.rig.mode="idle",h.rig.play("dance",2),await It(this.moha3.obj,Ue.fenceWin,{pitch:.85,height:2.7}),h.rig.p.arms[1].remove(i),jt("fence"),this.addLaugh(15),h.rigOverride=!1,Ji(),he(!1)}async gymTime(){let t=be();he(!0);let e=this.m4Dir.clone(),i=qt(this.m4Dir,h.player.dir);if(Ai(this.moha4.obj.position.clone().addScaledVector(e,2.2).addScaledVector(i,4.5).addScaledVector(q().crossVectors(e,i).normalize(),2),this.moha4.obj.position.clone().addScaledVector(e,1.3),3),t.gym){h.rigOverride=!0,h.rig.mode="lift";let n=Uo("#ff9db5");n.scale.setScalar(.6),n.position.y=-.46,n.rotation.y=Math.PI/2,h.rig.p.arms[1].add(n),await ge(2200),h.rig.p.arms[1].remove(n),h.rigOverride=!1,Rt(Ue.gymHer,"",3500),this.moha4.play("dance",2),await It(this.moha4.obj,"NEW WORLD RECORD",{pitch:.85,height:2.7})}else{for(let n=0;n<3;n++)L.play("effort",{important:!0}),await ge(500);this.moha4.play("flex",2.5),L.play("applause",{vol:.5});for(let n=0;n<2;n++)await It(this.moha4.obj,Ae(Ue.gym),{pitch:.85,height:2.7,dur:1.3});t.gym=1,Ot(),jt("gym"),this.addLaugh(10)}Ji(),he(!1)}joke(){let t=be(),e=Ue.jokes[t.jokes%Ue.jokes.length];t.jokes++,Ot(),L.play("vend",{important:!0}),L.play("banjo",{delay:.5}),t.jokes<=4&&this.addLaugh(8),t.jokes>=3&&jt("jokes"),ii({kicker:`Joke #${t.jokes}`,title:"From the joke machine",text:e,photo:Qe.lol,button:"haha"})}onEmote(t){t==="laugh"&&(this.laughEmotes++,clearTimeout(this.lt),this.lt=setTimeout(()=>this.laughEmotes=0,15e3),this.laughEmotes>=3&&!Ne("secret")?(jt("secret"),h.state.secrets.lol=!0,Rt("Secret! The whole planet laughs with you","pink",3500),this.moha.play("laugh",4),this.moha2.play("laugh",4),L.play("laugh_m",{important:!0}),L.play("laugh_f",{important:!0,delay:.3}),L.play("laugh_m",{important:!0,delay:.8}),this.hahaParty=4):this.laughEmotes<3&&Rt(`Laugh ${this.laughEmotes}/3...`))}update(t){let e=this.mohaDir;if(zt(this.moha.obj,e,this.R,.12+(this.mohaH||0)),Me(this.moha.obj,e,this.mohaFace),!h.locked){let n=qt(e,h.player.dir);this.mohaFace.lerp(n,.04).normalize()}this.moha.update(t),zt(this.moha2.obj,this.moha2Dir,this.R,.12),Me(this.moha2.obj,this.moha2Dir,this.handFace&&h.rigOverride?this.handFace:qt(this.moha2Dir,h.player.dir)),this.moha2.update(t);let i=gt(this.m3Dir,this.pisteT,-(this.m3Off||0),this.R);zt(this.moha3.obj,i,this.R,0),Me(this.moha3.obj,i,this.pisteT.clone().negate()),this.moha3.update(t),zt(this.moha4.obj,this.m4Dir,this.R,0),Me(this.moha4.obj,this.m4Dir,qt(this.m4Dir,h.player.dir)),this.moha4.emote||(this.moha4.mode="lift"),this.moha4.update(t),this.hahaParty>0&&(this.hahaParty-=t);for(let n of this.hahas){let r=this.hahaParty>0?1.4:.3;zt(n.g,n.d,this.R,n.h+Math.sin(h.time*(2+r*4)+n.ph)*r)}for(let n of this.shrooms)n.sq>0&&(n.sq=Math.max(0,n.sq-t*3),n.g.scale.set(1+n.sq*.2,1-n.sq*.25,1+n.sq*.2))}hint(){return be().kicks?Ne("fence")?be().hands?be().jokes<3?this.jokeDir:be().bounces<10?this.shrooms[0].d:h.rocket&&h.rocket.alive?h.rocket.dir:null:this.handDir:this.pisteDir:this.dojo}dispose(){Mi(null),h.stars.material.opacity=.9,h.rigOverride=!1,h.rig.tilt=0}};var Cr=["#ff6b6b","#ffd93b","#5fd3b0","#5b8dff","#b38bff","#ff9f43"],qo=class extends ci{constructor(t){super(t),this.R=22,this.music="music_a",this.ambience=["amb_lava"],this.surface="grass",this.A=nt(56,0),this.spawn={dir:nt(66,0),facing:qt(nt(66,0),nt(0,0))}}cdir(t,e=0){return this.A.clone().applyAxisAngle(this.N,t/this.R).addScaledVector(this.N,Math.tan(e/this.R)).normalize()}coords(t){let e=Math.asin(Math.max(-1,Math.min(1,t.dot(this.N))))*this.R,i=t.clone().addScaledVector(this.N,-t.dot(this.N)).normalize();return{s:Math.atan2(i.dot(this.T),i.dot(this.A))*this.R,l:e}}build(){Gi("#59b8ff","#d9f3ff","#59b8ff"),h.stars.material.opacity=0,this.T=qt(this.A,nt(0,0)),this.N=q().crossVectors(this.A,this.T).normalize();let t=be();t.coins=t.coins||[],this.addGround(["#6cc46f","#7fd07a","#5fb862","#8fd888"],51,18),an(this,500,52,["#4fae5c"],[[this.cdir(32),40]]);let e=[],i=[],n=80;for(let p=0;p<=n;p++){let v=-1+p/n*69;for(let y of[-5.6,5.6]){let w=this.cdir(v,y).multiplyScalar(this.R+.06);e.push(w.x,w.y,w.z)}if(p<n){let y=p*2;i.push(y,y+1,y+2,y+1,y+3,y+2)}}let r=new Te;r.setAttribute("position",new ne(e,3)),r.setIndex(i),r.computeVertexNormals(),this.lavaMat=new De({color:"#ff5a1f",emissive:"#ff3300",emissiveIntensity:.8,side:Fe}),this.g.add(new Kt(r,this.lavaMat));let a=ae(53);for(let p=0;p<26;p++){let v=nt(-80+a()*160,a()*360),y=this.coords(v);if(y.s>-3&&y.s<70&&Math.abs(y.l)<9||oe(v,this.spawn.dir,this.R)<8)continue;let b=new $,w=1+Math.floor(a()*3);for(let M=0;M<w;M++)b.add(N(new Et(1,1,1),F(Cr[Math.floor(a()*Cr.length)]),(a()-.5)*.6,.5+M,(a()-.5)*.6));a()>.5&&(b.add(N(new Et(.4,1.4,.4),F("#8a5a3c"),0,.7,0)),b.children.slice(0,w).forEach(M=>M.position.y+=1.2)),this.stat(this.put(b,v,0,a()*6)),h.solids.push({dir:v,r:.7,top:w+1.2,occ:.9})}let o=[[0,0,.5,2.2,"pad",0],[4.4,0,1,1.3],[8.6,.8,1.6,1.3],[12.8,-.6,2.2,1.3],[17,.4,2.8,1.3],[21.4,0,3.3,2.3,"pad",1],[26,0,3.5,1.45,"move",2.2,3.2,0],[30.4,0,3.9,1.35,"vanish"],[34.6,0,4.3,1.45,"move",2.4,2.8,1.2],[38.8,0,4.7,1.35,"vanish"],[43.2,0,5.1,2.4,"pad",2],[48.8,0,5.3,3.3,"spin"],[54.2,0,5.9,1.35],[58.4,.8,6.6,1.35],[63,0,7.3,2.9,"top"]];this.course=[],this.checkpoints=[],o.forEach(([p,v,y,b,w,M,C,O],T)=>{let E=this.cdir(p,v),P=new $,G=w==="pad"?"#ffffff":w==="top"?"#ffd93b":Cr[T%Cr.length],Y=w==="pad"||w==="spin"||w==="top",D=Y?N(new me(b,b,.8,32),F(G)):N(new Et(b*1.6,.8,b*1.6),F(G,{unique:w==="vanish"}));D.position.y=-.4,P.add(D),w==="vanish"&&(D.material.transparent=!0),(w==="pad"||w==="top")&&P.add(N(new me(.25,.25,y,8),F("#d9d4e6"),0,-y/2,0)),this.put(P,E,y,0);let B=ki({dir:E.clone(),r:Y?b:b*.95,top:y,thick:.8,type:w==="pad"||w==="top"?"hard":"block"}),V={s:p,l:v,top:y,rad:b,kind:w,g:P,pf:B,body:D,base:E.clone(),a:M,b:C,c:O,t:0};if(w==="pad"){let J=new $;J.add(N(new me(.05,.05,2,6),F("#eeeeee"),0,1,0));let Q=N(new di(.8,.5),F("#ff5d8f",{side:Fe}),.4,1.7,0);J.add(Q),J.position.set(b*.7,0,0),P.add(J),V.cloth=Q,this.checkpoints[M]=V,B.onLand=()=>this.reachCheckpoint(M)}if(w==="vanish"&&(B.onLand=()=>{V.state!=="warn"&&V.state!=="gone"&&(V.state="warn",V.t=.9)}),w==="top"){B.onLand=()=>this.reachTop(),this.tiles=[];for(let J=-2;J<=2;J++)for(let Q=-2;Q<=2;Q++){if(J*J+Q*Q>5)continue;let K=N(new Et(.9,.05,.9),je(Ae(Cr)),J,.03,Q);P.add(K),this.tiles.push(K)}this.topItem=V}if(w==="spin"){let J=new $;J.add(N(new Et(6.2,.35,.35),F("#ff5a6e"),0,.55,0)),J.add(N(new me(.25,.25,.8,10),F("#2a2140"),0,.4,0)),P.add(J),V.bar=J,V.ang=0}this.course.push(V)}),this.bm=Uu(),this.g.add(this.bm),this.cp=t.cp||0,this.placeBM(),this.coins=[],[[4.4,0,2.1],[8.6,.8,2.7],[12.8,-.6,3.3],[17,.4,3.9],[21.4,1.2,5.6],[30.4,0,5],[38.8,0,5.8],[43.2,-1,7.4],[54.2,0,7],[63,1,9.6]].forEach(([p,v,y],b)=>{if(t.coins.includes(b))return;let w=new $,M=N(new me(.35,.35,.08,20),F("#ffcc33",{emissive:"#996600",emissiveIntensity:.4}));M.rotation.x=Math.PI/2,w.add(M);let C=Ht({obj:w,dir:this.cdir(p,v),h:y,r:1,rh:1.6,bob:!0,spin:!0,kind:"coin",idx:b,touch:O=>this.coin(O)});this.coins.push(C)}),this.pipeDir=gt(this.spawn.dir,this.T.clone().negate(),9,this.R);let l=new $;l.add(N(new me(.8,.8,1.2,20),F("#3fbf4a"),0,.6,0)),l.add(N(new me(.95,.95,.35,20),F("#35a83f"),0,1.3,0)),l.add(N(new $i(.7,20),je("#0b2a0e"),0,1.48,0)).children[0],l.children[2].rotation.x=-Math.PI/2,Ht({obj:l,dir:this.pipeDir,r:1.7,kind:"pipe",action:{label:"Jump into the pipe",fn:()=>this.shortcut()}}),h.solids.push({dir:this.pipeDir,r:.85,top:1.5});let d=this.course[this.course.length-1],f=this.cdir(d.s,d.l+1.9),u=l.clone();u.scale.setScalar(.7),Ht({obj:u,dir:f,h:d.top,r:1.4,rh:1.5,kind:"pipe",action:{label:"Ride the pipe back down",fn:()=>this.shortcut()}});let m=new $;for(let p=-2;p<=2;p++)for(let v=0;v<2;v++)m.add(N(new Et(1,1,1),F(Cr[(p+v+6)%6]),p,.5+v,0));let x=gt(this.spawn.dir,this.T.clone().negate(),6,this.R);this.put(m,x,0,0),Me(m,x,q().crossVectors(x,this.T)),this.stat(m),h.solids.push({dir:gt(x,this.N,1.4,this.R),r:.7,top:2},{dir:x,r:.7,top:2},{dir:gt(x,this.N,-1.4,this.R),r:.7,top:2}),this.dancer=Ds(),this.g.add(this.dancer.obj);let _=[[this.cdir(4.4),1.9],[this.cdir(17,.4),3.7],[this.cdir(26),4.4],[this.cdir(34.6),5.2],[this.cdir(48.8,2),6.2],[this.cdir(58.4,.8),7.5]],g=ae(404);for(;_.length<14;){let p=nt(-75+g()*150,g()*360),v=this.coords(p);v.s>-2&&v.s<68&&Math.abs(v.l)<7||_.push([p,_.length%4===0?2.6:.9])}Wi(_),this.falls={},this.updateGoal()}rocketDir(){return gt(this.spawn.dir,this.N,4,this.R)}placeBM(){let t=this.checkpoints[this.cp]||this.checkpoints[0],e=this.cdir(t.s,t.l-1.4);zt(this.bm,e,this.R,t.top),Me(this.bm,e,this.T.clone().negate()),this.bmDir=e}updateGoal(){this.goalText=Ce()?"Goal done! Explore or take the rocket":"Reach the top of the block course",Ze()}enter(){Di($n.arrive),Ce()&&Ei(this.rocketDir()),this.later(()=>!h.locked&&It(this.bm,$n.cheer[0],{pitch:.85,height:2.9}),5200)}reachCheckpoint(t){this.cp>=t&&this.cpSaid===t||(this.cpSaid=t,t>this.cp&&(this.cp=t,be().cp=t,Ot(),L.play("checkpoint",{important:!0}),te(wi().addScaledVector(h.player.dir,1),{count:18,kind:"spark"}),Rt(`Checkpoint ${t}!`,"gold"),this.placeBM(),It(this.bm,$n.cheer[Math.min($n.cheer.length-1,t===2?3:1)],{pitch:.85,height:2.9}),li()))}async reachTop(){if(this.atTop)return;this.atTop=!0;let t=!Ce();this.cp=3,L.play("fanfare",{important:!0}),te(wi().addScaledVector(h.player.dir,1.5),{count:60,kind:"confetti"}),It(h.rig.obj,$n.top,{pitch:1.25});let e=this.topItem,i=this.cdir(e.s,e.l+1.5);zt(this.bm,i,this.R,e.top),this.bmDir=i,setTimeout(()=>It(this.bm,"my obby queen!!",{pitch:.85,height:2.9}),1500),t&&(jt("top",!0),h.state.owned.hat_crown=!0,h.state.equip.hat="hat_crown",Ot(),h.rig.setHat("hat_crown"),Rt("You earned the crown! (change hats in the menu)","gold",4e3),await ge(1200),await Vi($n.memory)),Rt("Try the dance emote on the dance floor! The green pipe takes you back down.","",4500),this.updateGoal()}coin(t){let e=be();e.coins.push(t.idx),Ot(),L.play("coin",{important:!0}),te(Re(t),{count:10,kind:"spark",colors:["#ffcc33","#ffffff"]}),We(t),Rt(`Coins ${e.coins.length}/10`),e.coins.length>=10&&jt("coins"),li()}async shortcut(){he(!0),L.play("whoosh_big",{important:!0}),h.rig.obj.visible=!1,await ge(700);let t=this.topItem;if(this.atTop||h.player.h>t.top-.5&&oe(h.player.dir,t.base,this.R)<t.rad+.5){h.player.dir.copy(gt(this.spawn.dir,this.N,1.5,this.R)),h.player.h=3,h.player.vy=0,h.player.grounded=!1,h.player.peak=3,h.camFwd.copy(this.T),h.player.facing.copy(this.T),this.atTop=!1,gn(),h.rig.obj.visible=!0,L.play("boing"),he(!1);return}h.player.dir.copy(this.cdir(t.s,t.l)),h.player.h=t.top+3,h.player.vy=0,h.player.grounded=!1,h.player.peak=t.top+3,h.camFwd.copy(this.T),h.player.facing.copy(this.T),gn(),h.rig.obj.visible=!0,L.play("boing"),he(!1),await ge(600),It(this.bm,$n.shortcut,{pitch:.85,height:2.9}),h.state.secrets.blocks=!0,jt("secret")}onGround(t){if(this.respawning)return;let e=this.coords(t.dir);e.s>1.8&&e.s<66&&Math.abs(e.l)<5.5&&this.lava()}surfaceType(t){let e=this.coords(t);return e.s>1.8&&e.s<66&&Math.abs(e.l)<5.5?"lava":"grass"}async lava(){this.respawning=!0;let t=h.player;L.play("poof",{important:!0}),L.play("bonk",{important:!0,delay:.1}),te(wi(),{count:24,kind:"spark",colors:["#ff5a1f","#ffb238","#ffffff"]}),h.state.stats.falls++,Ot(),h.state.stats.falls>=20&&mi("faller"),h.rig.obj.visible=!1,he(!0),await ge(650),this.respawn(),h.rig.obj.visible=!0,L.play("respawn",{important:!0}),he(!1),this.respawning=!1;let e=this.cp;this.falls[e]=(this.falls[e]||0)+1,this.falls[e]===1&&It(this.bm,$n.cheer[2],{pitch:.85,height:2.9}),this.falls[e]>=4&&e<3&&!this.skipShown&&this.offerSkip()}respawn(){let t=h.player;if(Ce()){t.dir.copy(this.spawn.dir),t.h=.5,t.vy=0,t.vel.set(0,0,0),t.grounded=!1,t.peak=t.h,t.facing.copy(this.T),h.camFwd.copy(this.T),gn();return}let e=this.checkpoints[Math.min(this.cp,2)]||this.checkpoints[0];t.dir.copy(this.cdir(e.s,e.l)),t.h=e.top+.5,t.vy=0,t.vel.set(0,0,0),t.grounded=!1,t.peak=t.h,t.facing.copy(qt(t.dir,this.cdir(e.s+5,0))),h.camFwd.copy(t.facing),gn()}offerSkip(){this.skipShown=!0;let t=Ii('<h3>This part is tricky!</h3><p style="margin:0 0 10px;color:#6b6084">Want to skip to the next checkpoint? No judgment. (a little judgment)</p><div class="row" style="display:flex;gap:10px;justify-content:center"><button class="btn pink small" id="skipY">Skip ahead</button><button class="btn small" id="skipN">I got this</button></div>');t.querySelector("#skipY").onclick=()=>{if(ri(),this.skipShown=!1,this.falls={},this.cp<2)this.cp++,be().cp=this.cp,Ot(),this.placeBM(),this.respawn();else{let e=this.topItem,i=h.player;i.dir.copy(this.cdir(e.s,e.l)),i.h=e.top+.5,i.vy=0,i.grounded=!1,gn()}},t.querySelector("#skipN").onclick=()=>{ri(),this.skipShown=!1,this.falls={}}}onEmote(t){t==="dance"&&this.atTop&&(jt("dance"),this.bmDance=5,It(this.bm,"DANCE PARTY",{pitch:.85,height:2.9}),L.play("banjo",{important:!0}))}update(t){this.lavaMat.emissiveIntensity=.7+Math.sin(h.time*2)*.2;let e=h.player;for(let r of this.course)if(r.kind==="move"){let a=r.a*Math.sin(h.time/r.b*Math.PI*2+r.c),o=this.cdir(r.s,r.l+a),c=new hi().setFromUnitVectors(r.pf.dir,o);r.pf.dq=c,r.pf.dir.copy(o),zt(r.g,o,this.R,r.top)}else if(r.kind==="vanish")r.state==="warn"?(r.t-=t,r.body.material.opacity=.5+.5*Math.abs(Math.sin(h.time*20)),r.t<=0&&(r.state="gone",r.t=2.2,r.pf.active=!1,r.g.visible=!1,L.play3D("poof",r.g.position,h.camera,{vol:.6}),e.plat===r.pf&&(e.grounded=!1,e.plat=null))):r.state==="gone"&&(r.t-=t,r.t<=0&&(r.state=null,r.pf.active=!0,r.g.visible=!0,r.body.material.opacity=1));else if(r.kind==="spin"&&(r.ang+=t*1.25,r.bar.rotation.y=r.ang,oe(e.dir,r.base,this.R)<3.2&&e.h<r.top+.85&&e.h>r.top-.3&&!this.respawning)){r.g.updateMatrixWorld();let o=q(1,0,0).applyQuaternion(r.g.getWorldQuaternion(new hi)).applyAxisAngle(r.base,r.ang).normalize(),c=e.dir.clone().multiplyScalar(this.R).sub(r.base.clone().multiplyScalar(this.R)),l=c.dot(o);if(c.clone().addScaledVector(o,-l).addScaledVector(r.base,-c.dot(r.base)).length()<.45&&Math.abs(l)<3.1&&(!this.knockT||this.knockT<=0)){this.knockT=.8,L.play("bonk",{important:!0}),L.play("boing",{delay:.05});let f=qt(r.base,e.dir);e.vel.copy(f.multiplyScalar(11)),e.vy=7,e.grounded=!1,e.plat=null}}this.knockT>0&&(this.knockT-=t);for(let r of this.course)r.cloth&&(r.cloth.rotation.y=Math.sin(h.time*3+r.s)*.4);this.tiles&&this.tiles.forEach((r,a)=>r.material.color.setHSL((h.time*.6+a*.13)%1,.75,.62)),this.bmDance>0&&(this.bmDance-=t,this.bm.rotation.y+=t*6),this.bm.userData.arms.forEach((r,a)=>r.rotation.x=this.bmDance>0?-2.6+Math.sin(h.time*10+a)*.4:Math.sin(h.time*2+a)*.15),this.bmDance>0||Me(this.bm,this.bmDir,qt(this.bmDir,e.dir));let i=this.topItem,n=this.cdir(i.s,i.l-1.6);zt(this.dancer.obj,n,this.R,i.top),this.dancer.mode="dance",this.dancer.update(t),this.atTop&&oe(e.dir,i.base,this.R)>i.rad+1&&e.h<i.top-1&&(this.atTop=!1)}hint(){if(!Ce())return(this.course.find(i=>i.s>this.coords(h.player.dir).s+1&&i.top>h.player.h-.2)||this.topItem).base;let t=this.coins.find(e=>e.alive);return t?t.dir:Ne("secret")?h.rocket&&h.rocket.alive?h.rocket.dir:null:this.pipeDir}dispose(){h.stars.material.opacity=.9}};var p_={squawko:{at:nt(30,40),speed:2.2,chance:.6,flee:3.2,voice:"chicken",pitch:1.3},specs:{at:nt(-10,140),speed:1.6,chance:.4,flee:3,voice:"plink",pitch:.7,flies:!0},curlee:{at:nt(10,240),speed:1.4,chance:.6,flee:2.6,voice:"sheep",pitch:1.1},kickbun:{at:nt(-40,30),speed:2.6,chance:.5,flee:3.4,voice:"kick",pitch:1.4},bloop:{at:nt(-30,300),speed:1.8,chance:.4,flee:3,voice:"boing",pitch:1.3},nanaboo:{at:nt(45,180),speed:2.4,chance:.6,flee:3,voice:"puppy",pitch:1},goblin:{at:nt(-55,210),speed:3.4,chance:.3,flee:6,voice:"goblin",pitch:1,rare:!0},moha:{at:nt(-80,200),speed:0,chance:1,flee:0,voice:"breath",pitch:1,secret:!0}},Pr=["squawko","specs","curlee","kickbun","bloop","nanaboo"],Yo=class extends ci{constructor(t){super(t),this.R=21,this.music="music_b",this.ambience=["amb_meadow"],this.surface="grass",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#63c1ff","#e6f7ff","#63c1ff"),h.stars.material.opacity=0,this.addGround(["#79c96b","#8fd47a","#6cbf60","#a5de85"],61,18),an(this,900,62,["#5aa84f"]),this.campDir=nt(52,90);let t=[[q(0,1,0),3],[this.campDir,5],[nt(-80,200),2]];this.scatter(c=>xn(c,c()>.5?"#3f9a4a":"#5fbf6a","#7a5238",c()>.6?"pine":"round"),22,63,{avoid:t.concat([[q(0,1,0),7]]),solid:.35,occ:1.2}),this.scatter(c=>yn(c,"#a7b0a0"),8,64,{avoid:t,solid:.6}),this.scatter(c=>_n(c),40,65,{avoid:t});let e=nt(-80,200);for(let c=0;c<6;c++){let l=xn(ae(90+c),"#2f7d3a","#6a4430","pine");l.scale.setScalar(1.4);let d=gt(e,Wt(e).applyAxisAngle(e,c/6*6.28),2.6,this.R);this.stat(this.put(l,d)),h.solids.push({dir:d,r:.45,top:3,occ:1.4,occTop:4.5})}this.buildCamp();let i=new $;i.add(N(new me(.08,.08,1,6),F("#8a5a3c"),0,.5,0));let n=N(new Et(.8,.08,.6),F("#ff5d8f"),0,1.05,0);n.rotation.x=-.4,i.add(n);let r=Ee("Creature book",{bg:"#ffffff",font:'800 36px "Baloo 2", sans-serif',pad:12,radius:14,scale:.42});r.position.y=1.7,i.add(r),this.bookDir=gt(q(0,1,0),q(1,0,0),3.2,this.R),Ht({obj:i,dir:this.bookDir,r:1.5,kind:"book",action:{label:"Read the creature book",fn:()=>this.openBook()}}),this.creatures=[];for(let[c,l]of Object.entries(p_))h.state.pals[c]||c==="goblin"&&h.state.petGoblin||this.spawnCreature(c,l);this.atCamp=[],this.refreshCamp();let a=ae(505),o=[];for(let c=0;c<14;c++)o.push([nt(-75+a()*150,a()*360),c%5===4?2.6:.9]);Wi(o),this.updateGoal()}spawnCreature(t,e){let i=null,n;t==="goblin"?(i=Ds(),n=i.obj):t==="moha"?(i=la({skin:"#ebc5a3",hair:"wavy",hairColor:"#14100d",beard:"goatee",glasses:!1,top:"#c98f5a",ears:"cat",sleepy:!0,scale:.55,seed:4}),i.mode="lie",n=i.obj):n=Jl(t);let r=Ht({obj:n,dir:e.at.clone(),h:0,r:0,kind:"creature",noPlace:!0});return Object.assign(r,{cname:t,cfg:e,rig:i,face:Wt(e.at),target:null,tt:0,fed:0,fly:0,flyT:Ct(3,6),kicked:!1,hop:0}),r.action={r:7.5,rh:4,label:()=>this.labelFor(r),fn:()=>this.interact(r),when:()=>!this.throwing&&!r.caught},r.update=a=>this.updateCreature(r,a),zt(n,r.dir,this.R,0),this.creatures.push(r),r}labelFor(t){let e=rn.creatures[t.cname][0],i=oe(t.dir,h.player.dir,this.R);return t.cfg.flies&&t.fly>.5?`${e} is flying too high`:i<3.6&&!t.fed&&t.cname!=="moha"?h.state.bananas>0?`Feed ${e} a banana`:`Throw an orb at ${e}`:`Throw an orb at ${e}`}interact(t){let e=rn.creatures[t.cname][0],i=oe(t.dir,h.player.dir,this.R);if(t.cfg.flies&&t.fly>.5){Rt(`${e} is too high! Wait for it to land`);return}if(i<3.6&&!t.fed&&t.cname!=="moha"&&h.state.bananas>0){Bo(1),t.fed=10,L.play("munch",{important:!0}),L.play3D(t.cfg.voice,Re(t),h.camera,{rate:t.cfg.pitch}),te(Re(t).addScaledVector(t.dir,1),{count:10,kind:"heart"}),Rt(`${e} loves you now. Easier to catch!`),jt("feed");return}this.throwOrb(t)}updateCreature(t,e){if(t.caught||t.capturing)return;let i=h.player,n=t.cfg,r=oe(t.dir,i.dir,this.R);t.fed>0&&(t.fed-=e);let a=n.speed,o=null;n.flies&&(t.flyT-=e,t.flyT<=0&&(t.flyT=t.fly>.5?Ct(4,6):Ct(5,7),t.flyTarget=t.fly>.5?0:3),t.fly+=((t.flyTarget??0)-t.fly)*pi(2,e)),this.throwing===t?a=0:n.speed>0&&r<n.flee&&t.fed<=0&&i.vel.length()>1.5?(o=gt(t.dir,qt(i.dir,t.dir),4,this.R),a=n.speed*1.9):t.fed>0&&r>2?(o=i.dir,a=n.speed):n.speed>0&&(t.tt-=e,(!t.target||t.tt<=0)&&(t.target=gt(n.at,Wt(n.at).applyAxisAngle(n.at,Ct(0,6.28)),Ct(0,7),this.R),t.tt=Ct(3,6)),o=t.target);let c=!1;if(o&&a>0){let f=oe(t.dir,o,this.R);if(f>.4){let u=qt(t.dir,o),m=gt(t.dir,u,Math.min(f,a*e),this.R),x=!1;for(let _ of h.solids)if(oe(m,_.dir,this.R)<_.r+.4){x=!0;break}x?t.tt=0:t.dir.copy(m),t.face.lerp(u,pi(8,e)).normalize(),c=!0}}r<4&&!c&&t.face.lerp(qt(t.dir,i.dir),pi(4,e)).normalize(),t.face.copy(Ye(t.face,t.dir)).normalize();let l=t.fly,d=t.obj.userData.anim;if(d==="hop"&&c&&(l+=Math.abs(Math.sin(t.t*9))*.35),d==="bounce"){l+=Math.abs(Math.sin(t.t*5))*.5;let f=t.obj.userData.jelly;f&&f.scale.set(.5*(1+Math.sin(t.t*10)*.08),.45*(1-Math.sin(t.t*10)*.08),.5)}t.h=l,zt(t.obj,t.dir,this.R,l),Me(t.obj,t.dir,t.face),d==="waddle"&&c&&t.obj.rotateZ(Math.sin(t.t*12)*.12),t.rig&&(t.rig.mode=t.cname==="moha"?"lie":c?"walk":"idle",t.rig.speed=a,t.rig.update(e)),t.cname==="moha"&&Math.random()<e*.3&&L.play3D("breath",Re(t),h.camera,{vol:.5,rate:.8}),(!t.voiceT||t.voiceT<0)&&(t.voiceT=Ct(6,14),r<12&&t.cname!=="moha"&&L.play3D(t.cfg.voice,Re(t),h.camera,{vol:.5,rate:t.cfg.pitch})),t.voiceT-=e}async throwOrb(t){if(this.throwing)return;this.throwing=t;let e=rn.creatures[t.cname][0];h.rig.play("throw",.6),h.player.facing.copy(qt(h.player.dir,t.dir)),L.play("whoosh",{important:!0});let i=Hu();this.g.add(i);let n=wi().addScaledVector(h.player.dir,1.4),r=()=>Re(t).addScaledVector(t.dir,.5);if(await this.fly(i,n,r,.55),t.cname==="kickbun"&&!t.kicked){t.kicked=!0,L.play("kick",{important:!0}),L.play("whoosh_small"),It(t.obj,"hi-YAH",{pitch:1.5,height:1.6}),await this.fly(i,i.position.clone(),()=>Re(t).addScaledVector(qt(h.player.dir,t.dir),8).addScaledVector(t.dir,3),.6),this.g.remove(i),this.throwing=null,Rt("Kickbun spin-kicked the orb away! Try again");return}t.capturing=!0,L.play("sparkle",{vol:.6});let a=t.obj.scale.x;for(let d=0;d<=10;d++)t.obj.scale.setScalar(a*(1-d/10)),await ge(25);t.obj.visible=!1;let o=t.dir.clone().multiplyScalar(this.R+.22);await this.fly(i,i.position.clone(),()=>o,.3);let c=t.cfg.chance+(t.fed>0?.35:0);(t.cname==="bloop"||t.cname==="specs")&&(c+=(t.tries||0)*.15),t.tries=(t.tries||0)+1;let l=Math.random()<Math.min(.95,c);for(let d=0;d<3;d++){L.play("orb_wobble",{important:!0});for(let f=0;f<8;f++)i.rotation.z=Math.sin(f/8*Math.PI*2)*.5,await ge(40);if(i.rotation.z=0,await ge(250),!l&&d===1)break}if(l){L.play("orb_lock",{important:!0}),L.play("memory",{delay:.2}),te(i.position.clone(),{count:26,kind:"spark"}),t.caught=!0,h.state.pals[t.cname]=!0,h.state.stats.creatures++,Ot(),We(t),this.g.remove(i),Rt(`Gotcha! ${e} joined the team`,"gold",3e3),li(),t.cname==="goblin"?(h.state.petGoblin=!0,Ot(),jt("goblin"),mi("goblin"),await ii({kicker:"Rare catch!",title:rn.creatures.goblin[0],text:rn.creatures.goblin[1]+" She will follow you now, and help you find things.",photo:Qe.pals}),eh()):t.cname==="moha"&&(h.state.secrets.pals=!0,Ot(),await ii({kicker:"Secret catch!",title:rn.creatures.moha[0],text:rn.creatures.moha[1],photo:Qe.pals}),jt("secret"));let d=Pr.filter(f=>h.state.pals[f]).length;Pr.includes(t.cname)&&Rt(`Creatures: ${d}/6`),this.refreshCamp(),this.updateGoal(),d>=6&&!Ce()&&(jt("six",!0),await Vi(rn.memory),this.updateGoal())}else L.play("orb_escape",{important:!0}),te(i.position.clone(),{count:14,kind:"spark",colors:["#ffffff","#7fd8ff"]}),this.g.remove(i),t.obj.visible=!0,t.obj.scale.setScalar(a),t.capturing=!1,L.play3D(t.cfg.voice,Re(t),h.camera,{rate:t.cfg.pitch}),Rt(`${e} broke free! ${t.fed>0?"Try again":"Tip: feed it a banana first"}`),t.fed=0;this.throwing=null}fly(t,e,i,n){return new Promise(r=>{let a=performance.now(),o=()=>{let c=Math.min(1,(performance.now()-a)/(n*1e3)),l=i(),d=e.clone().lerp(l,c),f=d.clone().normalize();d.addScaledVector(f,Math.sin(c*Math.PI)*1.6),t.position.copy(d),t.rotation.x+=.3,c<1?requestAnimationFrame(o):r()};o()})}buildCamp(){let t=this.campDir,e=new $;for(let r=0;r<10;r++){let a=r/10*Math.PI*2,o=N(new xr(.25,0),F("#9a9a9a",{flatShading:!0}),Math.cos(a)*3.2,.1,Math.sin(a)*3.2);e.add(o)}this.stat(this.put(e,t)),this.tent=new $;let i=new Ie(1.3,1.8,4),n=N(i,F("#ff9f43",{flatShading:!0}),0,.9,0);n.rotation.y=Math.PI/4,this.tent.add(n),this.tent.add(N(new di(.6,.9),je("#5a3a1a"),0,.45,.66)),this.put(this.tent,gt(t,q(1,0,0),1.6,this.R),0,0),this.fire=new $;for(let r=0;r<4;r++){let a=N(new me(.08,.08,.9,6),F("#7a5238"),0,.12,0);a.rotation.z=Math.PI/2,a.rotation.y=r/4*Math.PI,this.fire.add(a)}this.flames=[];for(let r=0;r<3;r++){let a=N(new Ie(.22-r*.05,.7-r*.12,8),je(["#ff7a1a","#ffb238","#fff3a0"][r]),0,.45,0);this.fire.add(a),this.flames.push(a)}this.put(this.fire,t),this.lights=new $;for(let r=0;r<14;r++){let a=r/14*Math.PI*2,o=N(new we(.09,8,6),je(Ae(["#ff5d8f","#ffd93b","#7fd0ff","#5fd3b0"])),Math.cos(a)*2.6,1.4+Math.sin(r*1.7)*.15,Math.sin(a)*2.6);this.lights.add(o)}this.put(this.lights,t),this.campE=Ht({obj:new $,dir:t.clone(),r:3.4,kind:"camp",action:{label:()=>["Build: tent","Build: campfire","Build: string lights"][h.state.camp]||"",fn:()=>this.buildStep(),when:()=>h.state.camp<3}}),this.applyCamp()}applyCamp(){let t=h.state.camp;this.tent.visible=t>=1,this.fire.visible=t>=2,this.lights.visible=t>=3}buildStep(){let t=h.state.camp;t===0&&L.play("zip",{important:!0}),t===1&&(L.play("whoosh",{important:!0}),L.play("snap",{delay:.2})),t===2&&L.play("shimmer_long",{important:!0}),h.state.camp++,Ot(),this.applyCamp(),te(this.campDir.clone().multiplyScalar(this.R+1),{count:20,kind:"spark"}),h.state.camp>=3&&(jt("camp"),Rt("Camp built! Your creatures will hang out here","gold"),this.refreshCamp()),li()}refreshCamp(){for(let e of this.atCamp)We(e);if(this.atCamp=[],h.state.camp<3)return;let t=0;for(let e of Pr){if(!h.state.pals[e])continue;let i=t++/6*Math.PI*2,n=gt(this.campDir,Wt(this.campDir).applyAxisAngle(this.campDir,i),2.2,this.R),r=Jl(e),a=qt(n,this.campDir),o=Ht({obj:r,dir:n,r:0,kind:"camper",noPlace:!0});o.update=c=>{zt(r,o.dir,this.R,r.userData.anim==="bounce"?Math.abs(Math.sin(o.t*3))*.3:0),Me(r,o.dir,a)},e==="curlee"&&(this.curleeCamp=o,o.action={label:()=>h.riding?"Get off Curlee":"Ride Curlee",r:2.4,fn:()=>this.toggleRide(o)}),this.atCamp.push(o)}}toggleRide(t){if(h.riding){h.riding=null,t.obj.visible=!0,t.dir.copy(gt(h.player.dir,Wt(h.player.dir),1.4,this.R)),L.play("sheep",{important:!0}),t.update=e=>{zt(t.obj,t.dir,this.R,0),Me(t.obj,t.dir,qt(t.dir,this.campDir))},t.action.r=2.4;return}L.play("sheep",{important:!0}),L.play("cloth"),jt("ride"),t.action.r=999,t.action.rh=999,h.riding={sync:()=>{t.dir.copy(h.player.dir),zt(t.obj,t.dir,this.R,h.player.h),Me(t.obj,t.dir,h.player.facing),h.player.vel.length()>1&&t.obj.rotateZ(Math.sin(h.time*14)*.06)}},t.update=()=>{},Rt("Riding Curlee! Tap the button again to hop off")}openBook(){let e=["squawko","specs","curlee","kickbun","bloop","nanaboo","goblin","moha"].map(i=>{let n=h.state.pals[i],[r,a]=rn.creatures[i],o=!n&&i==="moha";return`<div class="tile ${n?"":"locked"}"><b>${n?$e(r):o?"???":$e(r)}</b><span>${n?$e(a):o?"A secret creature. Somewhere quiet, behind the trees...":"Not caught yet"}</span></div>`}).join("");pn(`<div class="kicker">Creature book</div><h2>Our pals (${Pr.filter(i=>h.state.pals[i]).length}/6)</h2><p style="font-size:14px;color:#6b6084">Walk close and tap to throw an orb. Feeding a creature a banana first makes it much easier to catch.</p><div class="grid2">${e}</div><div class="row"><button class="btn pink small" data-close>Back to catching</button></div>`)}updateGoal(){let t=Pr.filter(e=>h.state.pals[e]).length;this.goalText=Ce()?"Goal done! Explore or take the rocket":`Catch the creatures (${t}/6)`,Mi(`Creatures caught: ${t}/6`,t/6),Ze()}enter(){Di(rn.arrive),Ce()&&Ei(gt(q(0,1,0),q(-1,0,0),4,this.R)),this.later(()=>Rt("Read the creature book next to you for tips"),5e3),!h.state.petGoblin&&!h.state.pals.goblin&&this.later(()=>{h.locked||Rt(rn.goblinAppear,"pink",3500)},12e3)}update(t){this.fire.visible&&this.flames.forEach((e,i)=>{e.scale.set(1+Math.sin(h.time*13+i)*.15,1+Math.sin(h.time*17+i*2)*.25,1)}),this.lights.visible&&this.lights.children.forEach((e,i)=>e.material.color.setHSL((h.time*.2+i*.07)%1,.8,.65))}hint(){let t=this.creatures.filter(i=>i.alive&&!i.caught&&Pr.includes(i.cname));if(t.length){let i=t[0],n=1e9;for(let r of t){let a=oe(r.dir,h.player.dir,this.R);a<n&&(n=a,i=r)}return i.dir}if(h.state.camp<3)return this.campDir;let e=this.creatures.find(i=>i.alive&&!i.caught&&i.cname==="goblin");return e?e.dir:h.rocket&&h.rocket.alive?h.rocket.dir:null}dispose(){Mi(null),h.stars.material.opacity=.9,h.riding=null}};var nf=[.749,.841,.944,1,1.122,1.26,1.335,1.498],m_=[["G4",1],["G4",1.1225],["C5",.9439],["C5",1],["D5",1],["E5",1],["E5",1.0595],["G5",1]],fa=[1,1,2,1,4,3,1,1,2,1,5,4,1,1,8,6,4,3,2,7,7,6,4,5,4],g_={hoodie_pink:"#ff8fb5",hoodie_purple:"#8e6bd8",hoodie_mint:"#5fd3b0",hoodie_yellow:"#ffd93b"},jo=class extends ci{constructor(t){super(t),this.R=20,this.music="music_a",this.ambience=["amb_farm"],this.surface="dirt",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#7cc6ff","#ffe9b0","#7cc6ff"),h.stars.material.opacity=0,this.addGround(["#ffcf6b","#ffd98a","#f7bd55","#ffe3a3"],71,18),an(this,600,72,["#d9a441"]),this.statueDir=nt(-48,60),this.shopDir=nt(14,30),this.choirDir=nt(28,125),this.bowlDir=nt(-22,300),this.pileDir=nt(-10,200),this.crateDir=nt(32,250),this.hayDir=nt(55,165),this.goldDir=nt(-86,0);let t=[[q(0,1,0),4],[this.statueDir,5],[this.shopDir,3.5],[this.choirDir,4.5],[this.bowlDir,7],[this.pileDir,3],[this.crateDir,3],[this.hayDir,3],[this.goldDir,2.5]];this.scatter(p=>xn(p,"#7fbf4a","#8a5a3c"),10,73,{avoid:t.concat([[q(0,1,0),7]]),solid:.35,occ:1.2}),this.scatter(p=>_n(p),20,74,{avoid:t});let e=ae(75);for(let p=0;p<6;p++){let v=new $;for(let b=-1;b<=1;b++)v.add(N(new Et(.12,.9,.12),F("#e8d3b0"),b*.9,.45,0));v.add(N(new Et(2,.1,.08),F("#e8d3b0"),0,.6,0),N(new Et(2,.1,.08),F("#e8d3b0"),0,.3,0));let y=nt(-60+e()*120,e()*360);t.some(([b,w])=>oe(y,b,this.R)<w)||this.stat(this.put(v,y,0,e()*6))}this.crowd=new Tr(jn(1,!0),38,this.g),this.chickens=[];let i=ae(76),n=0;for(;n<30;){let p=nt(-70+i()*140,i()*360);t.some(([v,y])=>oe(p,v,this.R)<y*.8)||(this.addChicken(p,.32+i()*.18),n++)}for(let p=0;p<8;p++)this.addChicken(gt(this.pileDir,Wt(this.pileDir).applyAxisAngle(this.pileDir,p*.8),.9+p%2*.5,this.R),.4);let r=jn(2.6);this.stat(this.put(r,this.statueDir,0,0)),h.solids.push({dir:this.statueDir,r:1.3,top:5.2,occ:1.6,occTop:6.5});let a=9,o=Wt(this.statueDir);for(let p=0;p<a;p++){let v=p/a*Math.PI*1.75,y=.55+p*.6,b=gt(this.statueDir,o.clone().applyAxisAngle(this.statueDir,v),2.6,this.R),w=new $;w.add(N(new me(.85,.85,.3,18),F(p%2?"#ff5a5a":"#ffffff"),0,-.15,0)),w.add(N(new me(.08,.08,y,6),F("#e8d3b0"),0,-y/2,0)),this.stat(this.put(w,b,y)),ki({dir:b,r:.85,top:y,thick:.3,type:"wood"})}this.headTop=6.05,ki({dir:this.statueDir.clone(),r:.75,top:this.headTop,thick:.6,type:"hard",noSide:!0,onLand:()=>{Ne("statue")||(jt("statue"),L.play("chicken_long",{important:!0}),It(h.rig.obj,"I am the chicken queen",{pitch:1.25}))}}),this.buildShop(),this.choir=[],this.choirCrowd=new Tr(jn(1,!0),8,this.g);let c=Wt(this.choirDir);for(let p=0;p<8;p++){let v=-1.1+p/7*2.2,y=gt(this.choirDir,c.clone().applyAxisAngle(this.choirDir,v),2.8,this.R),b=new $;b.scale.setScalar(.28+p*.035),b.userData.base=b.scale.x,zt(b,y,this.R,0),Me(b,y,qt(y,this.choirDir)),this.choirCrowd.set(p,b),this.choir.push({c:b,d:y,sq:0}),h.solids.push({dir:y,r:.35,top:1.2})}let l=new $;l.add(N(new Et(.7,1,.5),F("#8a5a3c"),0,.5,0));let d=Ee("Chicken Choir",{bg:"#ffffff",font:'800 38px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45});d.position.y=1.6,l.add(d),Ht({obj:l,dir:this.choirDir,r:1.6,kind:"choir",action:{label:"Conduct the chicken choir",fn:()=>this.choirGame()}}),h.solids.push({dir:this.choirDir,r:.4,top:1}),this.buildBowling(),ki({dir:this.crateDir.clone(),r:.85,top:1,thick:1,type:"wood"});let f=gt(this.crateDir,Wt(this.crateDir),1.3,this.R);ki({dir:f,r:.7,top:2,thick:1,type:"wood"});for(let[p,v,y]of[[this.crateDir,1,1.6],[f,2,1.3]]){let b=new $;b.add(N(new Et(y,1,y),F("#c98f5a"),0,-.5,0)),b.add(N(new Et(y*1.02,.12,y*1.02),F("#a87342"),0,-.1,0)),v>1&&b.add(N(new Et(.2,1,.2),F("#a87342"),0,-1.5,0)),this.stat(this.put(b,p,v))}let u=Cn(this.R,1.4,1.4,"#f2c94c",1.2,"#e0b63d");this.stat(this.put(u,this.hayDir)),ki({dir:this.hayDir.clone(),r:1.4,top:1.4,thick:2,type:"grass"});let m=[[this.statueDir,this.headTop+.9],[gt(this.shopDir,qt(this.shopDir,q(0,1,0)).negate(),2.6,this.R),.9],[this.pileDir,.9],[f,2.9],[this.hayDir,4.2]];this.keys=[],m.forEach(([p,v],y)=>{if(h.state.keys.includes(y))return;let b=Bu(y),w=Ht({obj:b,dir:p.clone(),h:v,r:1.1,rh:1.6,bob:!0,spin:!0,kind:"key",idx:y,touch:M=>this.takeKey(M)});this.keys.push(w)});let x=jn(.6);x.traverse(p=>{p.isMesh&&p.material.color&&p.material.color.getHexString()==="ffd60a"&&(p.material=F("#ffcc33",{emissive:"#aa7700",emissiveIntensity:.6}))}),Ht({obj:x,dir:this.goldDir,r:1.1,kind:"gold",repeat:2.5,touch:()=>this.golden(x)});let _=ae(606),g=[[this.crateDir,1.9],[this.hayDir,2.3]];for(;g.length<15;)g.push([nt(-75+_()*150,_()*360),g.length%5===0?2.6:.9]);Wi(g),h.state.petGoblin||(this.goblin=new An(nt(-20,120))),this.updateGoal()}addChicken(t,e){let i=new $;i.scale.setScalar(e);let n=Ht({obj:i,dir:t,r:.75+e,rh:1.5,kind:"chicken",repeat:.9,yaw:Ct(0,6),touch:r=>this.squeeze(r)});return n.sq=0,n.s=e,n.ci=this.chickens.length,i.scale.setScalar(e),this.crowd.set(n.ci,i),this.crowdDirty=!0,this.chickens.push(n),n.update=r=>{if(n.sq>0){n.sq=Math.max(0,n.sq-r*2.5);let a=Math.sin(n.sq*Math.PI),o=i.quaternion.clone();n.push&&(n.dir.copy(gt(n.dir,n.push,r*2.2*n.sq,this.R)),zt(i,n.dir,this.R,0),i.quaternion.copy(o)),i.scale.set(e*(1+a*.25),e*(1-a*.3),e*(1+a*.25)),this.crowd.set(n.ci,i),this.crowdDirty=!0}},n}squeeze(t){t.sq=1,t.push=qt(h.player.dir,t.dir),L.play3D(Math.random()<.3?"chicken_long":"chicken",Re(t),h.camera,{important:!0,minGap:.05,rate:1.4-t.s}),h.state.stats.chickens++,h.state.stats.chickens%10===0&&Ot(),h.state.stats.chickens===1&&It(h.rig.obj,"AAAA why do they scream",{pitch:1.25});let e=Ee("AAAA",{color:"#ffffff",font:'800 56px "Baloo 2", sans-serif',pad:8,stroke:"#e3242b",strokeW:10,scale:.6}),i=new $;i.add(e);let n=Ht({obj:i,dir:t.dir.clone(),h:1.6,r:0,kind:"fx"});n.update=(r,a)=>{a.h+=r*1.4,zt(i,a.dir,this.R,a.h),e.material.opacity=Math.max(0,1-a.t/1),a.t>1&&We(a)}}takeKey(t){h.state.keys.push(t.idx),Ot(),L.play("keys",{important:!0}),L.play("memory",{delay:.3}),te(Re(t),{count:18,kind:"spark",colors:["#ffd93b","#ffffff","#c9ccd4"]}),We(t),li();let e=h.state.keys.length;this.updateGoal(),ii({kicker:`Keychain ${e} of 5`,title:"Still on my keys",text:ha.keychains[Math.min(e-1,4)],photo:Qe.squeak}).then(async()=>{e>=5&&!Ce()&&(jt("keys",!0),mi("collector"),await Vi(ha.memory),this.updateGoal())})}golden(t){L.play("chicken_long",{important:!0,rate:.5,jitter:0}),L.play("shimmer_long",{vol:.6}),te(t.position.clone().addScaledVector(this.goldDir,1),{count:30,kind:"spark",colors:["#ffcc33","#fff6b0"]}),Ne("secret")||(Rt("The golden chicken screams... in slow motion","pink",3500),h.state.secrets.squeak=!0,jt("secret"))}buildShop(){let t=new $;t.add(N(new Et(2.4,1,1),F("#c98f5a"),0,.5,0));for(let n of[-1.1,1.1])t.add(N(new Et(.12,2.4,.12),F("#8a5a3c"),n,1.2,-.4));for(let n=0;n<6;n++)t.add(N(new Et(.42,.08,1.3),F(n%2?"#ffffff":"#ff5d8f"),-1.05+n*.42,2.45,-.1));let e=Ee("Banana Shop",{bg:"#ffd93b",font:'800 40px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45});e.position.y=3,t.add(e);for(let n=0;n<3;n++){let r=N(new ke(.2,.06,6,10,Math.PI*.75),F("#ffd93b"),-.6+n*.6,1.1,.2);t.add(r)}let i=Ht({obj:t,dir:this.shopDir,r:2.2,kind:"shop",action:{label:"Banana shop",fn:()=>this.openShop()}});Me(t,this.shopDir,qt(this.shopDir,q(0,1,0))),h.solids.push({dir:this.shopDir,r:1.1,top:2.5})}openShop(){L.play("shopbell",{important:!0});let t=h.state,e=()=>`<div class="kicker">Banana shop</div><h2>You have ${t.bananas} banana${t.bananas===1?"":"s"}</h2><p style="font-size:14px;color:#6b6084">Bought things go on right away. Change them any time in the menu, under Wardrobe.</p><div class="grid2">${Ns.map(([n,r,a])=>`<button class="tile ${t.owned[n]?"":t.bananas<a?"locked":""}" data-buy="${n}"><b>${$e(r)}</b><span>${t.owned[n]?"Owned, tap to wear":a+" bananas"}</span></button>`).join("")}</div><div class="row"><button class="btn pink small" data-close>Done shopping</button></div>`;pn(e());let i=()=>dt("sheet").querySelectorAll("[data-buy]").forEach(n=>n.addEventListener("click",()=>{let r=Ns.find(d=>d[0]===n.dataset.buy),[a,o,c,l]=r;if(!t.owned[a]){if(!Bo(c)){Rt(`Need ${c-t.bananas} more banana${c-t.bananas===1?"":"s"}`),L.play("ui_error",{vol:.5});return}t.owned[a]=!0,L.play("register",{important:!0}),jt("shop")}l==="hat"&&(t.equip.hat=a),l==="stache"&&(t.equip.stache=a.replace("stache_",""),h.stacheOn=!0),l==="hoodie"&&(t.equip.hoodie=g_[a]),l==="trail"&&(t.equip.trail=!0),Ot(),Ar(),L.play("cloth"),dt("sheet").innerHTML='<button class="close" data-close aria-label="Close">\xD7</button>'+e(),i()}));i()}choirGame(){he(!0);let t=0,e=Ii(`<h3>Play Happy Birthday!</h3><p style="margin:0;color:#6b6084;font-size:14px">Tap the glowing chicken each time. <span id="cprog">0/${fa.length}</span></p>
      <div class="choir">${nf.map((r,a)=>`<button data-n="${a+1}" style="height:${46+a*6}px">${a+1}</button>`).join("")}</div>
      <div class="row" style="display:flex;justify-content:center"><button class="btn small" id="cdone">Stop</button></div>`),i=()=>{e.querySelectorAll("[data-n]").forEach(r=>r.classList.toggle("next",+r.dataset.n===fa[t])),e.querySelector("#cprog").textContent=`${t}/${fa.length}`};i();let n=()=>{ri(),he(!1)};e.querySelectorAll("[data-n]").forEach(r=>r.addEventListener("pointerdown",a=>{a.preventDefault();let o=+r.dataset.n;if(this.sing(o-1),o===fa[t]){if(t++,t>=fa.length){setTimeout(()=>{L.play("applause",{important:!0}),Rt(ha.choir,"gold",3500),this.choir.forEach(c=>c.sq=1),Ne("choir")||(jt("choir"),mi("choir")),n()},500);return}}else r.animate([{transform:"translateX(-4px)"},{transform:"translateX(4px)"},{transform:"none"}],{duration:200});i()})),e.querySelector("#cdone").addEventListener("click",n)}sing(t){let e=this.choir[t];e.sq=1,L.play("chicken",{rate:nf[t]*1.05,jitter:0,vjitter:0,important:!0,minGap:0,vol:.85});let[i,n]=m_[t];L.play("piano",{note:i,rate:n,jitter:0,vjitter:0,vol:.45,minGap:0})}buildBowling(){let t=this.bowlDir,e=Wt(t);this.laneT=e;let i=new $;i.add(N(new Et(2.2,.12,11),F("#e9c58e"),0,.06,0));for(let o of[-1.2,1.2])i.add(N(new Et(.2,.25,11),F("#8a5a3c"),o,.12,0));this.put(i,t),Me(i,t,e),this.laneStart=gt(t,e,-4.6,this.R),this.laneEnd=gt(t,e,3.6,this.R),this.ball=N(new we(.42,18,14),F("#5b8dff")),this.g.add(this.ball),zt(this.ball,this.laneStart,this.R,.5),this.pins=[],this.pinCrowd=new Tr(jn(1,!0),10,this.g),[[0],[-.35,.35],[-.7,0,.7],[-1.05,-.35,.35,1.05]].forEach((o,c)=>o.forEach(l=>{let d=gt(gt(this.laneEnd,e,c*.55,this.R),q().crossVectors(t,e).normalize(),l*.85,this.R),f=new $;f.scale.setScalar(.3);let u={c:f,i:this.pins.length,home:d.clone(),dir:d.clone(),h:0,vel:null,vy:0,spin:0};this.placePin(u),this.pins.push(u)}));let r=Ee("Chicken Bowling",{bg:"#ffffff",font:'800 38px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45}),a=new $;r.position.y=2,a.add(r),this.put(a,gt(this.laneStart,e,-1.4,this.R)),Ht({obj:new $,dir:this.laneStart.clone(),r:1.8,kind:"bowl",action:{label:"Bowl!",fn:()=>this.bowl(),when:()=>!this.bowling}}),h.bowlTries=h.bowlTries||0}placePin(t){zt(t.c,t.dir,this.R,t.h),Me(t.c,t.dir,this.laneT.clone().negate()),t.spin&&t.c.rotateX(t.spin),this.pinCrowd.set(t.i,t.c),this.pinsDirty=!0}async bowl(){this.bowling=!0,h.bowlTries++,L.play("whoosh",{important:!0}),L.play("rumble",{vol:.4});let t=performance.now();await new Promise(r=>{let a=()=>{let o=Math.min(1,(performance.now()-t)/1100),c=this.laneStart.clone().lerp(this.laneEnd,o).normalize();zt(this.ball,c,this.R,.5),this.ball.rotateX(o*20),o<1?requestAnimationFrame(a):r()};a()});let e=Math.random()<.35||h.bowlTries>=3,i=e?10:6+Math.floor(Math.random()*4);this.pins.map((r,a)=>a).sort(()=>Math.random()-.5).slice(0,i).forEach((r,a)=>{let o=this.pins[r];o.vel=qt(this.laneEnd,o.dir).add(this.laneT.clone().multiplyScalar(1.4)).normalize().multiplyScalar(Ct(3,6)),o.vy=Ct(4,7),o.spinV=Ct(6,12),L.play3D("chicken",this.ball.position,h.camera,{delay:a*.05,important:!0,minGap:0,rate:Ct(.9,1.4)})}),L.play("thud",{important:!0}),await ge(900),e?(L.play("fanfare",{important:!0}),Rt("STRIKE!!","gold",3e3),jt("strike"),h.bowlTries=0):Rt(`${i} chickens down!`),await ge(1800);for(let r of this.pins)r.dir.copy(r.home),r.h=0,r.vel=null,r.vy=0,r.spin=0,r.spinV=0,this.placePin(r);zt(this.ball,this.laneStart,this.R,.5),this.bowling=!1}updateGoal(){let t=h.state.keys.length;this.goalText=Ce()?"Goal done! Explore or take the rocket":`Find the keychains (${t}/5)`,Ze()}enter(){Di(ha.arrive),Ce()&&Ei(gt(q(0,1,0),q(-1,0,0),4,this.R))}update(t){let e=!1;this.choir.forEach((i,n)=>{if(i.sq>0){i.sq=Math.max(0,i.sq-t*3);let r=Math.sin(i.sq*Math.PI),a=i.c.userData.base;i.c.scale.set(a*(1+r*.25),a*(1-r*.3),a*(1+r*.25)),this.choirCrowd.set(n,i.c),e=!0}}),e&&this.choirCrowd.commit(),this.crowdDirty&&(this.crowd.commit(),this.crowdDirty=!1),this.pinsDirty&&(this.pinCrowd.commit(),this.pinsDirty=!1);for(let i of this.pins)i.vel&&(i.dir.copy(gt(i.dir,i.vel.clone().normalize(),i.vel.length()*t,this.R)),i.vel=Ye(i.vel,i.dir),i.vy-=18*t,i.h=Math.max(0,i.h+i.vy*t),i.h===0&&(i.vel.multiplyScalar(1-3*t),i.vy=0,i.spinV*=1-3*t),i.spin=Math.min(Math.PI/2,i.spin+i.spinV*t),this.placePin(i))}hint(){let t=this.keys.find(e=>e.alive);return t?t.dir:Ne("choir")?Ne("strike")?h.rocket&&h.rocket.alive?h.rocket.dir:null:this.bowlDir:this.choirDir}dispose(){h.stars.material.opacity=.9}};function sf(s,t){let e=document.createElement("canvas");e.width=512,e.height=380;let i=e.getContext("2d");i.fillStyle="#fffdf5",i.fillRect(0,0,512,380),i.strokeStyle="#cfe0ff",i.lineWidth=2;for(let c=70;c<380;c+=38)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.strokeStyle="#ff9db5",i.beginPath(),i.moveTo(52,0),i.lineTo(52,380),i.stroke(),i.fillStyle="#2b3a8f",i.font='40px "Gochi Hand", cursive';let n=s.split(" "),r="",a=104;for(let c of n){let l=r?r+" "+c:c;i.measureText(l).width>420&&r?(i.fillText(r,66,a),a+=38,r=c):r=l}i.fillText(r,66,a),i.fillStyle="#c0244f",i.font='30px "Gochi Hand", cursive',i.fillText(String(t),470,50);let o=new qn(e);return o.colorSpace=qe,o.anisotropy=4,o}var $o=class extends ci{constructor(t){super(t),this.R=19,this.music="music_soft",this.ambience=["amb_wind"],this.surface="paper",this.spawn={dir:q(0,1,0),facing:q(0,0,1)}}build(){Gi("#ffd9e6","#fff5e6","#ffd9e6"),h.stars.material.opacity=0;let t=be();t.planeBest=t.planeBest||0,this.addGround(["#fffaf0","#fdf3e1","#fff6e8"],81,20);for(let x=-78;x<=78;x+=9){let _=x*Math.PI/180,g=(this.R+.015)*Math.cos(_),p=N(new ke(g,.035,3,160),F(x===-69?"#ff9db5":"#bcd3ff"));p.rotation.x=Math.PI/2,p.position.y=(this.R+.015)*Math.sin(_),this.g.add(p),this.stat(p)}let e=ae(82);this.bookDir=nt(-80,300),this.planeDir=nt(28,200),this.origamiDir=nt(-30,90);let i=[[q(0,1,0),3],[this.bookDir,5],[this.planeDir,3],[this.origamiDir,3]];for(let x=0;x<9;x++){let _=nt(-70+e()*140,e()*360);if(i.some(([v,y])=>oe(_,v,this.R)<y))continue;let g=new $,p=Ae(["#ffd93b","#5b8dff","#ff5d8f","#5fd3b0"]);g.add(N(new me(.28,.28,3.2,6),F(p),0,1.6,0)),g.add(N(new Ie(.28,.6,6),F("#f2d0a4"),0,3.5,0)),g.add(N(new Ie(.1,.22,6),F("#333333"),0,3.72,0)),g.add(N(new me(.29,.29,.3,6),F("#ff9db5"),0,-.05,0)),this.put(g,_),g.rotateX(.15),this.stat(g),h.solids.push({dir:_,r:.45,top:3.6,occ:.6})}for(let x=0;x<10;x++){let _=nt(-70+e()*140,e()*360);if(i.some(([v,y])=>oe(_,v,this.R)<y))continue;let g=new $,p=N(new hs(.5,1),F("#ffffff",{flatShading:!0}));p.position.y=.4,g.add(p),this.stat(this.put(g,_,0,e()*6))}this.pages=[];let n=ae(83);us.pages.forEach(([x],_)=>{if(h.state.pages.includes(_))return;let g=new Kt(new di(1.5,1.1),new De({map:sf(x,_+1),side:Fe})),p=new $;p.add(g);let v=nt(-60+n()*120,_/8*360+n()*30),y=_===6,b=Ht({obj:p,dir:v.clone(),h:y?3.3:1.3+n()*1.1,r:1.35,rh:1.7,kind:"page",idx:_,noPlace:!0,touch:w=>this.takePage(w)});Object.assign(b,{home:v,baseH:b.h,ph:n()*6,drift:q(),face:Wt(v)}),b.update=w=>this.updatePage(b,w),this.pages.push(b)});let r=[[0,.5,1.4],[.5,1,1.15],[.2,1.5,.95],[.6,2,.8]],a=Wt(this.bookDir);if(r.forEach(([x,_,g],p)=>{let v=gt(this.bookDir,a,x,this.R),y=new $;y.add(N(new Et(g*1.7,.5,g*1.3),F(["#5b8dff","#ff5d8f","#5fd3b0","#ffd93b"][p]),0,-.25,0)),y.add(N(new Et(g*1.6,.4,g*1.32),F("#fffaf0"),.06,-.25,0)),this.stat(this.put(y,v,_,p*.4)),ki({dir:v,r:g*.75,top:_,thick:.5,type:"wood"}),p===3&&(this.secretDir=v)}),!Ne("secret")){let x=new Kt(new di(1.2,.85),new De({map:sf(us.secret[0],"\u2665"),side:Fe})),_=new $;_.add(x),this.secretE=Ht({obj:_,dir:this.secretDir.clone(),h:2.8,r:1,rh:1.4,bob:!0,spin:!0,kind:"secretpage",touch:()=>this.secretPage()})}let o=new $;o.add(N(new Et(1.8,.12,1.1),F("#c98f5a"),0,.9,0));for(let[x,_]of[[-.8,-.45],[.8,-.45],[-.8,.45],[.8,.45]])o.add(N(new Et(.1,.9,.1),F("#8a5a3c"),x,.45,_));let c=this.makePlane();c.position.y=1.05,o.add(c);let l=Ee("Paper planes",{bg:"#ffffff",font:'800 38px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45});l.position.y=1.9,o.add(l),Ht({obj:o,dir:this.planeDir,r:1.8,kind:"desk",action:{label:"Fly a paper plane",fn:()=>this.planeGame()}}),h.solids.push({dir:this.planeDir,r:.9,top:1});let d=new $;d.add(N(new me(.9,.9,.1,20),F("#ff9db5"),0,.8,0)),d.add(N(new me(.12,.2,.8,8),F("#8a5a3c"),0,.4,0));let f=Ee("Origami",{bg:"#ffffff",font:'800 38px "Baloo 2", sans-serif',pad:12,radius:14,scale:.45});f.position.y=1.7,d.add(f),Ht({obj:d,dir:this.origamiDir,r:1.8,kind:"origami",action:{label:"Fold a paper heart",fn:()=>this.fold()}}),h.solids.push({dir:this.origamiDir,r:.8,top:.9}),this.skyHearts=[];for(let x=0;x<(h.state.hearts||0);x++)this.addSkyHeart(x);this.streaks=[];for(let x=0;x<14;x++){let _=N(new di(2.2,.05),je("#ffffff",{transparent:!0,opacity:0,side:Fe}));this.g.add(_),this.streaks.push({m:_,t:99})}this.gustT=6;let u=ae(707),m=[];for(let x=0;x<14;x++)m.push([nt(-75+u()*150,u()*360),x%5===4?2.6:.9]);Wi(m),this.updateGoal()}makePlane(t=.5){let e=new $,i=new Te,n=[0,0,1,-.7,0,-.6,0,-.08,-.5,0,0,1,0,-.08,-.5,.7,0,-.6,0,0,1,0,-.08,-.5,0,-.3,-.55];return i.setAttribute("position",new ne(n,3)),i.computeVertexNormals(),e.add(new Kt(i,new De({color:"#ffffff",side:Fe,flatShading:!0}))),e.scale.setScalar(t),e}updatePage(t,e){let i=h.player;if(oe(t.dir,i.dir,this.R)<3.4&&Math.random()<e*.9&&!t.gusting&&(t.gusting=.8,t.drift.copy(qt(i.dir,t.dir).multiplyScalar(3.2)),L.play3D("paper",Re(t),h.camera,{vol:.6})),t.gusting>0)t.gusting-=e,t.dir.copy(gt(t.dir,t.drift.clone().normalize(),t.drift.length()*e,this.R)),t.drift.copy(Ye(t.drift,t.dir));else{t.gusting=0;let r=oe(t.dir,t.home,this.R),a=Wt(t.dir).applyAxisAngle(t.dir,h.time*.3+t.ph);t.dir.copy(gt(t.dir,r>6?qt(t.dir,t.home):a,(r>6?1.2:.6)*e,this.R))}t.face.lerp(Wt(t.dir).applyAxisAngle(t.dir,h.time*.6+t.ph),.05).normalize(),t.face.copy(Ye(t.face,t.dir)).normalize(),t.h=t.baseH+Math.sin(h.time*1.6+t.ph)*.35,zt(t.obj,t.dir,this.R,t.h),Me(t.obj,t.dir,t.face),t.obj.children[0].rotation.set(Math.sin(h.time*2.3+t.ph)*.4,0,Math.sin(h.time*1.7+t.ph)*.3)}takePage(t){h.state.pages.push(t.idx),Ot(),L.play("crinkle",{important:!0}),L.play("pen",{delay:.3,vol:.6}),te(Re(t),{count:12,kind:"heart"}),We(t),li(),this.updateGoal();let e=h.state.pages.length,[i,n]=us.pages[t.idx];ii({kicker:`Page ${t.idx+1} of 8 (${e} caught)`,title:"Your letter",quote:i,reply:n,photo:Qe.paper}).then(async()=>{e>=8&&!Ce()&&(jt("pages",!0),mi("letters"),await Vi(us.memory),Rt("The last planet is waiting...","pink",4e3),this.updateGoal())})}secretPage(){L.play("crinkle",{important:!0}),We(this.secretE),h.state.secrets.paper=!0,ii({kicker:"Secret page",title:"The last line",quote:us.secret[0],reply:us.secret[1],photo:Qe.paper}).then(()=>jt("secret"))}fold(){he(!0);let t=0,e=['<rect x="20" y="20" width="80" height="80" fill="#ff9db5"/>','<path d="M20 20h80v80z" fill="#ff9db5"/><path d="M20 20l80 80H20z" fill="#ff7aa0"/>','<path d="M60 105 20 60a22 22 0 0 1 40-25z" fill="#ff7aa0"/><path d="M60 105l40-45a22 22 0 0 0-40-25z" fill="#ff9db5"/>','<path d="M60 108C10 72 14 30 38 26c12-2 20 6 22 14 2-8 10-16 22-14 24 4 28 46-22 82z" fill="#ff5d8f"/>'],i=Ii(`<h3>Fold a paper heart</h3><svg viewBox="0 0 120 120" width="120" height="120" id="osvg">${e[0]}</svg><div class="row" style="display:flex;gap:10px;justify-content:center"><button class="btn pink" id="ofold">Fold</button><button class="btn small" id="ostop">Stop</button></div>`);i.querySelector("#ofold").addEventListener("click",()=>{t++,L.play("paper",{important:!0,minGap:0}),i.querySelector("#osvg").innerHTML=e[Math.min(t,3)],t>=3&&(i.querySelector("#ofold").disabled=!0,setTimeout(()=>{ri(),he(!1),h.state.hearts=(h.state.hearts||0)+1,Ot(),this.addSkyHeart(h.state.hearts-1,!0),L.play("sparkle",{important:!0}),Rt(`Paper heart ${h.state.hearts} is floating up`,"pink"),h.state.hearts>=3&&jt("hearts"),li()},500))}),i.querySelector("#ostop").addEventListener("click",()=>{ri(),he(!1)})}addSkyHeart(t,e=!1){let i=Sr(Ae(["#ff5d8f","#ff9db5","#ffffff"]),.4),n=new $;n.add(i);let r=e?this.origamiDir.clone():gt(this.origamiDir,Wt(this.origamiDir).applyAxisAngle(this.origamiDir,t),2+t,this.R);this.g.add(n);let a={g:n,d:r,h:e?1:7+t%4,target:7+t%4,ph:t};this.skyHearts.push(a)}async planeGame(){he(!0),h.inputBlock=!0;let t=this.R,e=this.planeDir.clone(),i=qt(e,q(0,1,0)).negate(),n=q().crossVectors(e,i).normalize(),r=this.makePlane(.9);this.g.add(r);let a=ae(84+(be().planeRuns||0)),o=[];for(let _=0;_<10;_++){let g=9+_*6.5,p=(a()-.5)*7.5,v=2.4+a()*4.8,y=e.clone().applyAxisAngle(n,g/t).addScaledVector(n,Math.tan(p/t)).normalize(),b=ef(1.4,"#ffd93b"),w=new $;w.add(b),zt(w,y,t,v);let M=e.clone().applyAxisAngle(n,(g+.1)/t).sub(e.clone().applyAxisAngle(n,g/t)).normalize();Me(w,y,M),b.rotation.x=0,this.g.add(w),o.push({g:w,m:b,d:y,h:v,s:g,lat:p,hit:!1})}Rt("Steer with the joystick (or arrow keys). Fly through the rings!","",3500),L.play("whoosh",{important:!0});let c=0,l=0,d=4,f=0,u=7.5,m=9+10*6.5+3;await new Promise(_=>{let g=performance.now(),p=v=>{let y=Math.min(.05,(v-g)/1e3);g=v;let b=ko(),w=Ti(At.mx+b.x,-1,1),M=Ti(At.my+b.y,-1,1);c+=u*y,l=Ti(l-w*5*y,-5,5),d=Ti(d+M*4*y,1.2,9);let C=e.clone().applyAxisAngle(n,c/t).addScaledVector(n,Math.tan(l/t)).normalize(),O=e.clone().applyAxisAngle(n,(c+.5)/t).addScaledVector(n,Math.tan(l/t)).normalize().sub(C).normalize();zt(r,C,t,d),Me(r,C,O),r.rotateZ(w*.5),r.rotateX(-M*.25),Math.random()<.35&&fs(r.position.clone().addScaledVector(O,-.6),C,1,.08);let T=r.position.clone(),E=C.clone();Ai(T.clone().addScaledVector(O,-5).addScaledVector(E,1.6),T.clone().addScaledVector(O,3),6,E);for(let P of o)if(!P.hit&&Math.abs(P.s-c)<.6){let G=Math.abs(P.lat-l),Y=Math.abs(P.h-d);G<1.45&&Y<1.45&&(P.hit=!0,f++,P.m.material=F("#5fd3b0",{emissive:"#5fd3b0",emissiveIntensity:.5}),L.play("ring_pass",{important:!0,minGap:0}),te(P.g.position.clone(),{count:10,kind:"spark"}))}Mi(`Rings: ${f}/10`,c/m),c<m?requestAnimationFrame(p):_()};requestAnimationFrame(p)}),L.play(f>=6?"victory":"banjo",{important:!0}),Rt(`Paper plane: ${f}/10 rings${f>=6?"!":". Get 6 to tick it off"}`,f>=6?"gold":"",3500);let x=be();x.planeRuns=(x.planeRuns||0)+1,x.planeBest=Math.max(x.planeBest||0,f),Ot(),f>=6&&jt("plane"),this.g.remove(r);for(let _ of o)this.g.remove(_.g);Mi(null),Ji(),gn(),h.inputBlock=!1,he(!1),li()}updateGoal(){let t=h.state.pages.length;this.goalText=Ce()?"Goal done! Take the rocket to the last planet":`Catch the pages of your letter (${t}/8)`,Ze()}enter(){Di(us.arrive),Ce()&&Ei(gt(q(0,1,0),q(-1,0,0),4,this.R))}update(t){this.gustT-=t;let e=h.player;if(this.gustT<=0){this.gustT=Ct(7,11),this.gust=1.2,this.gustDir=Wt(e.dir).applyAxisAngle(e.dir,Ct(0,6.28)),L.play("whoosh_small",{vol:.6});for(let i of this.streaks)i.t=Ct(-.4,0)}this.gust>0&&(this.gust-=t,h.locked||e.vel.addScaledVector(Ye(this.gustDir,e.dir),3.5*t));for(let i of this.streaks){if(i.t+=t,i.t<0||i.t>1.2||!this.gustDir){i.m.material.opacity=0;continue}(!i.base||i.t<t*1.5)&&(i.base=gt(e.dir,Wt(e.dir).applyAxisAngle(e.dir,Ct(0,6.28)),Ct(1,7),this.R),i.hh=Ct(.5,3));let n=gt(i.base,Ye(this.gustDir,i.base).normalize(),i.t*9,this.R);zt(i.m,n,this.R,i.hh),Me(i.m,n,q().crossVectors(n,Ye(this.gustDir,n)).normalize()),i.m.rotateY(Math.PI/2),i.m.material.opacity=Math.sin(i.t/1.2*Math.PI)*.6}for(let i of this.skyHearts)i.h+=(i.target-i.h)*pi(.8,t),zt(i.g,i.d,this.R,i.h+Math.sin(h.time+i.ph)*.3),i.g.children[0].rotation.y+=t*.8}hint(){let t=this.pages.filter(e=>e.alive);if(t.length){let e=t[0],i=1e9;for(let n of t){let r=oe(n.dir,h.player.dir,this.R);r<i&&(i=r,e=n)}return e.dir}return Ne("plane")?Ne("hearts")?h.rocket&&h.rocket.alive?h.rocket.dir:null:this.origamiDir:this.planeDir}dispose(){Mi(null),h.stars.material.opacity=.9,h.inputBlock=!1}};var Zn=4e3,ni=q(0,1,0),gi=(s,t)=>q(s,Zn,t).normalize(),ai=(s,t,e=0)=>gi(s,t).multiplyScalar(Zn+e),Zo=s=>({x:s.x/s.y*Zn,z:s.z/s.y*Zn}),Jo=[[0,"#5a8fe0","#ffc38a","#ffb07a","#4a86b8","#fff2b0",1.7,2],[.35,"#6a6fc8","#ff8a6a","#ff7a6a","#c8707a","#ff9a4a",1.3,1.5],[.68,"#2c2f73","#c86aa0","#8a4a8a","#5a3a78","#ff5a5a",.8,.5],[1,"#0b0f2e","#2a2357","#120f30","#0e1430","#ff5a5a",.45,.1]];function y_(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,"rgba(255,255,240,1)"),e.addColorStop(.28,"rgba(255,240,200,1)"),e.addColorStop(.36,"rgba(255,200,140,0.55)"),e.addColorStop(1,"rgba(255,160,120,0)"),t.fillStyle=e,t.fillRect(0,0,256,256);let i=new qn(s);return i.colorSpace=qe,i}function x_(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255,230,170,0)"),e.addColorStop(.5,"rgba(255,220,160,0.55)"),e.addColorStop(1,"rgba(255,200,150,0.9)"),t.fillStyle=e,t.fillRect(0,0,64,256);let i=t.createLinearGradient(0,0,64,0),n=t.getImageData(0,0,64,256);for(let a=0;a<256;a++)for(let o=0;o<64;o++){let c=1-Math.abs(o-32)/32;n.data[(a*64+o)*4+3]*=c*c}t.putImageData(n,0,0);let r=new qn(s);return r.colorSpace=qe,r}var Ko=class extends ci{constructor(t){super(t),this.R=Zn,this.music="music_soft",this.ambience=["amb_ocean"],this.surface="grass",this.spawn={dir:gi(21,0),facing:q(-1,0,0)},this.noPet=!0}build(){h.backdrop.visible=!1,h.stars.visible=!1,h.sunFixed=!0,h.camD=7.5,h.camH=3.4;let t=Cn(Zn,-.12,35,"#f3d9a4",4,"#e3c58c");this.stat(this.put(t,ni));let e=Cn(Zn,0,31,"#7fcf7a",.5,"#6cb86a");this.stat(this.put(e,ni,.002));let i=ae(91);for(let y=0;y<14;y++){let b=N(new $i(2+i()*3,18),F(Ae(["#8fd87f","#74c470","#9be08a"])));b.rotation.x=-Math.PI/2,b.position.y=.012;let w=new $;w.add(b),this.stat(this.put(w,gi(-26+i()*52,-26+i()*52),0))}this.oceanMat=new De({color:"#4a86b8",emissive:"#203850",emissiveIntensity:.4});let n=N(new $i(3200,64),this.oceanMat);n.rotation.x=-Math.PI/2;let r=new $;r.add(n),this.put(r,ni,-.4),this.waves=[];let a=N(new br(34.6,35.6,96),je("#ffffff",{transparent:!0,opacity:.35,depthWrite:!1}));a.rotation.x=-Math.PI/2;let o=new $;o.add(a),this.put(o,ni,-.37),this.waves.push(a),this.sun=new mr(new As({map:y_(),transparent:!0,depthWrite:!1,fog:!1})),this.sun.scale.set(260,260,1),this.g.add(this.sun),this.glow=N(new di(60,900),new ji({map:x_(),transparent:!0,depthWrite:!1})),this.glow.rotation.x=-Math.PI/2,this.glow.rotation.z=Math.PI/2;let c=new $;c.add(this.glow),this.glow.position.set(-480,.02,0),this.put(c,ni,-.38);let l=1500,d=new Float32Array(l*3),f=new Float32Array(l*3),u=ae(92);for(let y=0;y<l;y++){let b;do b=q(u()*2-1,u()*.95+.05,u()*2-1);while(b.length()>1);b.normalize().multiplyScalar(1300),d.set([b.x,b.y,b.z],y*3);let w=new Ut().setHSL(.58+u()*.3,.5,.8+u()*.2);f.set([w.r,w.g,w.b],y*3)}let m=new Te;m.setAttribute("position",new Ge(d,3)),m.setAttribute("color",new Ge(f,3)),this.stars=new gr(m,new Rs({size:2.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1})),h.scene.add(this.stars);let x=(y,b)=>Math.abs(b)<3&&y>-27&&y<27||y<-18&&Math.abs(b)<6||Math.hypot(y,b)<5,_=0;for(;_<16;){let y=i()*6.28,b=14+i()*14,w=Math.cos(y)*b,M=Math.sin(y)*b;if(x(w,M))continue;let C=xn(i,Ae(["#5fbf6a","#4fae5c","#79c96b"]),"#8a5a3c");C.scale.setScalar(1.3+i()*.6),this.stat(this.put(C,gi(w,M),0,i()*6)),h.solids.push({dir:gi(w,M),r:.45,top:3,occ:1.8,occTop:5}),_++}for(let y=0;y<70;y++){let b=i()*6.28,w=4+i()*25,M=Math.cos(b)*w,C=Math.sin(b)*w;if(Math.abs(C)<1.6&&M>-27&&M<27)continue;let O=_n(i);O.scale.setScalar(1.2),this.stat(this.put(O,gi(M,C),0,i()*6))}this.lanterns=[];for(let[y,b]of[[-21,-3.2],[-21,3.2],[8,-2.6],[-8,2.6],[16,2.6],[-15,-2.6]]){let w=new $;w.add(N(new me(.06,.08,2.2,8),F("#3a3a48"),0,1.1,0));let M=N(new we(.22,12,10),new De({color:"#fff1c4",emissive:"#ffcc66",emissiveIntensity:.2}),0,2.3,0);w.add(M,N(new Ie(.3,.2,8),F("#3a3a48"),0,2.5,0)),this.put(w,gi(y,b)),h.solids.push({dir:gi(y,b),r:.2,top:2.4}),this.lanterns.push(M)}for(let y=0;y<8;y++){let b=i()*6.28,w=yn(i,"#b9ad98");w.scale.setScalar(1.2),this.stat(this.put(w,gi(Math.cos(b)*32.5,Math.sin(b)*32.5),-.1))}for(let y=22;y>-22;y-=1.6){if(Math.abs(y)<1.8)continue;let b=N(new me(.55,.6,.08,10),F("#d8d0c0"));b.position.y=.02;let w=new $;w.add(b),this.stat(this.put(w,gi(y,Math.sin(y*.4)*.3),0,y))}this.benchX=-24.5;let g=new $,p=F("#a8703c"),v=F("#3a3a48");for(let y=0;y<3;y++)g.add(N(new Et(2.6,.07,.17),p,0,.46,-.2+y*.2));for(let y=0;y<2;y++){let b=N(new Et(2.6,.17,.06),p,0,.7+y*.22,-.32);b.rotation.x=-.12,g.add(b)}for(let y of[-1.15,1.15])g.add(N(new Et(.08,.46,.5),v,y,.23,0)),g.add(N(new Et(.08,.6,.08),v,y,.75,-.33));this.put(g,gi(this.benchX,0)),Me(g,gi(this.benchX,0),q(-1,0,0)),this.stat(g),h.solids.push({dir:gi(this.benchX,-.7),r:.5,top:.6},{dir:gi(this.benchX,.7),r:.5,top:.6}),this.box=new $,this.box.add(N(new Et(1.3,1,1.3),F("#ffffff"),0,.5,0)),this.lid=new $,this.lid.add(N(new Et(1.45,.25,1.45),F("#f7f4fb"),0,.12,0)),this.lid.position.y=1,this.box.add(this.lid),this.put(this.box,ni),h.solids.push({dir:ni.clone(),r:.85,top:1.3}),this.boxE=Ht({obj:new $,dir:ni.clone(),r:2.4,kind:"box",action:{label:"Open the box",fn:()=>this.openBox(),when:()=>!h.state.finale&&!this.opened}}),this.hbd=Ee(mn.box,{color:"#ffffff",font:'800 76px "Baloo 2", sans-serif',pad:10,stroke:"#ff5d8f",strokeW:14,scale:1,maxW:1400}),this.hbd.visible=!1,this.g.add(this.hbd),this.moha=Yn(),this.g.add(this.moha.obj),this.m={x:-2.4,z:0,a:Math.PI/2,h:0},this.moha.obj.visible=!1,h.state.finale&&(this.opened=!0,this.lid.position.set(1.3,.12,.4),this.lid.rotation.set(0,.3,-1.2),this.hbd.visible=!0,this.hbdH=3.6,this.moha.obj.visible=!0,this.m={x:-30.4,z:1.2,a:Math.PI/2,h:-.12},this.mohaE=Ht({obj:new $,dir:gi(this.m.x,this.m.z),r:2.4,kind:"moha",action:{label:"Watch the sunset with Moha again",fn:()=>this.toBench(!0)}})),this.sky(0),this.updateGoal()}sky(t){t=Ti(t,0,1);let e=0;for(;e<Jo.length-2&&t>Jo[e+1][0];)e++;let i=Jo[e],n=Jo[e+1],r=Ti((t-i[0])/(n[0]-i[0]),0,1),a=l=>new Ut(i[l]).lerp(new Ut(n[l]),r);h.skyMat.uniforms.top.value.copy(a(1)),h.skyMat.uniforms.mid.value.copy(a(2)),h.skyMat.uniforms.bot.value.copy(a(3)),h.skyMat.uniforms.horizon.value=-.02,this.oceanMat.color.copy(a(4)),this.oceanMat.emissive.copy(a(4)).multiplyScalar(.35),this.sun.material.color.copy(a(5)),h.hemi.intensity=Is(i[6],n[6],r),h.hemi.color.set("#ffe9d6").lerp(new Ut("#8f9bff"),t),h.hemi.groundColor.set("#7a5a6a"),h.sun.intensity=Is(i[7],n[7],r),h.sun.color.set("#ffd2a0").lerp(new Ut("#ff7a6a"),t);let o=(10-15*Ti(t/.85,0,1))*Math.PI/180,c=q(-Math.cos(o),Math.sin(o),.12).normalize();this.sunDir=c,this.sun.position.copy(ni.clone().multiplyScalar(Zn)).addScaledVector(c,1150),this.sun.material.opacity=Ti(1-(t-.75)*6,0,1),this.glow.material.opacity=Ti(1-t*1.3,0,1),h.sun.position.copy(h.camera.position).addScaledVector(c.clone().setY(Math.max(.25,c.y)),50),h.sun.target.position.copy(h.camera.position),this.stars.material.opacity=Ti((t-.55)/.4,0,1)*.95;for(let l of this.lanterns)l.material.emissiveIntensity=.2+Ti((t-.4)*2,0,1)*1.4;this.skyK=t}updateGoal(){this.goalText=h.state.finale?"Happy birthday, Lamoyte":this.opened?"...":"Find the white box",Ze()}enter(){h.state.finale?this.later(()=>Rt("Moha is waiting by the bench"),2500):Di(mn.arrive,3e3)}placeMoha(){let t=gi(this.m.x,this.m.z);zt(this.moha.obj,t,Zn,this.m.sitH??this.groundHeight(t)),Me(this.moha.obj,t,q(Math.sin(this.m.a),0,Math.cos(this.m.a)))}herXZ(){return Zo(h.player.dir)}setHer(t,e,i,n){let r=h.player;r.dir.copy(gi(t,e)),r.h=n??this.groundHeight(r.dir),r.vel.set(0,0,0),r.vy=0,i!==void 0&&r.facing.set(Math.sin(i),0,Math.cos(i))}walkBoth(t,e=3.2){return new Promise(i=>{h.rigOverride=!0;let n=this.herXZ(),r={x:this.m.x,z:this.m.z},a=Math.hypot(t.her[0]-n.x,t.her[1]-n.z),o=Math.hypot(t.him[0]-r.x,t.him[1]-r.z),c=Math.max(a,o)/e,l=performance.now(),d=()=>{let f=Math.min(1,(performance.now()-l)/1e3/Math.max(.01,c)),u=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2,m=Is(n.x,t.her[0],u),x=Is(n.z,t.her[1],u),_=Math.atan2(t.her[0]-n.x,t.her[1]-n.z);a>.05?this.setHer(m,x,_):this.setHer(m,x),this.m.x=Is(r.x,t.him[0],u),this.m.z=Is(r.z,t.him[1],u),o>.05&&(this.m.a=Math.atan2(t.him[0]-r.x,t.him[1]-r.z)),h.rig.mode=f<1&&a>.05?"walk":"idle",h.rig.speed=e,this.moha.mode=f<1&&o>.05?"walk":"idle",this.moha.speed=e,f<1?requestAnimationFrame(d):i()};d()})}faceEachOther(){let t=this.herXZ();this.setHer(t.x,t.z,Math.atan2(this.m.x-t.x,this.m.z-t.z)),this.m.a=Math.atan2(t.x-this.m.x,t.z-this.m.z)}async openBox(){this.opened=!0,he(!0),h.rigOverride=!0,h.rig.mode="idle";let t=this.herXZ(),e=Math.atan2(t.z,t.x),i=q(-Math.sin(e),0,Math.cos(e));Ai(ai(t.x*.5+i.x*6,t.z*.5+i.z*6,3.2),ai(0,0,1.6),2.2,ni),this.setHer(t.x,t.z,Math.atan2(-t.x,-t.z)),L.play("box_open",{important:!0}),L.play("popper",{important:!0,delay:.3}),L.play("fanfare",{important:!0,delay:.5});let n=performance.now();await new Promise(m=>{let x=()=>{let _=Math.min(1,(performance.now()-n)/1e3);this.lid.position.set(_*1.3,1+Math.sin(_*Math.PI)*1.4-_*.88,_*.4),this.lid.rotation.set(0,_*.3,-_*1.2),_<1?requestAnimationFrame(x):m()};x()}),te(ai(0,0,1.3),{count:70,kind:"confetti",speed:7,up:ni}),te(ai(0,0,1.3),{count:20,kind:"heart",up:ni}),this.hbd.visible=!0,this.hbdH=1.2,h.rig.play("dance",2.2),L.play("sparkle",{important:!0,delay:.4}),await ge(2600);let r=this.herXZ(),a=Math.hypot(r.x,r.z)||1;h.rigOverride=!0,await this.walkBoth({her:[r.x/a*4.6,r.z/a*4.6],him:[this.m.x,this.m.z]},2.2),this.setHer(r.x/a*4.6,r.z/a*4.6,Math.atan2(-r.x,-r.z)),this.moha.obj.visible=!0;let o=this.herXZ(),c=q(-o.x,0,-o.z).normalize(),l=q(-c.z,0,c.x);this.m={x:-c.x*1.4,z:-c.z*1.4,a:0,h:0},L.play("cloth",{important:!0});let d={x:o.x+l.x*1.4-c.x*.4,z:o.z+l.z*1.4-c.z*.4};await this.walkBoth({her:[o.x,o.z],him:[this.m.x+l.x*1.6,this.m.z+l.z*1.6]},2.6),await this.walkBoth({her:[o.x,o.z],him:[d.x,d.z]},2.6),this.faceEachOther();let f={x:(o.x+d.x)/2,z:(o.z+d.z)/2},u=q(f.x,0,f.z).normalize();if(Ai(ai(f.x+u.x*4.2-l.x*.5,f.z+u.z*4.2-l.z*.5,2),ai(f.x,f.z,1.5),2,ni),L.duck(!0),await It(this.moha.obj,mn.moha[0],{pitch:.85,height:2.7}),await It(h.rig.obj,"MOHA!!",{pitch:1.25,dur:1.2}),await It(this.moha.obj,mn.moha[1],{pitch:.85,height:2.7}),await It(this.moha.obj,mn.moha[2],{pitch:.85,height:2.7,dur:1.8}),await It(h.rig.obj,"you made all of this??",{pitch:1.25}),await It(this.moha.obj,"for you. always.",{pitch:.85,height:2.7}),(h.state.flowers||0)>0){let m=this.makeBouquet();h.rig.p.arms[1].add(m),m.position.set(0,-.5,.12),await It(h.rig.obj,`I brought you ${h.state.flowers} flowers from Planet VC`,{pitch:1.25}),await It(this.moha.obj,mn.flowers,{pitch:.85,height:2.7}),h.rig.p.arms[1].remove(m),this.moha.p.arms[1].add(m),L.play("cloth",{important:!0}),this.bouquet=m}L.duck(!1),await this.holdToHug(),await this.hug(),await this.toBench(!1)}makeBouquet(){let t=new $,e=ae(5),i=N(new Ie(.16,.42,10,1,!0),F("#ff9db5",{side:Fe}),0,-.05,0);i.rotation.x=Math.PI,t.add(i);for(let n=0;n<5;n++){let r=_n(e);r.scale.setScalar(.55),r.position.set((e()-.5)*.15,0,(e()-.5)*.15),r.rotation.z=(e()-.5)*.5,t.add(r)}return t.rotation.x=-Math.PI/2+.4,t}holdToHug(){return new Promise(t=>{let e=dt("holdHug"),i=dt("hugRing");e.classList.remove("hide"),ks(!1);let n=!1,r=0,a=0,o=performance.now(),c=m=>{let x=(m-o)/1e3;if(o=m,r=Ti(r+(n?x/1.4:-x*2),0,1),i.setAttribute("stroke-dashoffset",String(390-390*r)),r>=1){e.classList.add("hide"),i.setAttribute("stroke-dashoffset","390"),u(),t();return}a=requestAnimationFrame(c)},l=m=>{m.preventDefault(),n=!0,L.play("heartbeat",{vol:.5,important:!0})},d=()=>{n=!1},f=m=>{(m.code==="Space"||m.code==="Enter")&&(n=m.type==="keydown")};e.addEventListener("pointerdown",l),e.addEventListener("pointerup",d),e.addEventListener("pointerleave",d),e.addEventListener("pointercancel",d),window.addEventListener("keydown",f),window.addEventListener("keyup",f);let u=()=>{cancelAnimationFrame(a),e.removeEventListener("pointerdown",l),e.removeEventListener("pointerup",d),e.removeEventListener("pointerleave",d),e.removeEventListener("pointercancel",d),window.removeEventListener("keydown",f),window.removeEventListener("keyup",f)};a=requestAnimationFrame(c)})}async hug(){let t=this.herXZ(),e=this.m.x-t.x,i=this.m.z-t.z,n=Math.hypot(e,i),r=(t.x+this.m.x)/2,a=(t.z+this.m.z)/2,o=e/n,c=i/n;await this.walkBoth({her:[r-o*.34,a-c*.34],him:[r+o*.34,a+c*.34]},2),this.faceEachOther(),h.rig.mode="hug",this.moha.mode="hug",h.rig.headTilt=.2,mi("found"),L.playMusic("music_sunset",3);for(let l=0;l<5;l++)setTimeout(()=>L.play("heartbeat",{important:!0,vol:.8,minGap:0}),l*900);this.orbit={a:Math.atan2(-c,o),x:r,z:a,t:0};for(let l=0;l<6;l++)setTimeout(()=>te(ai(r,a,2.2),{count:8,kind:"heart",up:ni}),l*700);await ge(8e3),this.orbit=null,h.rig.headTilt=0,h.rig.mode="idle",this.moha.mode="idle",await It(this.moha.obj,mn.after,{pitch:.85,height:2.7})}async toBench(t){he(!0),ks(!1),h.rigOverride=!0,this.mohaE&&(We(this.mohaE),this.mohaE=null);let e=-32.2;Ai(ai(this.herXZ().x+6,4,3),ai(-26,0,1),1.2,ni),await this.walkBoth({her:[this.benchX+1.6,-2.5],him:[this.benchX+1.6,-1.6]},3.4),await this.walkBoth({her:[this.benchX-1.6,-2.5],him:[this.benchX-1.6,-1.6]},3),await this.walkBoth({her:[e+.9,-.42],him:[e+.9,.42]},2.4),this.setHer(e+.9,-.42,-Math.PI/2),this.m.a=-Math.PI/2,await ge(400),h.freeze=!0,this.setHer(e,-.42,-Math.PI/2,-.02),this.m.x=e,this.m.z=.42,this.m.sitH=-.02,h.rig.mode="sit",this.moha.mode="sit",L.play("step_dirt",{important:!0}),L.play("cloth",{important:!0,delay:.2}),fs(ai(e,0,-.1),ni,6,.25,"#f3e3c0"),Ai(ai(e+5.6,0,2.1),ai(e-60,0,5.5),1,ni),await ge(1600);for(let i=0;i<=30;i++)h.rig.roll=-.3*(i/30),h.rig.headTilt=-.32*(i/30),await ge(30);this.moha.armAround=!0,te(ai(e,0,2.2),{count:6,kind:"heart",up:ni}),await this.sunset(t)}async sunset(t){this.sunsetT=0;let e=4+mn.letter.length*7.6;this.sunDur=e;let i=mn.letter,n=dt("letter");n.innerHTML="";let r=document.createElement("p");n.appendChild(r),await ge(3e3);for(let a of i)r.textContent=a,r.classList.add("on"),L.play("pen",{vol:.35}),await ge(6e3),r.classList.remove("on"),await ge(1300);for(;this.sunsetT<e;)await ge(300);L.setAmbience(["amb_ocean","amb_night"]),mi("stars"),t?await this.shootingStar():(await this.shootingStar(),await this.wish()),await this.fireworks(),h.state.finale=!0,h.state.done.box=!0,Ot(),this.updateGoal(),this.credits()}shootingStar(){return new Promise(t=>{let e=Ee("\u2726",{color:"#ffffff",font:"120px system-ui, sans-serif",pad:4,scale:1});e.material.depthWrite=!1,this.g.add(e);let i=[];L.play("shimmer_long",{important:!0});let n=performance.now(),r=ai(-300,-260,220),a=ai(-280,240,120),o=()=>{let c=Math.min(1,(performance.now()-n)/1600);if(e.position.copy(r).lerp(a,c),e.scale.setScalar(26*(1-c*.6)),Math.random()<.7){let l=e.clone();l.material=e.material.clone(),l.material.opacity=.6,l.scale.multiplyScalar(.5),this.g.add(l),i.push({tr:l,t:0})}for(let l of i)l.t+=.016,l.tr.material.opacity=Math.max(0,.6-l.t);c<1?requestAnimationFrame(o):(this.g.remove(e),setTimeout(()=>i.forEach(l=>this.g.remove(l.tr)),900),t())};o()})}wish(){return new Promise(t=>{let e=Ii(`<h3>${$e(mn.wish)}</h3><p style="margin:0 0 8px;color:#6b6084;font-size:14px">Only you will ever see this. It stays on this phone.</p><textarea class="wishbox" id="wishTxt" maxlength="300" placeholder="I wish..."></textarea><div class="row" style="display:flex;gap:10px;justify-content:center;margin-top:10px"><button class="btn pink" id="wishGo">Send it to the stars</button><button class="btn small" id="wishSkip">Keep it in my heart</button></div>`),i=r=>{ri(),r&&(L.play("sparkle",{important:!0}),te(ai(this.benchX-1,0,2),{count:40,kind:"spark",colors:["#ffffff","#fff6b0","#b38bff"],speed:6,up:ni,life:2.4}),Rt("Your wish is with the stars","pink",3200)),setTimeout(t,1600)},n=e.querySelector("#wishTxt");e.querySelector("#wishGo").onclick=()=>{try{localStorage.setItem("lamoyte-wish",n.value)}catch{}i(!0)},e.querySelector("#wishSkip").onclick=()=>i(!1)})}async fireworks(){let t=Ee("HBD LAMOYTE",{color:"#fff6fb",font:'800 120px "Baloo 2", sans-serif',pad:20,stroke:"#ff5d8f",strokeW:16,scale:1});t.material.opacity=0,t.material.depthWrite=!1,t.position.copy(ai(-260,0,70)),t.scale.multiplyScalar(8),this.g.add(t),this.skyText=t;for(let i=0;i<12;i++)setTimeout(()=>{let n=ai(-120-Ct(0,80),Ct(-70,70),Ct(35,70));te(n,{count:70,kind:"spark",speed:22,life:2.2,up:ni,colors:[Ae(["#ff5d8f","#ffd93b","#7fd0ff","#b38bff","#5fd3b0"]),"#ffffff"]}),L.play("fireworks",{important:!0,vol:.7,minGap:0})},i*650+Ct(0,300));let e=performance.now();await new Promise(i=>{let n=()=>{let r=Math.min(1,(performance.now()-e)/2500);t.material.opacity=r,r<1?requestAnimationFrame(n):i()};n()}),await ge(6500)}credits(){let t=h.state,e=t.stats,i=dt("credits");i.innerHTML=`<div><h2>Happy birthday, Lamoyte</h2>${Ql.slice(0,2).map(n=>`<p>${$e(n)}</p>`).join("")}
      <div class="stats"><div><b>${t.totalFound}</b>bananas</div><div><b>${e.chickens}</b>chicken screams</div><div><b>${e.falls}</b>falls</div><div><b>${Object.keys(t.pals).length}</b>creatures</div><div><b>${Object.keys(t.ach).length}/12</b>achievements</div><div><b>${Math.max(1,Math.round(e.time/60))}</b>minutes</div></div>
      <div class="row" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn pink" id="stayBtn">Stay here with Moha</button><button class="btn" id="visitBtn">Visit our planets</button></div>
      <small>${Ql.slice(3).map($e).join("<br>")}</small></div>`,i.classList.remove("hide"),L.play("applause",{vol:.5}),dt("stayBtn").onclick=()=>{i.classList.add("hide"),this.stay()},dt("visitBtn").onclick=()=>{i.classList.add("hide"),this.standUp(),setTimeout(ua,300)}}stay(){let t=document.createElement("button");t.className="btn small",t.textContent="Stand up",t.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:max(20px,env(safe-area-inset-bottom));z-index:22;opacity:.85",t.onclick=()=>{t.remove(),this.standUp()},document.body.appendChild(t),this.standBtn=t,this.staying=!0}standUp(){this.standBtn&&(this.standBtn.remove(),this.standBtn=null),this.staying=!1,h.rig.headTilt=0,h.rig.roll=0,this.moha.armAround=!1,h.rigOverride=!1,h.freeze=!1;let t=-30.6;this.setHer(t,-.6,Math.PI/2),h.player.grounded=!0,this.moha.mode="idle",this.m.sitH=null,this.m.x=t-.6,this.m.z=1.2,this.m.a=Math.PI/2,h.camFwd.set(1,0,0),h.player.facing.set(1,0,0),Ji(),gn(),ks(!0),he(!1),this.mohaE||(this.mohaE=Ht({obj:new $,dir:gi(this.m.x,this.m.z),r:2.4,kind:"moha",action:{label:"Watch the sunset with Moha again",fn:()=>this.toBench(!0)}})),dt("letter").innerHTML="",this.skyText&&(this.g.remove(this.skyText),this.skyText=null)}bounds(t){let{x:e,z:i}=Zo(t.dir),n=Math.hypot(e,i);if(n>33.6){let r=33.6/n;t.dir.copy(gi(e*r,i*r))}}groundHeight(t){let{x:e,z:i}=Zo(t);return Math.hypot(e,i)>31?-.12:0}surfaceType(t){let{x:e,z:i}=Zo(t);return Math.hypot(e,i)>31?"sand":"grass"}update(t){if(this.sunsetT!==void 0&&this.sunsetT!==null?(this.sunsetT+=t,this.sky(this.sunsetT/(this.sunDur||78))):this.sky(this.skyK||0),this.hbd.visible){this.hbdH=Math.min(3,(this.hbdH||1.2)+t*1.4),this.hbd.position.copy(ai(0,0,this.hbdH+Math.sin(h.time*1.5)*.12));let i=.36*(.4+Math.min(1,(this.hbdH-1.2)/2.4)*.6);this.hbd.scale.set(this.hbd.userData.aspect*i,i,1)}if(this.moha.obj.visible&&(this.placeMoha(),this.moha.update(t)),this.orbit){let e=this.orbit;e.a+=t*.55,Ai(ai(e.x+Math.cos(e.a)*3.6,e.z+Math.sin(e.a)*3.6,2.1),ai(e.x,e.z,1.45),4,ni)}this.waves.forEach(e=>{let i=(Math.sin(h.time*.8)+1)/2;e.scale.setScalar(1+i*.02),e.material.opacity=.18+i*.22}),this.stars.position.copy(h.camera.position),this.staying&&Math.random()<t*.06&&this.shootingStar()}hint(){return h.state.finale?null:ni}dispose(){h.backdrop.visible=!0,h.stars.visible=!0,h.sunFixed=!1,h.camD=null,h.camH=null,h.hemi.intensity=1.6,h.hemi.color.set("#ffffff"),h.hemi.groundColor.set("#6a5a8a"),h.sun.intensity=2,h.sun.color.set("#fff4e0"),h.scene.remove(this.stars),h.rig.headTilt=0,h.rig.roll=0,h.freeze=!1,h.rigOverride=!1,this.standBtn&&this.standBtn.remove(),dt("letter").innerHTML="",dt("holdHug").classList.add("hide"),ks(!0)}};var rf=dt("c");h.planets={moon:Go,hello:Vo,vc:Wo,lol:Xo,blocks:qo,pals:Yo,squeak:jo,paper:$o,box:Ko};h.state=ju();try{$u(rf),Tu(rf),Fo(Math.min(window.devicePixelRatio||1,2),!0)}catch(s){h.noGL=!0,console.warn("3D graphics are not available here",s)}Qu();var ah=performance.now(),__=!0,vn={acc:0,n:0,wait:4},Lr=[[2,!0],[1.75,!0],[1.5,!0],[1.25,!0],[1.25,!1],[1,!1]],Jn=Lr.findIndex(s=>s[0]<=Math.min(window.devicePixelRatio||1,2));Jn<0&&(Jn=Lr.length-1);function v_(s){if(document.hidden||!h.planet||(vn.acc+=s,vn.n++,vn.acc<2500))return;let t=vn.acc/vn.n;if(vn.acc=0,vn.n=0,vn.wait>0){vn.wait--;return}t>21&&Jn<Lr.length-1?(Jn++,Fo(...Lr[Jn]),vn.wait=1):t<13&&Jn>0&&Lr[Jn-1][0]<=Math.min(window.devicePixelRatio||1,2)&&(Jn--,Fo(...Lr[Jn]),vn.wait=3)}function of(s){let t=s-ah,e=Math.min(.05,t/1e3);if(ah=s,t<200&&v_(t),__&&!h.noGL){try{Ju(e)}catch(i){console.error(i)}if(h.titleOrbit){h.titleOrbit+=e*.12;let i=q(0,1,0),n=h.R+9;Ai(q(Math.sin(h.titleOrbit)*n*.9,h.R+4,Math.cos(h.titleOrbit)*n*.9),q(0,h.R*.6,0),3,i)}h.renderer.render(h.scene,h.camera)}requestAnimationFrame(of)}requestAnimationFrame(of);document.addEventListener("visibilitychange",()=>{let s=document.hidden;L.pauseAll(s),s||(ah=performance.now())});dt("stacheBtn").addEventListener("click",()=>nh());dt("emoteBtn").addEventListener("click",()=>tf());dt("monkeyBtn").addEventListener("click",()=>ih());dt("mapBtn").addEventListener("click",()=>ua());dt("menuBtn").addEventListener("click",()=>Ku());dt("pname").addEventListener("click",()=>rh());if(window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches){let s=dt("joyhint");s.innerHTML="WASD or arrows: walk<br>Space: jump \xB7 E: use<br>Drag mouse: look \xB7 Wheel: zoom<br>M: mustache \xB7 G: monkey \xB7 Tab: map",s.style.cssText+=";width:auto;height:auto;border-radius:16px;padding:10px 14px;line-height:1.5;text-align:left;background:rgba(20,16,50,.35);border-style:solid",document.body.classList.add("desktop")}window.addEventListener("keydown",s=>{ds.open||h.locked||(s.code==="Digit1"&&(h.rig.play("wave",3),h.planet&&h.planet.onEmote("wave")),s.code==="Digit2"&&(h.rig.play("laugh",3),L.play("laugh_f",{vol:.6}),h.planet&&h.planet.onEmote("laugh")),s.code==="Digit3"&&(h.rig.play("dance",5),h.planet&&h.planet.onEmote("dance")),s.code==="Digit4"&&(h.rig.play("sit",6),h.planet&&h.planet.onEmote("sit")),s.code==="KeyM"&&nh(),s.code==="KeyG"&&ih(),s.code==="Tab"&&(s.preventDefault(),ua()))});var b_=dt("lockStars");for(let s=0;s<70;s++){let t=document.createElement("i");t.style.left=Math.random()*100+"%",t.style.top=Math.random()*100+"%",t.style.animationDelay=Math.random()*3+"s",b_.appendChild(t)}var Pn="",Qo=0,M_=dt("keys");["1","2","3","4","5","6","7","8","9","back","0","ok"].forEach(s=>{let t=document.createElement("button");t.textContent=s==="back"?"\u232B":s==="ok"?"\u2713":s,s==="ok"&&(t.className="ok"),t.setAttribute("aria-label",s==="back"?"Delete":s==="ok"?"Open":s),t.addEventListener("pointerdown",e=>{e.preventDefault(),tc(s)}),M_.appendChild(t)});window.addEventListener("keydown",s=>{dt("lock").classList.contains("hide")||(/^[0-9]$/.test(s.key)?tc(s.key):s.key==="Backspace"?tc("back"):s.key==="Enter"&&tc("ok"))});function cf(){let s=dt("code");if(!Pn){s.innerHTML='<span class="ph">DD MM YYYY</span>';return}let t=Pn;s.textContent=t.length>4?`${t.slice(0,2)} ${t.slice(2,4)} ${t.slice(4)}`:t.length>2?`${t.slice(0,2)} ${t.slice(2)}`:t}function tc(s){if(L.unlock(),s==="back")Pn=Pn.slice(0,-1),L.play("keypad",{vol:.6});else{if(s==="ok")return af();Pn.length<8&&(Pn+=s,L.play("keypad",{vol:.7}))}cf(),Pn.length===8&&setTimeout(af,250)}function af(){if(!Pn)return;if(zu.includes(Pn))return w_();Qo++;let s=dt("wbox");s.classList.remove("shake"),s.offsetWidth,s.classList.add("shake"),L.play("box_rattle",{important:!0}),L.play("ui_error",{vol:.6}),dt("lockMsg").textContent=Kl[Math.min(Qo-1,Kl.length-1)],Qo>=5&&(dt("gob").classList.add("on"),L.play("goblin",{important:!0}),Qo>=6&&L.play("applause",{vol:.4})),Pn="",setTimeout(cf,300)}async function w_(){if(dt("lockMsg").textContent="Yesss!",dt("gob").classList.remove("on"),L.unlock(),dt("wbox").classList.add("open"),L.play("box_open",{important:!0}),L.play("popper",{important:!0,delay:.25}),L.play("fanfare",{important:!0,delay:.4}),E_(),h.state.unlockedGift=!0,Ot(),h.noGL){setTimeout(()=>{dt("lockMsg").textContent="Your gift needs 3D graphics. Open this link in Chrome or Safari (with hardware acceleration on) to play it."},1200);return}mi("shawty"),setTimeout(S_,1900)}function E_(){let s=["#ff5d8f","#ffd93b","#5fd3b0","#7fd0ff","#b38bff"];for(let t=0;t<90;t++){let e=document.createElement("i");e.style.cssText=`position:fixed;left:50%;top:38%;width:8px;height:12px;background:${s[t%5]};z-index:60;pointer-events:none;border-radius:2px;transition:transform 1.6s cubic-bezier(.1,.7,.3,1),opacity 1.6s`,document.body.appendChild(e),requestAnimationFrame(()=>{let i=Math.random()*Math.PI*2,n=120+Math.random()*260;e.style.transform=`translate(${Math.cos(i)*n}px,${Math.sin(i)*n+160}px) rotate(${Math.random()*720}deg)`,e.style.opacity="0"}),setTimeout(()=>e.remove(),1800)}}L.loadAll(s=>{dt("loadBar").style.width=Math.round(s*100)+"%"}).then(()=>{dt("loadBar").parentElement.style.opacity="0"});async function S_(){dt("lock").style.transition="opacity .8s",dt("lock").style.opacity="0",setTimeout(()=>dt("lock").classList.add("hide"),800),await Rr(h.state.started?h.state.current:0,{instant:!0,noEnter:!0}),he(!0),h.rig.obj.visible=!0,h.titleOrbit=.001,L.playMusic("music_soft"),dt("title").classList.remove("hide"),h.state.started&&(dt("startBtn").textContent="Continue",dt("continueBtn").style.display="none")}dt("startBtn").addEventListener("click",async()=>{L.unlock(),L.play("ui_click"),dt("title").classList.add("hide"),h.titleOrbit=0,Ji();let s=h.state.started;h.state.started=!0,Ot(),ks(!0),he(!1),await Rr(s?h.state.current:0)});if(location.hash==="#soundtest"){dt("lock").classList.add("hide");let s=document.createElement("div");s.style.cssText="position:fixed;inset:0;z-index:80;overflow:auto;background:#fffaf3;padding:20px;touch-action:auto;user-select:auto",s.innerHTML='<h2 style="margin:0 0 6px">Sound test room</h2><p>Tap any sound to hear it. Every tap plays a different recorded version.</p><div id="stl" style="display:flex;flex-wrap:wrap;gap:8px"></div>',document.body.appendChild(s),document.body.style.touchAction="auto",fetch(window.FLAT?"sfx.json":"sfx/manifest.json").then(t=>t.json()).then(t=>{let e=window.FLAT?t.manifest:t,i=document.getElementById("stl");for(let r of Object.keys(e)){if(r==="piano")continue;let a=document.createElement("button");a.className="btn small",a.textContent=r+(e[r].length>1?` (${e[r].length})`:""),a.onclick=async()=>{if(L.unlock(),r.startsWith("amb_")){await L.setAmbience([r]);return}L.play(r,{important:!0,minGap:0})},i.appendChild(a)}for(let r of["music_a","music_b","music_soft","music_sunset"]){let a=document.createElement("button");a.className="btn small pink",a.textContent=r,a.onclick=()=>{L.unlock(),L.playMusic(r,.5)},i.appendChild(a)}let n=document.createElement("button");n.className="btn small yellow",n.textContent="stop loops",n.onclick=()=>{L.setAmbience([]),L.playMusic(null)},i.appendChild(n)})}window.__dbg={travelTo:Rr,G:h,input:At,closeModal:Sn,modalState:ds};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
