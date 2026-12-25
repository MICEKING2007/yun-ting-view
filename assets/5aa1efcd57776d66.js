/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var zu=0,ul=1,Ou=2;var hl=1,Bu=2,oi=3,Ei=0,_n=1,Rt=2,Li=0,_s=1,fl=2,dl=3,pl=4,rs=5,Ki=100,ku=101,Vu=102,Hu=103,Gu=104,os=200,Un=201,Wu=202,qu=203,ji=204,Qi=205,Xu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,ju=212,Qu=213,eh=214,ha=0,fa=1,da=2,bs=3,pa=4,ma=5,ga=6,va=7,ml=0,th=1,nh=2,Di=0,ih=1,sh=2,rh=3,oh=4,ah=5,ch=6,lh=7;var gl=300,Is=301,Ls=302,xa=303,ya=304,Kr=306,sr=1e3,Ji=1001,Ho=1002,Tn=1003,uh=1004;var jr=1005;var Kt=1006,_a=1007;var ai=1008;var bn=1009,vl=1010,xl=1011,fr=1012,ba=1013,ci=1014,Wn=1015,li=1016,Ma=1017,Sa=1018,dr=1020,yl=35902,_l=35899,bl=1021,Ml=1022,on=1023,rr=1026,pr=1027,Qr=1028,wa=1029,Sl=1030,Ta=1031;var Aa=1033,eo=33776,to=33777,no=33778,io=33779,Ea=35840,Ca=35841,Ra=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Na=37808,Ua=37809,Fa=37810,za=37811,Oa=37812,Ba=37813,ka=37814,Va=37815,Ha=37816,Ga=37817,Wa=37818,qa=37819,Xa=37820,Ya=37821,Za=36492,Ja=36494,$a=36495,Ka=36283,ja=36284,Qa=36285,ec=36286;var Fr=2300,Go=2301,Vo=2302,il=2400,sl=2401,rl=2402;var hh=3200,fh=3201;var dh=0,ph=1,Ni="",In="srgb",Ms="srgb-linear",zr="linear",Pt="srgb";var ys=7680;var ol=519,mh=512,gh=513,vh=514,so=515,xh=516,yh=517,_h=518,bh=519,Wo=35044;var wl="300 es",Kn=2e3,Or=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,qo=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function x0(i,e){return(i%e+e)%e}function Lc(i,e,t){return(1-t)*i+t*e}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||l!==h||c!==d||u!==p){let g=1-a,m=l*h+c*d+u*p+f*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),T=Math.atan2(w,m*y);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let x=a*y;if(l=l*g+h*x,c=c*g+d*x,u=u*g+p*x,f=f*g+v*x,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new j,gu=new jn,lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*g+a*_+l*T,r[6]=o*m+a*x+l*A,r[1]=c*v+u*y+f*w,r[4]=c*g+u*_+f*T,r[7]=c*m+u*x+f*A,r[2]=h*v+d*y+p*w,r[5]=h*g+d*_+p*T,r[8]=h*m+d*x+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new lt;function Tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){let i=Br("canvas");return i.style.display="block",i}var vu={};function or(i){i in vu||(vu[i]=!0,console.warn(i))}function Sh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y0(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var St=y0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=Br("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b0=0,Fc=new j,pn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Kt,o=ai,a=on,l=bn,c=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=$i(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=gl;pn.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,w=(m+1)/2,T=(u+h)/4,A=(f+v)/4,P=(p+g)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=A/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=P/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),bo.subVectors(this.max,Lr),Xs.subVectors(e.a,Lr),Ys.subVectors(e.b,Lr),Zs.subVectors(e.c,Lr),Hi.subVectors(Ys,Xs),Gi.subVectors(Zs,Ys),ms.subVectors(Xs,Zs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ms.z,ms.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ms.z,0,-ms.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ms.y,ms.x,0];return!zc(t,Xs,Ys,Zs,bo)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Xs,Ys,Zs,bo))?!1:(Mo.crossVectors(Hi,Gi),t=[Mo.x,Mo.y,Mo.z],zc(t,Xs,Ys,Zs,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new j,new j,new j,new j,new j,new j,new j,new j],Zn=new j,_o=new ri,Xs=new j,Ys=new j,Zs=new j,Hi=new j,Gi=new j,ms=new j,Lr=new j,bo=new j,Mo=new j,gs=new j;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var M0=new ri,Dr=new j,Oc=new j,Ss=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):M0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Oc)),this.expandByPoint(Dr.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new j,Bc=new j,So=new j,Wi=new j,kc=new j,wo=new j,Vc=new j,cr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(So),a=Wi.dot(this.direction),l=-Wi.dot(So),c=Wi.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(So,h),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){kc.subVectors(t,e),wo.subVectors(n,e),Vc.crossVectors(kc,wo);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let l=a*this.direction.dot(wo.crossVectors(Wi,wo));if(l<0)return null;let c=a*this.direction.dot(kc.cross(Wi));if(c<0||l+c>o)return null;let u=-a*Wi.dot(Vc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,g)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),qi.crossVectors(n,Rn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),qi.crossVectors(n,Rn)),qi.normalize(),To.crossVectors(Rn,qi),s[0]=qi.x,s[4]=To.x,s[8]=Rn.x,s[1]=qi.y,s[5]=To.y,s[9]=Rn.y,s[2]=qi.z,s[6]=To.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],w=n[15],T=s[0],A=s[4],P=s[8],b=s[12],S=s[1],L=s[5],N=s[9],E=s[13],D=s[2],F=s[6],B=s[10],z=s[14],O=s[3],X=s[7],V=s[11],W=s[15];return r[0]=o*T+a*S+l*D+c*O,r[4]=o*A+a*L+l*F+c*X,r[8]=o*P+a*N+l*B+c*V,r[12]=o*b+a*E+l*z+c*W,r[1]=u*T+f*S+h*D+d*O,r[5]=u*A+f*L+h*F+d*X,r[9]=u*P+f*N+h*B+d*V,r[13]=u*b+f*E+h*z+d*W,r[2]=p*T+v*S+g*D+m*O,r[6]=p*A+v*L+g*F+m*X,r[10]=p*P+v*N+g*B+m*V,r[14]=p*b+v*E+g*z+m*W,r[3]=y*T+_*S+x*D+w*O,r[7]=y*A+_*L+x*F+w*X,r[11]=y*P+_*N+x*B+w*V,r[15]=y*b+_*E+x*z+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*d-n*l*d)+v*(+t*l*d-t*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+g*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+m*(-s*a*u-t*l*f+t*a*h+s*o*f-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=f*g*c-v*h*c+v*l*d-a*g*d-f*l*m+a*h*m,_=p*h*c-u*g*c-p*l*d+o*g*d+u*l*m-o*h*m,x=u*v*c-p*f*c+p*a*d-o*v*d-u*a*m+o*f*m,w=p*f*l-u*v*l-p*a*h+o*v*h+u*a*g-o*f*g,T=t*y+n*_+s*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=y*A,e[1]=(v*h*r-f*g*r-v*s*d+n*g*d+f*s*m-n*h*m)*A,e[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*A,e[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*d-n*l*d)*A,e[4]=_*A,e[5]=(u*g*r-p*h*r+p*s*d-t*g*d-u*s*m+t*h*m)*A,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*m-t*l*m)*A,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*d+t*l*d)*A,e[8]=x*A,e[9]=(p*f*r-u*v*r-p*n*d+t*v*d+u*n*m-t*f*m)*A,e[10]=(o*v*r-p*a*r+p*n*c-t*v*c-o*n*m+t*a*m)*A,e[11]=(u*a*r-o*f*r-u*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(u*v*s-p*f*s+p*n*h-t*v*h-u*n*g+t*f*g)*A,e[14]=(p*a*s-o*v*s-p*n*l+t*v*l+o*n*g-t*a*g)*A,e[15]=(o*f*s-u*a*s+u*n*l-t*f*l-o*n*h+t*a*h)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,v=o*u,g=o*f,m=a*f,y=l*c,_=l*u,x=l*f,w=n.x,T=n.y,A=n.z;return s[0]=(1-(v+m))*w,s[1]=(d+x)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(h+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+_)*A,s[9]=(g-y)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let c=1/r,u=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Or)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Kn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Or)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new j,Jn=new Ct,S0=new j(0,0,0),w0=new j(1,1,1),qi=new j,To=new j,Rn=new j,_u=new Ct,bu=new jn,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Mu=new j,$s=new jn,Mi=new Ct,Ao=new j,Nr=new j,A0=new j,E0=new jn,Su=new j(1,0,0),wu=new j(0,1,0),Tu=new j(0,0,1),Au={type:"added"},C0={type:"removed"},Ks={type:"childadded",child:null},Hc={type:"childremoved",child:null},Dn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Gn,n=new jn,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new lt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Nr,Ao,this.up):Mi.lookAt(Ao,Nr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Mi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,A0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new j(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new j,Si=new j,Gc=new j,wi=new j,js=new j,Qs=new j,Eu=new j,Wc=new j,qc=new j,Xc=new j,Yc=new mt,Zc=new mt,Jc=new mt,Zi=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Si.subVectors(n,t),Gc.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Si),l=$n.dot(Gc),c=Si.dot(Si),u=Si.dot(Gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Si.subVectors(e,t),$n.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Wc.subVectors(e,n);let l=js.dot(Wc),c=Qs.dot(Wc);if(l<=0&&c<=0)return t.copy(n);qc.subVectors(e,s);let u=js.dot(qc),f=Qs.dot(qc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(js,o);Xc.subVectors(e,r);let d=js.dot(Xc),p=Qs.dot(Xc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qs,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Eu.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Eu,a);let m=1/(g+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=x0(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return St.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=In){St.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Eo);let n=Lc(Xi.h,Eo.h,t),s=Lc(Xi.s,Eo.s,t),r=Lc(Xi.l,Eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Tt;Tt.NAMES=wh;var R0=0,es=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=_s,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ji,this.blendDst=Qi,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ji&&(n.blendSrc=this.blendSrc),this.blendDst!==Qi&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vr=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=P0();function P0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function I0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function L0(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}var Hr=class{static toHalfFloat(e){return I0(e)}static fromHalfFloat(e){return L0(e)}},$t=new j,Co=new pt,D0=0,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}};var ws=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ts=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=0,Hn=new Ct,Kc=new Dn,er=new j,Pn=new ri,Ur=new ri,rn=new j,jt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Ts:ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Pn.min,Ur.min),Pn.expandByPoint(rn),rn.addVectors(Pn.max,Ur.max),Pn.expandByPoint(rn)):(Pn.expandByPoint(Ur.min),Pn.expandByPoint(Ur.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),rn.add(er)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new j,l[P]=new j;let c=new j,u=new j,f=new j,h=new pt,d=new pt,p=new pt,v=new j,g=new j;function m(P,b,S){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),u.sub(c),f.sub(c),d.sub(h),p.sub(h);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(L),a[P].add(v),a[b].add(v),a[S].add(v),l[P].add(g),l[b].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){let S=y[P],L=S.start,N=S.count;for(let E=L,D=L+N;E<D;E+=3)m(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new j,x=new j,w=new j,T=new j;function A(P){w.fromBufferAttribute(s,P),T.copy(w);let b=a[P];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(T,b);let L=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,b=y.length;P<b;++P){let S=y[P],L=S.start,N=S.count;for(let E=L,D=L+N;E<D;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,u=new j,f=new j;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new en(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Ct,vs=new cr,Ro=new Ss,Ru=new j,Po=new j,Io=new j,Lo=new j,jc=new j,Do=new j,Pu=new j,No=new j,qt=class extends Dn{constructor(e=new jt,t=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(jc.fromBufferAttribute(f,e),o?Do.addScaledVector(jc,u):Do.addScaledVector(jc.sub(t),u))}t.add(Do)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ro.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ro,Ru)===null||vs.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){let T=a.getX(x),A=a.getX(x+1),P=a.getX(x+2);s=Uo(this,m,e,n,c,u,f,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Uo(this,o,e,n,c,u,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){let T=x,A=x+1,P=x+2;s=Uo(this,m,e,n,c,u,f,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,_=g+1,x=g+2;s=Uo(this,o,e,n,c,u,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function U0(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(No);return c<t.near||c>t.far?null:{distance:c,point:No.clone(),object:i}}function Uo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Po),i.getVertexPosition(l,Io),i.getVertexPosition(c,Lo);let u=U0(i,e,t,n,Po,Io,Lo,Pu);if(u){let f=new j;Zi.getBarycoord(Pu,Po,Io,Lo,f),s&&(u.uv=Zi.getInterpolatedAttribute(s,a,l,c,f,new pt)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,a,l,c,f,new pt)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,l,c,f,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new j,materialIndex:0};Zi.getNormal(Po,Io,Lo,h.normal),u.face=h,u.barycoord=f}return u}var ur=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(f,2));function p(v,g,m,y,_,x,w,T,A,P,b){let S=x/A,L=w/P,N=x/2,E=w/2,D=T/2,F=A+1,B=P+1,z=0,O=0,X=new j;for(let V=0;V<B;V++){let W=V*L-E;for(let $=0;$<F;$++){let re=$*S-N;X[v]=re*y,X[g]=W*_,X[m]=D,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[m]=T>0?1:-1,u.push(X.x,X.y,X.z),f.push($/A),f.push(1-V/P),z+=1}}for(let V=0;V<P;V++)for(let W=0;W<A;W++){let $=h+W+F*V,re=h+W+F*(V+1),Se=h+(W+1)+F*(V+1),Ae=h+(W+1)+F*V;l.push($,re,Ae),l.push(re,Se,Ae),O+=6}a.addGroup(d,O,b),d+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function F0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Al(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Th={clone:Ds,merge:mn},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new j,Iu=new pt,Lu=new pt,dn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Lu),t.subVectors(Lu,Iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,nr=1,Jo=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new dn(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new dn(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new dn(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new dn(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new dn(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends pn{constructor(e=[],t=Is,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Li});r.uniforms.tEquirect.value=t;let o=new qt(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=Kt),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},si=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ts=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new j,Xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ri=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tn,u=Tn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Qc=new j,k0=new j,V0=new lt,ni=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Ss,H0=new pt(.5,.5),Fo=new j,Yr=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,m-p,w-y).normalize(),s[1].setComponents(c+o,d+u,m+p,w+y).normalize(),s[2].setComponents(c+a,d+f,m+v,w+_).normalize(),s[3].setComponents(c-a,d-f,m-v,w-_).normalize(),n)s[4].setComponents(l,h,g,x).normalize(),s[5].setComponents(c-l,d-h,m-g,w-x).normalize();else if(s[4].setComponents(c-l,d-h,m-g,w-x).normalize(),t===Kn)s[5].setComponents(c+l,d+h,m+g,w+x).normalize();else if(t===Or)s[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=H0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Du=new Ct,al=new cr,zo=new Ss,Oo=new j,Pi=class extends Dn{constructor(e=new jt,t=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Du.copy(s).invert(),al.copy(e.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,v=d;p<v;p++){let g=c.getX(p);Oo.fromBufferAttribute(f,g),Nu(Oo,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,v=d;p<v;p++)Oo.fromBufferAttribute(f,p),Nu(Oo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,e,t,n,s,r,o){let a=al.distanceSqToPoint(i);if(a<t){let l=new j;al.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var As=class extends pn{constructor(e,t,n=ci,s,r,o,a=Tn,l=Tn,c,u=rr,f=1){if(u!==rr&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pt:new j);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,s=[],r=[],o=[],a=new j,l=new Ct;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new j)}r[0]=new j,o[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function El(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Bo=new j,el=new El,tl=new El,nl=new El,Es=class extends jo{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),el.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,g),tl.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,g),nl.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),tl.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),nl.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(el.calc(l),tl.calc(l),nl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ii=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*h-o;for(let _=0;_<c;_++){let x=_*f-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,x=y+c*(m+1),w=y+1+c*(m+1),T=y+1+c*m;d.push(_,x,T),d.push(x,w,T)}this.setIndex(d),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sl:r=e,a=2*t-n;break;case rl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sl:o=e,l=2*n-t;break;case rl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+y*o[c+w]+_*o[l+w]+x*o[f+w];return r}},na=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},ia=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&G0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Go;var is=class extends Nn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Fr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="number";var oa=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Nn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ah=new ca,la=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ps=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ua=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cl="\\[\\]\\.:\\/",W0=new RegExp("["+Cl+"]","g"),Rl="[^"+Cl+"]",q0="[^"+Cl.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Rl),Y0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),$0=new RegExp("^"+X0+Y0+Z0+J0+"$"),K0=["material","materials","bones","map"],cl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(e){let t=$0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);K0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=cl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u2=new Float32Array(1);var Uu=new Ct,$r=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(e,t=!0,n=[]){return ll(e,this,n,t),n.sort(Fu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ll(e[s],this,n,t);return n.sort(Fu),n}};function Fu(i,e){return i.distance-e.distance}function ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ll(r[o],e,t,!0)}}function Pl(i,e,t,n){let s=j0(n);switch(t){case bl:return i*e;case Qr:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case Ml:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Za:case Ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j0(i){switch(i){case bn:case vl:return{byteLength:1,components:1};case fr:case xl:case li:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case ci:case ba:case Wn:return{byteLength:4,components:1};case yl:case _l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function $h(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ep(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Qp=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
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
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:tp,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:op,aomap_fragment:ap,aomap_pars_fragment:cp,batching_pars_vertex:lp,batching_vertex:up,begin_vertex:hp,beginnormal_vertex:fp,bsdfs:dp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:_p,color_pars_fragment:bp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Ep,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:zp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:kp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:qp,lights_pars_begin:Xp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:$p,lights_phong_pars_fragment:Kp,lights_physical_fragment:jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:hm,metalnessmap_pars_fragment:fm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:vm,normal_fragment_begin:xm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Em,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:zm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:qm,tonemapping_fragment:Xm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:Jm,uv_pars_fragment:$m,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:Qm,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:v1,meshmatcap_vert:x1,meshmatcap_frag:y1,meshnormal_vert:_1,meshnormal_frag:b1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:w1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:E1,points_vert:C1,points_frag:R1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:D1},Oe={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ui={basic:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:mn([Oe.points,Oe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:mn([Oe.common,Oe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:mn([Oe.sprite,Oe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:mn([Oe.lights,Oe.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ui.physical={uniforms:mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var tc={r:0,b:0,g:0},Ns=new Gn,N1=new Ct;function U1(i,e,t,n,s,r,o){let a=new Tt(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,w=p(_);w===null?m(a,l):w&&w.isColor&&(m(w,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){let w=p(x);w&&(w.isCubeTexture||w.mapping===Kr)?(u===void 0&&(u=new qt(new ur(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ns.copy(x.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(Ns)),u.material.toneMapped=St.getTransfer(w.colorSpace)!==Pt,(f!==w||h!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new qt(new Ii(2,2),new xt({name:"BackgroundMaterial",uniforms:Ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=St.getTransfer(w.colorSpace)!==Pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||h!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(tc,Al(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:y}}function F1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(S,L,N,E,D){let F=!1,B=f(E,N,L);r!==B&&(r=B,c(r.object)),F=d(S,E,N,D),F&&p(S,E,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,L,N,E),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,L,N){let E=N.wireframe===!0,D=n[S.id];D===void 0&&(D={},n[S.id]=D);let F=D[L.id];F===void 0&&(F={},D[L.id]=F);let B=F[E];return B===void 0&&(B=h(l()),F[E]=B),B}function h(S){let L=[],N=[],E=[];for(let D=0;D<t;D++)L[D]=0,N[D]=0,E[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:E,object:S,attributes:{},index:null}}function d(S,L,N,E){let D=r.attributes,F=L.attributes,B=0,z=N.getAttributes();for(let O in z)if(z[O].location>=0){let V=D[O],W=F[O];if(W===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function p(S,L,N,E){let D={},F=L.attributes,B=0,z=N.getAttributes();for(let O in z)if(z[O].location>=0){let V=F[O];V===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),D[O]=W,B++}r.attributes=D,r.attributesNum=B,r.index=E}function v(){let S=r.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function g(S){m(S,0)}function m(S,L){let N=r.newAttributes,E=r.enabledAttributes,D=r.attributeDivisors;N[S]=1,E[S]===0&&(i.enableVertexAttribArray(S),E[S]=1),D[S]!==L&&(i.vertexAttribDivisor(S,L),D[S]=L)}function y(){let S=r.newAttributes,L=r.enabledAttributes;for(let N=0,E=L.length;N<E;N++)L[N]!==S[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function _(S,L,N,E,D,F,B){B===!0?i.vertexAttribIPointer(S,L,N,D,F):i.vertexAttribPointer(S,L,N,E,D,F)}function x(S,L,N,E){v();let D=E.attributes,F=N.getAttributes(),B=L.defaultAttributeValues;for(let z in F){let O=F[z];if(O.location>=0){let X=D[z];if(X===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),X!==void 0){let V=X.normalized,W=X.itemSize,$=e.get(X);if($===void 0)continue;let re=$.buffer,Se=$.type,Ae=$.bytesPerElement,J=Se===i.INT||Se===i.UNSIGNED_INT||X.gpuType===ba;if(X.isInterleavedBufferAttribute){let ee=X.data,se=ee.stride,xe=X.offset;if(ee.isInstancedInterleavedBuffer){for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue,ee.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<O.locationSize;ue++)g(O.location+ue);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ue=0;ue<O.locationSize;ue++)_(O.location+ue,W/O.locationSize,Se,V,se*Ae,(xe+W/O.locationSize*ue)*Ae,J)}else{if(X.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee,X.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ee=0;ee<O.locationSize;ee++)g(O.location+ee);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ee=0;ee<O.locationSize;ee++)_(O.location+ee,W/O.locationSize,Se,V,W*Ae,W/O.locationSize*ee*Ae,J)}}else if(B!==void 0){let V=B[z];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}y()}function w(){P();for(let S in n){let L=n[S];for(let N in L){let E=L[N];for(let D in E)u(E[D].object),delete E[D];delete L[N]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let N in L){let E=L[N];for(let D in E)u(E[D].object),delete E[D];delete L[N]}delete n[S.id]}function A(S){for(let L in n){let N=n[L];if(N[S.id]===void 0)continue;let E=N[S.id];for(let D in E)u(E[D].object),delete E[D];delete N[S.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function z1(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];t.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v]*h[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function B1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,x=m.clippingState||null;l.value=x,x=u(p,h,_,d);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function k1(i){let e=new WeakMap;function t(o,a){return a===xa?o.mapping=Is:a===ya&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===ya)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $o(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var gr=4,Eh=[.125,.215,.35,.446,.526,.582],zs=20,Il=new Rs,Ch=new Tt,Ll=null,Dl=0,Nl=0,Ul=!1,Fs=(1+Math.sqrt(5))/2,mr=1/Fs,Rh=[new j(-Fs,mr,0),new j(Fs,mr,0),new j(-mr,0,Fs),new j(mr,0,Fs),new j(0,Fs,-mr),new j(0,Fs,mr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],V1=new j,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=V1}=r;Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Dl,Nl),this._renderer.xr.enabled=Ul,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:li,format:on,colorSpace:Ms,depthBuffer:!1},s=Ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(r)),this._blurMaterial=G1(r,e,t)}return s}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,n,s,r){let l=new dn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Ch),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new Vr({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new qt(new ur,v),m=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,m=!0):(v.color.copy(Ch),m=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let w=this._cubeSize;nc(s,x*w,_>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;nc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Il)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rh[(s-r-1)%Rh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new qt(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):zs;g>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zs}`);let m=[],y=0;for(let A=0;A<zs;++A){let P=A/v,b=Math.exp(-P*P/2);m.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=p,h.mipInt.value=_-n;let x=this._sizeLods[s],w=3*x*(s>_-gr?s-_+gr:0),T=4*(this._cubeSize-x);nc(t,w,T,3*x,2*x),l.setRenderTarget(t),l.render(f,Il)}};function H1(i){let e=[],t=[],n=[],s=i,r=i-gr+1+Eh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-gr?l=Eh[o-i+gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,P=T>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(b,v*p*T),_.set(h,g*p*T);let S=[T,T,T,T,T,T];x.set(S,m*p*T)}let w=new jt;w.setAttribute("position",new en(y,v)),w.setAttribute("uv",new en(_,g)),w.setAttribute("faceIndex",new en(x,m)),e.push(w),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ph(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function G1(i,e,t){let n=new Float32Array(zs),s=new j(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Ih(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Lh(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function W1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xa||l===ya,u=l===Is||l===Ls;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new sc(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new sc(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X1(i,e,t,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){let w=y[_+0],T=y[_+1],A=y[_+2];h.push(w,T,T,A,A,w)}}else if(p!==void 0){let y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let w=_+0,T=_+1,A=_+2;h.push(w,T,T,A,A,w)}}else return;let g=new(Tl(h)?Ts:ws)(h,1);g.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Y1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(h,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Z1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*f),A=new kr(T,x,w,f);A.type=Wn,A.needsUpdate=!0;let P=_*4;for(let S=0;S<f;S++){let L=g[S],N=m[S],E=y[S],D=x*w*4*S;for(let F=0;F<L.count;F++){let B=F*P;d===!0&&(s.fromBufferAttribute(L,F),T[D+B+0]=s.x,T[D+B+1]=s.y,T[D+B+2]=s.z,T[D+B+3]=0),p===!0&&(s.fromBufferAttribute(N,F),T[D+B+4]=s.x,T[D+B+5]=s.y,T[D+B+6]=s.z,T[D+B+7]=0),v===!0&&(s.fromBufferAttribute(E,F),T[D+B+8]=s.x,T[D+B+9]=s.y,T[D+B+10]=s.z,T[D+B+11]=E.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new pt(x,w)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Kh=new pn,Dh=new As(1,1),jh=new kr,Qh=new Zo,ef=new Wr,Nh=[],Uh=[],Fh=new Float32Array(16),zh=new Float32Array(9),Oh=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),sn(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),sn(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),sn(t,n)}}function sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=so,r=Dh):r=Kh,t.setTexture2D(e||r,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qh,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ef,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jh,s)}function gg(i){switch(i){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return sg;case 35667:case 35671:return rg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(i,e){i.uniform1fv(this.addr,e)}function xg(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function yg(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function _g(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function bg(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mg(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wg(i,e){i.uniform1iv(this.addr,e)}function Tg(i,e){i.uniform2iv(this.addr,e)}function Ag(i,e){i.uniform3iv(this.addr,e)}function Eg(i,e){i.uniform4iv(this.addr,e)}function Cg(i,e){i.uniform1uiv(this.addr,e)}function Rg(i,e){i.uniform2uiv(this.addr,e)}function Pg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kh,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qh,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ef,r[o])}function Ug(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jh,r[o])}function Fg(i){switch(i){case 5126:return vg;case 35664:return xg;case 35665:return yg;case 35666:return _g;case 35674:return bg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Eg;case 5125:return Cg;case 36294:return Rg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}var zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fg(t.type)}},Bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Bh(i,e){i.seq.push(e),i.map[e.id]=e}function zg(i,e,t){let n=i.name,s=n.length;for(Fl.lastIndex=0;;){let r=Fl.exec(n),o=Fl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bh(t,c===void 0?new zl(a,i,e):new Ol(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Bl(a),Bh(t,f)),t=f}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Og=37297,Bg=0;function kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vh=new lt;function Vg(i){St._getMatrix(Vh,St.workingColorSpace,i);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(e),a)}else return r}function Hg(i,e){let t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gg(i,e){let t;switch(e){case ih:t="Linear";break;case sh:t="Reinhard";break;case rh:t="Cineon";break;case oh:t="ACESFilmic";break;case ch:t="AgX";break;case lh:t="Neutral";break;case ah:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new j;function Wg(){St.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Xg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(Zg,$g)}var Jg=new Map;function $g(i,e){let t=ft[e];if(t===void 0){let n=Jg.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kl(t)}var Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(Kg,jg)}function jg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function ev(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function nv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:e="ENVMAP_BLENDING_MULTIPLY";break;case th:e="ENVMAP_BLENDING_MIX";break;case nh:e="ENVMAP_BLENDING_ADD";break}return e}function iv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qg(t),c=ev(t),u=tv(t),f=nv(t),h=iv(t),d=qg(t),p=Xg(r),v=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(g=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ft.tonemapping_pars_fragment:"",t.toneMapping!==Di?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Hg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=kl(o),o=Gh(o,t),o=Wh(o,t),a=kl(a),a=Gh(a,t),a=Wh(a,t),o=qh(o),a=qh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,x=y+m+a,w=kh(s,s.VERTEX_SHADER,_),T=kh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",E=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(T)||"",F=N.trim(),B=E.trim(),z=D.trim(),O=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,T);else{let V=Hh(s,w,"vertex"),W=Hh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+V+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||z==="")&&(X=!1);X&&(L.diagnostics={runnable:O,programLog:F,vertexShader:{log:B,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(T),P=new vr(s,v),b=Yg(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Og)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var rv=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hl(e),t.set(e,n)),n}},Hl=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function ov(i,e,t,n,s,r,o){let a=new lr,l=new Vl,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,L,N,E){let D=N.fog,F=E.geometry,B=b.isMeshStandardMaterial?N.environment:null,z=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),O=z&&z.mapping===Kr?z.image.height:null,X=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=V!==void 0?V.length:0,$=0;F.morphAttributes.position!==void 0&&($=1),F.morphAttributes.normal!==void 0&&($=2),F.morphAttributes.color!==void 0&&($=3);let re,Se,Ae,J;if(X){let Et=ui[X];re=Et.vertexShader,Se=Et.fragmentShader}else re=b.vertexShader,Se=b.fragmentShader,l.update(b),Ae=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let ee=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),xe=E.isInstancedMesh===!0,ue=E.isBatchedMesh===!0,Fe=!!b.map,Xe=!!b.matcap,k=!!z,Qe=!!b.aoMap,Le=!!b.lightMap,Pe=!!b.bumpMap,be=!!b.normalMap,ze=!!b.displacementMap,pe=!!b.emissiveMap,ke=!!b.metalnessMap,et=!!b.roughnessMap,Ke=b.anisotropy>0,U=b.clearcoat>0,M=b.dispersion>0,R=b.iridescence>0,G=b.sheen>0,K=b.transmission>0,q=Ke&&!!b.anisotropyMap,Re=U&&!!b.clearcoatMap,ae=U&&!!b.clearcoatNormalMap,Me=U&&!!b.clearcoatRoughnessMap,Ee=R&&!!b.iridescenceMap,de=R&&!!b.iridescenceThicknessMap,De=G&&!!b.sheenColorMap,Ce=G&&!!b.sheenRoughnessMap,ve=!!b.specularMap,fe=!!b.specularColorMap,Ve=!!b.specularIntensityMap,H=K&&!!b.transmissionMap,me=K&&!!b.thicknessMap,ye=!!b.gradientMap,Ne=!!b.alphaMap,_e=b.alphaTest>0,he=!!b.alphaHash,We=!!b.extensions,ht=Di;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ut={shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:Se,defines:b.defines,customVertexShaderID:Ae,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ue,batchingColor:ue&&E._colorsTexture!==null,instancing:xe,instancingColor:xe&&E.instanceColor!==null,instancingMorph:xe&&E.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ms,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:Xe,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:O,aoMap:Qe,lightMap:Le,bumpMap:Pe,normalMap:be,displacementMap:h&&ze,emissiveMap:pe,normalMapObjectSpace:be&&b.normalMapType===ph,normalMapTangentSpace:be&&b.normalMapType===dh,metalnessMap:ke,roughnessMap:et,anisotropy:Ke,anisotropyMap:q,clearcoat:U,clearcoatMap:Re,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:M,iridescence:R,iridescenceMap:Ee,iridescenceThicknessMap:de,sheen:G,sheenColorMap:De,sheenRoughnessMap:Ce,specularMap:ve,specularColorMap:fe,specularIntensityMap:Ve,transmission:K,transmissionMap:H,thicknessMap:me,gradientMap:ye,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:Ne,alphaTest:_e,alphaHash:he,combine:b.combine,mapUv:Fe&&v(b.map.channel),aoMapUv:Qe&&v(b.aoMap.channel),lightMapUv:Le&&v(b.lightMap.channel),bumpMapUv:Pe&&v(b.bumpMap.channel),normalMapUv:be&&v(b.normalMap.channel),displacementMapUv:ze&&v(b.displacementMap.channel),emissiveMapUv:pe&&v(b.emissiveMap.channel),metalnessMapUv:ke&&v(b.metalnessMap.channel),roughnessMapUv:et&&v(b.roughnessMap.channel),anisotropyMapUv:q&&v(b.anisotropyMap.channel),clearcoatMapUv:Re&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(b.sheenRoughnessMap.channel),specularMapUv:ve&&v(b.specularMap.channel),specularColorMapUv:fe&&v(b.specularColorMap.channel),specularIntensityMapUv:Ve&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:me&&v(b.thicknessMap.channel),alphaMapUv:Ne&&v(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(Fe||Ne),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:E.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&St.getTransfer(b.map.colorSpace)===Pt,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&St.getTransfer(b.emissiveMap.colorSpace)===Pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function m(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let S=p[b.type],L;if(S){let N=ui[S];L=Th.clone(N.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let N=0,E=u.length;N<E;N++){let D=u[N];if(D.cacheKey===S){L=D,++L.usedTimes;break}}return L===void 0&&(L=new sv(i,S,b,r),u.push(L)),L}function T(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:P}}function av(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,h,d,p,v,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),e++,m}function a(f,h,d,p,v,g){let m=o(f,h,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(f,h,d,p,v,g){let m=o(f,h,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||cv),n.length>1&&n.sort(h||Yh),s.length>1&&s.sort(h||Yh)}function u(){for(let f=e,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Tt};break;case"SpotLight":t={position:new j,direction:new j,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fv=0;function dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pv(i){let e=new uv,t=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new Ct,o=new Ct;function a(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,w=0,T=0,A=0;c.sort(dv);for(let b=0,S=c.length;b<S;b++){let L=c[b],N=L.color,E=L.intensity,D=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*E,f+=N.g*E,h+=N.b*E;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],E);A++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,O=t.get(L);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=B,d++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(N).multiplyScalar(E),B.distance=D,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[v]=B;let z=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,z.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=z.matrix,L.castShadow){let O=t.get(L);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=F,x++}v++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(N).multiplyScalar(E),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let z=L.shadow,O=t.get(L);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=B,p++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(E),B.groundColor.copy(L.groundColor).multiplyScalar(E),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==d||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=p,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=A,n.version=fv++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Jh(i){let e=new pv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Jh(i),e.set(s,[a])):r>=o.length?(a=new Jh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function xv(i,e,t){let n=new Yr,s=new pt,r=new pt,o=new mt,a=new Qo({depthPacking:fh}),l=new ea,c={},u=t.maxTextureSize,f={[Ei]:_n,[_n]:Ei,[Rt]:Rt},h=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:gv,fragmentShader:vv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let m=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Li),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=m!==oi&&this.type===oi,D=m===oi&&this.type!==oi;for(let F=0,B=T.length;F<B;F++){let z=T[F],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||E===!0||D===!0){let W=this.type!==oi?{minFilter:Tn,magFilter:Tn}:{};O.map!==null&&O.map.dispose(),O.map=new Ln(s.x,s.y,W),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let V=O.getViewportCount();for(let W=0;W<V;W++){let $=O.getViewport(W);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o),O.updateMatrices(z,W),n=O.getFrustum(),x(A,P,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===oi&&y(O,P),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,S,L)};function y(T,A){let P=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,v,null)}function _(T,A,P,b){let S=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=S.uuid,E=A.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let F=D[E];F===void 0&&(F=S.clone(),D[E]=F,A.addEventListener("dispose",w)),S=F}if(S.visible=A.visible,S.wireframe=A.wireframe,b===oi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=P}return S}function x(T,A,P,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let E=e.update(T),D=T.material;if(Array.isArray(D)){let F=E.groups;for(let B=0,z=F.length;B<z;B++){let O=F[B],X=D[O.materialIndex];if(X&&X.visible){let V=_(T,X,b,S);T.onBeforeShadow(i,T,A,P,E,V,O),i.renderBufferDirect(P,null,E,V,T,O),T.onAfterShadow(i,T,A,P,E,V,O)}}}else if(D.visible){let F=_(T,D,b,S);T.onBeforeShadow(i,T,A,P,E,F,null),i.renderBufferDirect(P,null,E,F,T,null),T.onAfterShadow(i,T,A,P,E,F,null)}}let N=T.children;for(let E=0,D=N.length;E<D;E++)x(N[E],A,P,b,S)}function w(T){T.target.removeEventListener("dispose",w);for(let P in c){let b=c[P],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var yv={[ha]:fa,[da]:ga,[pa]:va,[bs]:ma,[fa]:ha,[ga]:da,[va]:pa,[ma]:bs};function _v(i,e){function t(){let H=!1,me=new mt,ye=null,Ne=new mt(0,0,0,0);return{setMask:function(_e){ye!==_e&&!H&&(i.colorMask(_e,_e,_e,_e),ye=_e)},setLocked:function(_e){H=_e},setClear:function(_e,he,We,ht,Ut){Ut===!0&&(_e*=ht,he*=ht,We*=ht),me.set(_e,he,We,ht),Ne.equals(me)===!1&&(i.clearColor(_e,he,We,ht),Ne.copy(me))},reset:function(){H=!1,ye=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,ye=null,Ne=null,_e=null;return{setReversed:function(he){if(me!==he){let We=e.get("EXT_clip_control");he?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),me=he;let ht=_e;_e=null,this.setClear(ht)}},getReversed:function(){return me},setTest:function(he){he?ee(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(he){ye!==he&&!H&&(i.depthMask(he),ye=he)},setFunc:function(he){if(me&&(he=yv[he]),Ne!==he){switch(he){case ha:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=he}},setLocked:function(he){H=he},setClear:function(he){_e!==he&&(me&&(he=1-he),i.clearDepth(he),_e=he)},reset:function(){H=!1,ye=null,Ne=null,_e=null,me=!1}}}function s(){let H=!1,me=null,ye=null,Ne=null,_e=null,he=null,We=null,ht=null,Ut=null;return{setTest:function(Et){H||(Et?ee(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Et){me!==Et&&!H&&(i.stencilMask(Et),me=Et)},setFunc:function(Et,yi,ti){(ye!==Et||Ne!==yi||_e!==ti)&&(i.stencilFunc(Et,yi,ti),ye=Et,Ne=yi,_e=ti)},setOp:function(Et,yi,ti){(he!==Et||We!==yi||ht!==ti)&&(i.stencilOp(Et,yi,ti),he=Et,We=yi,ht=ti)},setLocked:function(Et){H=Et},setClear:function(Et){Ut!==Et&&(i.clearStencil(Et),Ut=Et)},reset:function(){H=!1,me=null,ye=null,Ne=null,_e=null,he=null,We=null,ht=null,Ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,w=null,T=null,A=new Tt(0,0,0),P=0,b=!1,S=null,L=null,N=null,E=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=z>=2);let X=null,V={},W=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),re=new mt().fromArray(W),Se=new mt().fromArray($);function Ae(H,me,ye,Ne){let _e=new Uint8Array(4),he=i.createTexture();i.bindTexture(H,he),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ye;We++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(me+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return he}let J={};J[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(bs),Pe(!1),be(ul),ee(i.CULL_FACE),Qe(Li);function ee(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function se(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function xe(H,me){return f[H]!==me?(i.bindFramebuffer(H,me),f[H]=me,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=me),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ue(H,me){let ye=d,Ne=!1;if(H){ye=h.get(me),ye===void 0&&(ye=[],h.set(me,ye));let _e=H.textures;if(ye.length!==_e.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let he=0,We=_e.length;he<We;he++)ye[he]=i.COLOR_ATTACHMENT0+he;ye.length=_e.length,Ne=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ye)}function Fe(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let Xe={[Ki]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};Xe[Hu]=i.MIN,Xe[Gu]=i.MAX;let k={[os]:i.ZERO,[Un]:i.ONE,[Wu]:i.SRC_COLOR,[ji]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Qi]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(H,me,ye,Ne,_e,he,We,ht,Ut,Et){if(H===Li){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(ee(i.BLEND),v=!0),H!==rs){if(H!==g||Et!==b){if((m!==Ki||x!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,x=Ki),Et)switch(H){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,w=null,T=null,A.set(0,0,0),P=0,g=H,b=Et}return}_e=_e||me,he=he||ye,We=We||Ne,(me!==m||_e!==x)&&(i.blendEquationSeparate(Xe[me],Xe[_e]),m=me,x=_e),(ye!==y||Ne!==_||he!==w||We!==T)&&(i.blendFuncSeparate(k[ye],k[Ne],k[he],k[We]),y=ye,_=Ne,w=he,T=We),(ht.equals(A)===!1||Ut!==P)&&(i.blendColor(ht.r,ht.g,ht.b,Ut),A.copy(ht),P=Ut),g=H,b=!1}function Le(H,me){H.side===Rt?se(i.CULL_FACE):ee(i.CULL_FACE);let ye=H.side===_n;me&&(ye=!ye),Pe(ye),H.blending===_s&&H.transparent===!1?Qe(Li):Qe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ne=H.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),pe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(H){S!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),S=H)}function be(H){H!==zu?(ee(i.CULL_FACE),H!==L&&(H===ul?i.cullFace(i.BACK):H===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),L=H}function ze(H){H!==N&&(B&&i.lineWidth(H),N=H)}function pe(H,me,ye){H?(ee(i.POLYGON_OFFSET_FILL),(E!==me||D!==ye)&&(i.polygonOffset(me,ye),E=me,D=ye)):se(i.POLYGON_OFFSET_FILL)}function ke(H){H?ee(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function et(H){H===void 0&&(H=i.TEXTURE0+F-1),X!==H&&(i.activeTexture(H),X=H)}function Ke(H,me,ye){ye===void 0&&(X===null?ye=i.TEXTURE0+F-1:ye=X);let Ne=V[ye];Ne===void 0&&(Ne={type:void 0,texture:void 0},V[ye]=Ne),(Ne.type!==H||Ne.texture!==me)&&(X!==ye&&(i.activeTexture(ye),X=ye),i.bindTexture(H,me||J[H]),Ne.type=H,Ne.texture=me)}function U(){let H=V[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(H){re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function Ce(H){Se.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Se.copy(H))}function ve(H,me){let ye=c.get(me);ye===void 0&&(ye=new WeakMap,c.set(me,ye));let Ne=ye.get(H);Ne===void 0&&(Ne=i.getUniformBlockIndex(me,H.name),ye.set(H,Ne))}function fe(H,me){let Ne=c.get(me).get(H);l.get(me)!==Ne&&(i.uniformBlockBinding(me,Ne,H.__bindingPointIndex),l.set(me,Ne))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},X=null,V={},f={},h=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,w=null,T=null,A=new Tt(0,0,0),P=0,b=!1,S=null,L=null,N=null,E=null,D=null,re.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:se,bindFramebuffer:xe,drawBuffers:ue,useProgram:Fe,setBlending:Qe,setMaterial:Le,setFlipSided:Pe,setCullFace:be,setLineWidth:ze,setPolygonOffset:pe,setScissorTest:ke,activeTexture:et,bindTexture:Ke,unbindTexture:U,compressedTexImage2D:M,compressedTexImage3D:R,texImage2D:Ee,texImage3D:de,updateUBOMapping:ve,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Me,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:Re,scissor:De,viewport:Ce,reset:Ve}}function bv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,M){return d?new OffscreenCanvas(U,M):Br("canvas")}function v(U,M,R){let G=1,K=Ke(U);if((K.width>R||K.height>R)&&(G=R/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let q=Math.floor(G*K.width),Re=Math.floor(G*K.height);f===void 0&&(f=p(q,Re));let ae=M?p(q,Re):f;return ae.width=q,ae.height=Re,ae.getContext("2d").drawImage(U,0,0,q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+Re+")."),ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,M,R,G,K=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let q=M;if(M===i.RED&&(R===i.FLOAT&&(q=i.R32F),R===i.HALF_FLOAT&&(q=i.R16F),R===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.R8UI),R===i.UNSIGNED_SHORT&&(q=i.R16UI),R===i.UNSIGNED_INT&&(q=i.R32UI),R===i.BYTE&&(q=i.R8I),R===i.SHORT&&(q=i.R16I),R===i.INT&&(q=i.R32I)),M===i.RG&&(R===i.FLOAT&&(q=i.RG32F),R===i.HALF_FLOAT&&(q=i.RG16F),R===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RG8UI),R===i.UNSIGNED_SHORT&&(q=i.RG16UI),R===i.UNSIGNED_INT&&(q=i.RG32UI),R===i.BYTE&&(q=i.RG8I),R===i.SHORT&&(q=i.RG16I),R===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGB8UI),R===i.UNSIGNED_SHORT&&(q=i.RGB16UI),R===i.UNSIGNED_INT&&(q=i.RGB32UI),R===i.BYTE&&(q=i.RGB8I),R===i.SHORT&&(q=i.RGB16I),R===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),R===i.UNSIGNED_INT&&(q=i.RGBA32UI),R===i.BYTE&&(q=i.RGBA8I),R===i.SHORT&&(q=i.RGBA16I),R===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Re=K?zr:St.getTransfer(G);R===i.FLOAT&&(q=i.RGBA32F),R===i.HALF_FLOAT&&(q=i.RGBA16F),R===i.UNSIGNED_BYTE&&(q=Re===Pt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(U,M){let R;return U?M===null||M===ci||M===dr?R=i.DEPTH24_STENCIL8:M===Wn?R=i.DEPTH32F_STENCIL8:M===fr&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ci||M===dr?R=i.DEPTH_COMPONENT24:M===Wn?R=i.DEPTH_COMPONENT32F:M===fr&&(R=i.DEPTH_COMPONENT16),R}function w(U,M){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Tn&&U.minFilter!==Kt?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function T(U){let M=U.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&u.delete(M)}function A(U){let M=U.target;M.removeEventListener("dispose",A),S(M)}function P(U){let M=n.get(U);if(M.__webglInit===void 0)return;let R=U.source,G=h.get(R);if(G){let K=G[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(U),Object.keys(G).length===0&&h.delete(R)}n.remove(U)}function b(U){let M=n.get(U);i.deleteTexture(M.__webglTexture);let R=U.source,G=h.get(R);delete G[M.__cacheKey],o.memory.textures--}function S(U){let M=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let K=0;K<M.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[G][K]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let R=U.textures;for(let G=0,K=R.length;G<K;G++){let q=n.get(R[G]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(R[G])}n.remove(U)}let L=0;function N(){L=0}function E(){let U=L;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function D(U){let M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function F(U,M){let R=n.get(U);if(U.isVideoTexture&&ke(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&R.__version!==U.version){let G=U.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(R,U,M);return}}else U.isExternalTexture&&(R.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+M)}function B(U,M){let R=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&R.__version!==U.version){J(R,U,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+M)}function z(U,M){let R=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&R.__version!==U.version){J(R,U,M);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+M)}function O(U,M){let R=n.get(U);if(U.version>0&&R.__version!==U.version){ee(R,U,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+M)}let X={[sr]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},V={[Tn]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},W={[mh]:i.NEVER,[bh]:i.ALWAYS,[gh]:i.LESS,[so]:i.LEQUAL,[vh]:i.EQUAL,[_h]:i.GEQUAL,[xh]:i.GREATER,[yh]:i.NOTEQUAL};function $(U,M){if(M.type===Wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Kt||M.magFilter===_a||M.magFilter===jr||M.magFilter===ai||M.minFilter===Kt||M.minFilter===_a||M.minFilter===jr||M.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,X[M.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,X[M.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,X[M.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,V[M.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,V[M.minFilter]),M.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,W[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tn||M.minFilter!==jr&&M.minFilter!==ai||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function re(U,M){let R=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",T));let G=M.source,K=h.get(G);K===void 0&&(K={},h.set(G,K));let q=D(M);if(q!==U.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),K[q].usedTimes++;let Re=K[U.__cacheKey];Re!==void 0&&(K[U.__cacheKey].usedTimes--,Re.usedTimes===0&&b(M)),U.__cacheKey=q,U.__webglTexture=K[q].texture}return R}function Se(U,M,R){return Math.floor(Math.floor(U/R)/M)}function Ae(U,M,R,G){let q=U.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,R,G,M.data);else{q.sort((de,De)=>de.start-De.start);let Re=0;for(let de=1;de<q.length;de++){let De=q[Re],Ce=q[de],ve=De.start+De.count,fe=Se(Ce.start,M.width,4),Ve=Se(De.start,M.width,4);Ce.start<=ve+1&&fe===Ve&&Se(Ce.start+Ce.count-1,M.width,4)===fe?De.count=Math.max(De.count,Ce.start+Ce.count-De.start):(++Re,q[Re]=Ce)}q.length=Re+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let de=0,De=q.length;de<De;de++){let Ce=q[de],ve=Math.floor(Ce.start/4),fe=Math.ceil(Ce.count/4),Ve=ve%M.width,H=Math.floor(ve/M.width),me=fe,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Ve,H,me,ye,R,G,M.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function J(U,M,R){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);let K=re(U,M),q=M.source;t.bindTexture(G,U.__webglTexture,i.TEXTURE0+R);let Re=n.get(q);if(q.version!==Re.__version||K===!0){t.activeTexture(i.TEXTURE0+R);let ae=St.getPrimaries(St.workingColorSpace),Me=M.colorSpace===Ni?null:St.getPrimaries(M.colorSpace),Ee=M.colorSpace===Ni||ae===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let de=v(M.image,!1,s.maxTextureSize);de=et(M,de);let De=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),ve=_(M.internalFormat,De,Ce,M.colorSpace,M.isVideoTexture);$(G,M);let fe,Ve=M.mipmaps,H=M.isVideoTexture!==!0,me=Re.__version===void 0||K===!0,ye=q.dataReady,Ne=w(M,de);if(M.isDepthTexture)ve=x(M.format===pr,M.type),me&&(H?t.texStorage2D(i.TEXTURE_2D,1,ve,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ve,de.width,de.height,0,De,Ce,null));else if(M.isDataTexture)if(Ve.length>0){H&&me&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,Ve[0].width,Ve[0].height);for(let _e=0,he=Ve.length;_e<he;_e++)fe=Ve[_e],H?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,De,Ce,fe.data):t.texImage2D(i.TEXTURE_2D,_e,ve,fe.width,fe.height,0,De,Ce,fe.data);M.generateMipmaps=!1}else H?(me&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,de.width,de.height),ye&&Ae(M,de,De,Ce)):t.texImage2D(i.TEXTURE_2D,0,ve,de.width,de.height,0,De,Ce,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ve,Ve[0].width,Ve[0].height,de.depth);for(let _e=0,he=Ve.length;_e<he;_e++)if(fe=Ve[_e],M.format!==on)if(De!==null)if(H){if(ye)if(M.layerUpdates.size>0){let We=Pl(fe.width,fe.height,M.format,M.type);for(let ht of M.layerUpdates){let Ut=fe.data.subarray(ht*We/fe.data.BYTES_PER_ELEMENT,(ht+1)*We/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,ht,fe.width,fe.height,1,De,Ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,fe.width,fe.height,de.depth,De,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ve,fe.width,fe.height,de.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,fe.width,fe.height,de.depth,De,Ce,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ve,fe.width,fe.height,de.depth,0,De,Ce,fe.data)}else{H&&me&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,Ve[0].width,Ve[0].height);for(let _e=0,he=Ve.length;_e<he;_e++)fe=Ve[_e],M.format!==on?De!==null?H?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,fe.width,fe.height,De,Ce,fe.data):t.texImage2D(i.TEXTURE_2D,_e,ve,fe.width,fe.height,0,De,Ce,fe.data)}else if(M.isDataArrayTexture)if(H){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ve,de.width,de.height,de.depth),ye)if(M.layerUpdates.size>0){let _e=Pl(de.width,de.height,M.format,M.type);for(let he of M.layerUpdates){let We=de.data.subarray(he*_e/de.data.BYTES_PER_ELEMENT,(he+1)*_e/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,De,Ce,We)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,De,Ce,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,de.width,de.height,de.depth,0,De,Ce,de.data);else if(M.isData3DTexture)H?(me&&t.texStorage3D(i.TEXTURE_3D,Ne,ve,de.width,de.height,de.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,De,Ce,de.data)):t.texImage3D(i.TEXTURE_3D,0,ve,de.width,de.height,de.depth,0,De,Ce,de.data);else if(M.isFramebufferTexture){if(me)if(H)t.texStorage2D(i.TEXTURE_2D,Ne,ve,de.width,de.height);else{let _e=de.width,he=de.height;for(let We=0;We<Ne;We++)t.texImage2D(i.TEXTURE_2D,We,ve,_e,he,0,De,Ce,null),_e>>=1,he>>=1}}else if(Ve.length>0){if(H&&me){let _e=Ke(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ve,_e.width,_e.height)}for(let _e=0,he=Ve.length;_e<he;_e++)fe=Ve[_e],H?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,De,Ce,fe):t.texImage2D(i.TEXTURE_2D,_e,ve,De,Ce,fe);M.generateMipmaps=!1}else if(H){if(me){let _e=Ke(de);t.texStorage2D(i.TEXTURE_2D,Ne,ve,_e.width,_e.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Ce,de)}else t.texImage2D(i.TEXTURE_2D,0,ve,De,Ce,de);g(M)&&m(G),Re.__version=q.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function ee(U,M,R){if(M.image.length!==6)return;let G=re(U,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+R);let q=n.get(K);if(K.version!==q.__version||G===!0){t.activeTexture(i.TEXTURE0+R);let Re=St.getPrimaries(St.workingColorSpace),ae=M.colorSpace===Ni?null:St.getPrimaries(M.colorSpace),Me=M.colorSpace===Ni||Re===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ee=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,De=[];for(let he=0;he<6;he++)!Ee&&!de?De[he]=v(M.image[he],!0,s.maxCubemapSize):De[he]=de?M.image[he].image:M.image[he],De[he]=et(M,De[he]);let Ce=De[0],ve=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Ve=_(M.internalFormat,ve,fe,M.colorSpace),H=M.isVideoTexture!==!0,me=q.__version===void 0||G===!0,ye=K.dataReady,Ne=w(M,Ce);$(i.TEXTURE_CUBE_MAP,M);let _e;if(Ee){H&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ve,Ce.width,Ce.height);for(let he=0;he<6;he++){_e=De[he].mipmaps;for(let We=0;We<_e.length;We++){let ht=_e[We];M.format!==on?ve!==null?H?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,ht.width,ht.height,ve,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,Ve,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,0,0,ht.width,ht.height,ve,fe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We,Ve,ht.width,ht.height,0,ve,fe,ht.data)}}}else{if(_e=M.mipmaps,H&&me){_e.length>0&&Ne++;let he=Ke(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ve,he.width,he.height)}for(let he=0;he<6;he++)if(de){H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,De[he].width,De[he].height,ve,fe,De[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,De[he].width,De[he].height,0,ve,fe,De[he].data);for(let We=0;We<_e.length;We++){let Ut=_e[We].image[he].image;H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,Ut.width,Ut.height,ve,fe,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,Ve,Ut.width,Ut.height,0,ve,fe,Ut.data)}}else{H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ve,fe,De[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ve,ve,fe,De[he]);for(let We=0;We<_e.length;We++){let ht=_e[We];H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,0,0,ve,fe,ht.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,We+1,Ve,ve,fe,ht.image[he])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),q.__version=K.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function se(U,M,R,G,K,q){let Re=r.convert(R.format,R.colorSpace),ae=r.convert(R.type),Me=_(R.internalFormat,Re,ae,R.colorSpace),Ee=n.get(M),de=n.get(R);if(de.__renderTarget=M,!Ee.__hasExternalTextures){let De=Math.max(1,M.width>>q),Ce=Math.max(1,M.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,Me,De,Ce,M.depth,0,Re,ae,null):t.texImage2D(K,q,Me,De,Ce,0,Re,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,de.__webglTexture,0,ze(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,de.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(U,M,R){if(i.bindRenderbuffer(i.RENDERBUFFER,U),M.depthBuffer){let G=M.depthTexture,K=G&&G.isDepthTexture?G.type:null,q=x(M.stencilBuffer,K),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ze(M);pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,q,M.width,M.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,U)}else{let G=M.textures;for(let K=0;K<G.length;K++){let q=G[K],Re=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),Me=_(q.internalFormat,Re,ae,q.colorSpace),Ee=ze(M);R&&pe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Me,M.width,M.height):pe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Me,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(U,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let K=G.__webglTexture,q=ze(M);if(M.depthTexture.format===rr)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===pr)pe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Fe(U){let M=n.get(U),R=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){let G=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=G}if(U.depthTexture&&!M.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let G=U.texture.mipmaps;G&&G.length>0?ue(M.__webglFramebuffer[0],U):ue(M.__webglFramebuffer,U)}else if(R){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=i.createRenderbuffer(),xe(M.__webglDepthbuffer[G],U,!1);else{let K=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else{let G=U.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),xe(M.__webglDepthbuffer,U,!1);else{let K=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(U,M,R){let G=n.get(U);M!==void 0&&se(G.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Fe(U)}function k(U){let M=U.texture,R=n.get(U),G=n.get(M);U.addEventListener("dispose",A);let K=U.textures,q=U.isWebGLCubeRenderTarget===!0,Re=K.length>1;if(Re||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,o.memory.textures++),q){R.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0){R.__webglFramebuffer[ae]=[];for(let Me=0;Me<M.mipmaps.length;Me++)R.__webglFramebuffer[ae][Me]=i.createFramebuffer()}else R.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){R.__webglFramebuffer=[];for(let ae=0;ae<M.mipmaps.length;ae++)R.__webglFramebuffer[ae]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ae=0,Me=K.length;ae<Me;ae++){let Ee=n.get(K[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&pe(U)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){let Me=K[ae];R.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[ae]);let Ee=r.convert(Me.format,Me.colorSpace),de=r.convert(Me.type),De=_(Me.internalFormat,Ee,de,Me.colorSpace,U.isXRRenderTarget===!0),Ce=ze(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,De,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,R.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(R.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),$(i.TEXTURE_CUBE_MAP,M);for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)se(R.__webglFramebuffer[ae][Me],U,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else se(R.__webglFramebuffer[ae],U,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ae=0,Me=K.length;ae<Me;ae++){let Ee=K[ae],de=n.get(Ee),De=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(De=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,de.__webglTexture),$(De,Ee),se(R.__webglFramebuffer,U,Ee,i.COLOR_ATTACHMENT0+ae,De,0),g(Ee)&&m(De)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,G.__webglTexture),$(ae,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)se(R.__webglFramebuffer[Me],U,M,i.COLOR_ATTACHMENT0,ae,Me);else se(R.__webglFramebuffer,U,M,i.COLOR_ATTACHMENT0,ae,0);g(M)&&m(ae),t.unbindTexture()}U.depthBuffer&&Fe(U)}function Qe(U){let M=U.textures;for(let R=0,G=M.length;R<G;R++){let K=M[R];if(g(K)){let q=y(U),Re=n.get(K).__webglTexture;t.bindTexture(q,Re),m(q),t.unbindTexture()}}}let Le=[],Pe=[];function be(U){if(U.samples>0){if(pe(U)===!1){let M=U.textures,R=U.width,G=U.height,K=i.COLOR_BUFFER_BIT,q=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(U),ae=M.length>1;if(ae)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Me=U.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let de=n.get(M[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,R,G,0,0,R,G,K,i.NEAREST),l===!0&&(Le.length=0,Pe.length=0,Le.push(i.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Le.push(q),Pe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let de=n.get(M[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let M=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ze(U){return Math.min(s.maxSamples,U.samples)}function pe(U){let M=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ke(U){let M=o.render.frame;u.get(U)!==M&&(u.set(U,M),U.update())}function et(U,M){let R=U.colorSpace,G=U.format,K=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||R!==Ms&&R!==Ni&&(St.getTransfer(R)===Pt?(G!==on||K!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),M}function Ke(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Xe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe}function Mv(i,e){function t(n,s=Ni){let r,o=St.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===xl)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===bl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===on)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===Qr)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===Sl)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ca||n===Ra||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Ua||n===Fa||n===za||n===Oa||n===Ba||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===qa||n===Xa||n===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ja||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:Sv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Gl,m={},y=t.getContextAttributes(),_=null,x=null,w=[],T=[],A=new pt,P=null,b=new dn;b.viewport=new mt;let S=new dn;S.viewport=new mt;let L=[b,S],N=new ua,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=w[J];return ee===void 0&&(ee=new hr,w[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=w[J];return ee===void 0&&(ee=new hr,w[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=w[J];return ee===void 0&&(ee=new hr,w[J]=ee),ee.getHandSpace()};function F(J){let ee=T.indexOf(J.inputSource);if(ee===-1)return;let se=w[ee];se!==void 0&&(se.update(J.inputSource,J.frame,c||o),se.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let J=0;J<w.length;J++){let ee=T[J];ee!==null&&(T[J]=null,w[J].disconnect(ee))}E=null,D=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(_),d=null,h=null,f=null,s=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,xe=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?pr:rr,xe=y.stencil?dr:ci);let Fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Ln(h.textureWidth,h.textureHeight,{format:on,type:bn,depthTexture:new As(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:on,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(J){for(let ee=0;ee<J.removed.length;ee++){let se=J.removed[ee],xe=T.indexOf(se);xe>=0&&(T[xe]=null,w[xe].disconnect(se))}for(let ee=0;ee<J.added.length;ee++){let se=J.added[ee],xe=T.indexOf(se);if(xe===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=T.length){T.push(se),xe=Fe;break}else if(T[Fe]===null){T[Fe]=se,xe=Fe;break}if(xe===-1)break}let ue=w[xe];ue&&ue.connect(se)}}let O=new j,X=new j;function V(J,ee,se){O.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(se.matrixWorld);let xe=O.distanceTo(X),ue=ee.projectionMatrix.elements,Fe=se.projectionMatrix.elements,Xe=ue[14]/(ue[10]-1),k=ue[14]/(ue[10]+1),Qe=(ue[9]+1)/ue[5],Le=(ue[9]-1)/ue[5],Pe=(ue[8]-1)/ue[0],be=(Fe[8]+1)/Fe[0],ze=Xe*Pe,pe=Xe*be,ke=xe/(-Pe+be),et=ke*-Pe;if(ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(et),J.translateZ(ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ue[10]===-1)J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ke=Xe+ke,U=k+ke,M=ze-et,R=pe+(xe-et),G=Qe*k/U*Ke,K=Le*k/U*Ke;J.projectionMatrix.makePerspective(M,R,G,K,Ke,U),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function W(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ee=J.near,se=J.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(se=g.depthFar)),N.near=S.near=b.near=ee,N.far=S.far=b.far=se,(E!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),E=N.near,D=N.far),N.layers.mask=J.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let xe=J.parent,ue=N.cameras;W(N,xe);for(let Fe=0;Fe<ue.length;Fe++)W(ue[Fe],xe);ue.length===2?V(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),$(J,N,xe)};function $(J,ee,se){se===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let re=null;function Se(J,ee){if(u=ee.getViewerPose(c||o),p=ee,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let xe=!1;se.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let k=0;k<se.length;k++){let Qe=se[k],Le=null;if(d!==null)Le=d.getViewport(Qe);else{let be=f.getViewSubImage(h,Qe);Le=be.viewport,k===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let Pe=L[k];Pe===void 0&&(Pe=new dn,Pe.layers.enable(k),Pe.viewport=new mt,L[k]=Pe),Pe.matrix.fromArray(Qe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Qe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),k===0&&(N.matrix.copy(Pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(Pe)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let k=f.getDepthInformation(se[0]);k&&k.isValid&&k.texture&&g.init(k,s.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let k=0;k<se.length;k++){let Qe=se[k].camera;if(Qe){let Le=m[Qe];Le||(Le=new Zr,m[Qe]=Le);let Pe=f.getCameraImage(Qe);Le.sourceTexture=Pe}}}}for(let se=0;se<w.length;se++){let xe=T[se],ue=w[se];xe!==null&&ue!==void 0&&ue.update(xe,ee,c||o)}re&&re(J,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let Ae=new $h;Ae.setAnimationLoop(Se),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}},Us=new Gn,Tv=new Ct;function Av(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Al(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Us.copy(x),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(Us)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(p(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function u(y){let _=f();y.__bindingPointIndex=_;let x=i.createBuffer(),w=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=P.length;b<S;b++){let L=P[b];if(d(L,T,b,w)===!0){let N=L.__offset,E=Array.isArray(L.value)?L.value:[L.value],D=0;for(let F=0;F<E.length;F++){let B=E[F],z=v(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+D,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,w){let T=y.value,A=_+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let P=w[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function p(y){let _=y.uniforms,x=0,w=16;for(let A=0,P=_.length;A<P;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,L=b.length;S<L;S++){let N=b[S],E=Array.isArray(N.value)?N.value:[N.value];for(let D=0,F=E.length;D<F;D++){let B=E[D],z=v(B),O=x%w,X=O%z.boundary,V=O+X;x+=X,V!==0&&w-V<z.storage&&(x+=w-V),N.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=z.storage}}}let T=x%w;return T>0&&(x+=w-T),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var rc=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=In;let T=0,A=0,P=null,b=-1,S=null,L=new mt,N=new mt,E=null,D=new Tt(0),F=0,B=t.width,z=t.height,O=1,X=null,V=null,W=new mt(0,0,B,z),$=new mt(0,0,B,z),re=!1,Se=new Yr,Ae=!1,J=!1,ee=new Ct,se=new j,xe=new mt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Xe(){return P===null?O:1}let k=n;function Qe(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let Y="webgl2";if(k=Qe(Y,I),k===null)throw Qe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Le,Pe,be,ze,pe,ke,et,Ke,U,M,R,G,K,q,Re,ae,Me,Ee,de,De,Ce,ve,fe,Ve;function H(){Le=new q1(k),Le.init(),ve=new Mv(k,Le),Pe=new O1(k,Le,e,ve),be=new _v(k,Le),Pe.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),ze=new Z1(k),pe=new av,ke=new bv(k,Le,be,pe,Pe,ve,ze),et=new k1(x),Ke=new W1(x),U=new ep(k),fe=new F1(k,U),M=new X1(k,U,ze,fe),R=new $1(k,M,U,ze),de=new J1(k,Pe,ke),ae=new B1(pe),G=new ov(x,et,Ke,Le,Pe,fe,ae),K=new Av(x,pe),q=new lv,Re=new mv(Le),Ee=new U1(x,et,Ke,be,R,d,l),Me=new xv(x,R,Pe),Ve=new Ev(k,ze,Pe,be),De=new z1(k,Le,ze),Ce=new Y1(k,Le,ze),ze.programs=G.programs,x.capabilities=Pe,x.extensions=Le,x.properties=pe,x.renderLists=q,x.shadowMap=Me,x.state=be,x.info=ze}H();let me=new Wl(x,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(B,z,!1))},this.getSize=function(I){return I.set(B,z)},this.setSize=function(I,Y,ne=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,z=Y,t.width=Math.floor(I*O),t.height=Math.floor(Y*O),ne===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(B*O,z*O).floor()},this.setDrawingBufferSize=function(I,Y,ne){B=I,z=Y,O=ne,t.width=Math.floor(I*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(W)},this.setViewport=function(I,Y,ne,ie){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,Y,ne,ie),be.viewport(L.copy(W).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy($)},this.setScissor=function(I,Y,ne,ie){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,Y,ne,ie),be.scissor(N.copy($).multiplyScalar(O).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(I){be.setScissorTest(re=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){V=I},this.getClearColor=function(I){return I.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ne=!0){let ie=0;if(I){let Z=!1;if(P!==null){let we=P.texture.format;Z=we===Aa||we===Ta||we===wa}if(Z){let we=P.texture.type,Be=we===bn||we===ci||we===fr||we===dr||we===Ma||we===Sa,qe=Ee.getClearColor(),Ge=Ee.getClearAlpha(),st=qe.r,ot=qe.g,tt=qe.b;Be?(p[0]=st,p[1]=ot,p[2]=tt,p[3]=Ge,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=st,v[1]=ot,v[2]=tt,v[3]=Ge,k.clearBufferiv(k.COLOR,0,v))}else ie|=k.COLOR_BUFFER_BIT}Y&&(ie|=k.DEPTH_BUFFER_BIT),ne&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ee.dispose(),q.dispose(),Re.dispose(),pe.dispose(),et.dispose(),Ke.dispose(),R.dispose(),fe.dispose(),Ve.dispose(),G.dispose(),me.dispose(),me.removeEventListener("sessionstart",ti),me.removeEventListener("sessionend",uu),ds.stop()};function ye(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=ze.autoReset,Y=Me.enabled,ne=Me.autoUpdate,ie=Me.needsUpdate,Z=Me.type;H(),ze.autoReset=I,Me.enabled=Y,Me.autoUpdate=ne,Me.needsUpdate=ie,Me.type=Z}function _e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function he(I){let Y=I.target;Y.removeEventListener("dispose",he),We(Y)}function We(I){ht(I),pe.remove(I)}function ht(I){let Y=pe.get(I).programs;Y!==void 0&&(Y.forEach(function(ne){G.releaseProgram(ne)}),I.isShaderMaterial&&G.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,ne,ie,Z,we){Y===null&&(Y=ue);let Be=Z.isMesh&&Z.matrixWorld.determinant()<0,qe=f0(I,Y,ne,ie,Z);be.setMaterial(ie,Be);let Ge=ne.index,st=1;if(ie.wireframe===!0){if(Ge=M.getWireframeAttribute(ne),Ge===void 0)return;st=2}let ot=ne.drawRange,tt=ne.attributes.position,yt=ot.start*st,It=(ot.start+ot.count)*st;we!==null&&(yt=Math.max(yt,we.start*st),It=Math.min(It,(we.start+we.count)*st)),Ge!==null?(yt=Math.max(yt,0),It=Math.min(It,Ge.count)):tt!=null&&(yt=Math.max(yt,0),It=Math.min(It,tt.count));let Wt=It-yt;if(Wt<0||Wt===1/0)return;fe.setup(Z,ie,qe,ne,Ge);let Ft,Dt=De;if(Ge!==null&&(Ft=U.get(Ge),Dt=Ce,Dt.setIndex(Ft)),Z.isMesh)ie.wireframe===!0?(be.setLineWidth(ie.wireframeLinewidth*Xe()),Dt.setMode(k.LINES)):Dt.setMode(k.TRIANGLES);else if(Z.isLine){let nt=ie.linewidth;nt===void 0&&(nt=1),be.setLineWidth(nt*Xe()),Z.isLineSegments?Dt.setMode(k.LINES):Z.isLineLoop?Dt.setMode(k.LINE_LOOP):Dt.setMode(k.LINE_STRIP)}else Z.isPoints?Dt.setMode(k.POINTS):Z.isSprite&&Dt.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let nt=Z._multiDrawStarts,Vt=Z._multiDrawCounts,wt=Z._multiDrawCount,En=Ge?U.get(Ge).bytesPerElement:1,Ws=pe.get(ie).currentProgram.getUniforms();for(let Cn=0;Cn<wt;Cn++)Ws.setValue(k,"_gl_DrawID",Cn),Dt.render(nt[Cn]/En,Vt[Cn])}else if(Z.isInstancedMesh)Dt.renderInstances(yt,Wt,Z.count);else if(ne.isInstancedBufferGeometry){let nt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Vt=Math.min(ne.instanceCount,nt);Dt.renderInstances(yt,Wt,Vt)}else Dt.render(yt,Wt)};function Ut(I,Y,ne){I.transparent===!0&&I.side===Rt&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,yo(I,Y,ne),I.side=Ei,I.needsUpdate=!0,yo(I,Y,ne),I.side=Rt):yo(I,Y,ne)}this.compile=function(I,Y,ne=null){ne===null&&(ne=I),m=Re.get(ne),m.init(Y),_.push(m),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==ne&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ie=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){let qe=we[Be];Ut(qe,ne,Z),ie.add(qe)}else Ut(we,ne,Z),ie.add(we)}),m=_.pop(),ie},this.compileAsync=function(I,Y,ne=null){let ie=this.compile(I,Y,ne);return new Promise(Z=>{function we(){if(ie.forEach(function(Be){pe.get(Be).currentProgram.isReady()&&ie.delete(Be)}),ie.size===0){Z(I);return}setTimeout(we,10)}Le.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Et=null;function yi(I){Et&&Et(I)}function ti(){ds.stop()}function uu(){ds.start()}let ds=new $h;ds.setAnimationLoop(yi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(I){Et=I,me.setAnimationLoop(I),I===null?ds.stop():ds.start()},me.addEventListener("sessionstart",ti),me.addEventListener("sessionend",uu),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(Y),Y=me.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Y,P),m=Re.get(I,_.length),m.init(Y),_.push(m),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Se.setFromProjectionMatrix(ee,Kn,Y.reversedDepth),J=this.localClippingEnabled,Ae=ae.init(this.clippingPlanes,J),g=q.get(I,y.length),g.init(),y.push(g),me.enabled===!0&&me.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&Rc(we,Y,-1/0,x.sortObjects)}Rc(I,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,V),Fe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Fe&&Ee.addToRenderList(g,I),this.info.render.frame++,Ae===!0&&ae.beginShadows();let ne=m.state.shadowsArray;Me.render(ne,I,Y),Ae===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,Z=g.transmissive;if(m.setupLights(),Y.isArrayCamera){let we=Y.cameras;if(Z.length>0)for(let Be=0,qe=we.length;Be<qe;Be++){let Ge=we[Be];fu(ie,Z,I,Ge)}Fe&&Ee.render(I);for(let Be=0,qe=we.length;Be<qe;Be++){let Ge=we[Be];hu(g,I,Ge,Ge.viewport)}}else Z.length>0&&fu(ie,Z,I,Y),Fe&&Ee.render(I),hu(g,I,Y);P!==null&&A===0&&(ke.updateMultisampleRenderTarget(P),ke.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(x,I,Y),fe.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],Ae===!0&&ae.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Rc(I,Y,ne,ie){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Se.intersectsSprite(I)){ie&&xe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ee);let Be=R.update(I),qe=I.material;qe.visible&&g.push(I,Be,qe,ne,xe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Se.intersectsObject(I))){let Be=R.update(I),qe=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),xe.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),xe.copy(Be.boundingSphere.center)),xe.applyMatrix4(I.matrixWorld).applyMatrix4(ee)),Array.isArray(qe)){let Ge=Be.groups;for(let st=0,ot=Ge.length;st<ot;st++){let tt=Ge[st],yt=qe[tt.materialIndex];yt&&yt.visible&&g.push(I,Be,yt,ne,xe.z,tt)}}else qe.visible&&g.push(I,Be,qe,ne,xe.z,null)}}let we=I.children;for(let Be=0,qe=we.length;Be<qe;Be++)Rc(we[Be],Y,ne,ie)}function hu(I,Y,ne,ie){let Z=I.opaque,we=I.transmissive,Be=I.transparent;m.setupLightsView(ne),Ae===!0&&ae.setGlobalState(x.clippingPlanes,ne),ie&&be.viewport(L.copy(ie)),Z.length>0&&xo(Z,Y,ne),we.length>0&&xo(we,Y,ne),Be.length>0&&xo(Be,Y,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fu(I,Y,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ie.id]===void 0&&(m.state.transmissionRenderTarget[ie.id]=new Ln(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?li:bn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let we=m.state.transmissionRenderTarget[ie.id],Be=ie.viewport||L;we.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let qe=x.getRenderTarget(),Ge=x.getActiveCubeFace(),st=x.getActiveMipmapLevel();x.setRenderTarget(we),x.getClearColor(D),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&Ee.render(ne);let ot=x.toneMapping;x.toneMapping=Di;let tt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),m.setupLightsView(ie),Ae===!0&&ae.setGlobalState(x.clippingPlanes,ie),xo(I,ne,ie),ke.updateMultisampleRenderTarget(we),ke.updateRenderTargetMipmap(we),Le.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let It=0,Wt=Y.length;It<Wt;It++){let Ft=Y[It],Dt=Ft.object,nt=Ft.geometry,Vt=Ft.material,wt=Ft.group;if(Vt.side===Rt&&Dt.layers.test(ie.layers)){let En=Vt.side;Vt.side=_n,Vt.needsUpdate=!0,du(Dt,ne,ie,nt,Vt,wt),Vt.side=En,Vt.needsUpdate=!0,yt=!0}}yt===!0&&(ke.updateMultisampleRenderTarget(we),ke.updateRenderTargetMipmap(we))}x.setRenderTarget(qe,Ge,st),x.setClearColor(D,F),tt!==void 0&&(ie.viewport=tt),x.toneMapping=ot}function xo(I,Y,ne){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,we=I.length;Z<we;Z++){let Be=I[Z],qe=Be.object,Ge=Be.geometry,st=Be.group,ot=Be.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),qe.layers.test(ne.layers)&&du(qe,Y,ne,Ge,ot,st)}}function du(I,Y,ne,ie,Z,we){I.onBeforeRender(x,Y,ne,ie,Z,we),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(x,Y,ne,ie,I,we),Z.transparent===!0&&Z.side===Rt&&Z.forceSinglePass===!1?(Z.side=_n,Z.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,Z,I,we),Z.side=Ei,Z.needsUpdate=!0,x.renderBufferDirect(ne,Y,ie,Z,I,we),Z.side=Rt):x.renderBufferDirect(ne,Y,ie,Z,I,we),I.onAfterRender(x,Y,ne,ie,Z,we)}function yo(I,Y,ne){Y.isScene!==!0&&(Y=ue);let ie=pe.get(I),Z=m.state.lights,we=m.state.shadowsArray,Be=Z.state.version,qe=G.getParameters(I,Z.state,we,Y,ne),Ge=G.getProgramCacheKey(qe),st=ie.programs;ie.environment=I.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(I.isMeshStandardMaterial?Ke:et).get(I.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,st===void 0&&(I.addEventListener("dispose",he),st=new Map,ie.programs=st);let ot=st.get(Ge);if(ot!==void 0){if(ie.currentProgram===ot&&ie.lightsStateVersion===Be)return mu(I,qe),ot}else qe.uniforms=G.getUniforms(I),I.onBeforeCompile(qe,x),ot=G.acquireProgram(qe,Ge),st.set(Ge,ot),ie.uniforms=qe.uniforms;let tt=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(tt.clippingPlanes=ae.uniform),mu(I,qe),ie.needsLights=p0(I),ie.lightsStateVersion=Be,ie.needsLights&&(tt.ambientLightColor.value=Z.state.ambient,tt.lightProbe.value=Z.state.probe,tt.directionalLights.value=Z.state.directional,tt.directionalLightShadows.value=Z.state.directionalShadow,tt.spotLights.value=Z.state.spot,tt.spotLightShadows.value=Z.state.spotShadow,tt.rectAreaLights.value=Z.state.rectArea,tt.ltc_1.value=Z.state.rectAreaLTC1,tt.ltc_2.value=Z.state.rectAreaLTC2,tt.pointLights.value=Z.state.point,tt.pointLightShadows.value=Z.state.pointShadow,tt.hemisphereLights.value=Z.state.hemi,tt.directionalShadowMap.value=Z.state.directionalShadowMap,tt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,tt.spotShadowMap.value=Z.state.spotShadowMap,tt.spotLightMatrix.value=Z.state.spotLightMatrix,tt.spotLightMap.value=Z.state.spotLightMap,tt.pointShadowMap.value=Z.state.pointShadowMap,tt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ie.currentProgram=ot,ie.uniformsList=null,ot}function pu(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=vr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function mu(I,Y){let ne=pe.get(I);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function f0(I,Y,ne,ie,Z){Y.isScene!==!0&&(Y=ue),ke.resetTextureUnits();let we=Y.fog,Be=ie.isMeshStandardMaterial?Y.environment:null,qe=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ms,Ge=(ie.isMeshStandardMaterial?Ke:et).get(ie.envMap||Be),st=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),tt=!!ne.morphAttributes.position,yt=!!ne.morphAttributes.normal,It=!!ne.morphAttributes.color,Wt=Di;ie.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Wt=x.toneMapping);let Ft=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Dt=Ft!==void 0?Ft.length:0,nt=pe.get(ie),Vt=m.state.lights;if(Ae===!0&&(J===!0||I!==S)){let xn=I===S&&ie.id===b;ae.setState(ie,I,xn)}let wt=!1;ie.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Vt.state.version||nt.outputColorSpace!==qe||Z.isBatchedMesh&&nt.batching===!1||!Z.isBatchedMesh&&nt.batching===!0||Z.isBatchedMesh&&nt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&nt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&nt.instancing===!1||!Z.isInstancedMesh&&nt.instancing===!0||Z.isSkinnedMesh&&nt.skinning===!1||!Z.isSkinnedMesh&&nt.skinning===!0||Z.isInstancedMesh&&nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&nt.instancingMorph===!1&&Z.morphTexture!==null||nt.envMap!==Ge||ie.fog===!0&&nt.fog!==we||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ae.numPlanes||nt.numIntersection!==ae.numIntersection)||nt.vertexAlphas!==st||nt.vertexTangents!==ot||nt.morphTargets!==tt||nt.morphNormals!==yt||nt.morphColors!==It||nt.toneMapping!==Wt||nt.morphTargetsCount!==Dt)&&(wt=!0):(wt=!0,nt.__version=ie.version);let En=nt.currentProgram;wt===!0&&(En=yo(ie,Y,Z));let Ws=!1,Cn=!1,Ir=!1,Ht=En.getUniforms(),kn=nt.uniforms;if(be.useProgram(En.program)&&(Ws=!0,Cn=!0,Ir=!0),ie.id!==b&&(b=ie.id,Cn=!0),Ws||S!==I){be.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ht.setValue(k,"projectionMatrix",I.projectionMatrix),Ht.setValue(k,"viewMatrix",I.matrixWorldInverse);let wn=Ht.map.cameraPosition;wn!==void 0&&wn.setValue(k,se.setFromMatrixPosition(I.matrixWorld)),Pe.logarithmicDepthBuffer&&Ht.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ht.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Cn=!0,Ir=!0)}if(Z.isSkinnedMesh){Ht.setOptional(k,Z,"bindMatrix"),Ht.setOptional(k,Z,"bindMatrixInverse");let xn=Z.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ht.setValue(k,"boneTexture",xn.boneTexture,ke))}Z.isBatchedMesh&&(Ht.setOptional(k,Z,"batchingTexture"),Ht.setValue(k,"batchingTexture",Z._matricesTexture,ke),Ht.setOptional(k,Z,"batchingIdTexture"),Ht.setValue(k,"batchingIdTexture",Z._indirectTexture,ke),Ht.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ht.setValue(k,"batchingColorTexture",Z._colorsTexture,ke));let Vn=ne.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&de.update(Z,ne,En),(Cn||nt.receiveShadow!==Z.receiveShadow)&&(nt.receiveShadow=Z.receiveShadow,Ht.setValue(k,"receiveShadow",Z.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(kn.envMap.value=Ge,kn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(kn.envMapIntensity.value=Y.environmentIntensity),Cn&&(Ht.setValue(k,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&d0(kn,Ir),we&&ie.fog===!0&&K.refreshFogUniforms(kn,we),K.refreshMaterialUniforms(kn,ie,O,z,m.state.transmissionRenderTarget[I.id]),vr.upload(k,pu(nt),kn,ke)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(vr.upload(k,pu(nt),kn,ke),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ht.setValue(k,"center",Z.center),Ht.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Ht.setValue(k,"normalMatrix",Z.normalMatrix),Ht.setValue(k,"modelMatrix",Z.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let xn=ie.uniformsGroups;for(let wn=0,Pc=xn.length;wn<Pc;wn++){let ps=xn[wn];Ve.update(ps,En),Ve.bind(ps,En)}}return En}function d0(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function p0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,Y,ne){let ie=pe.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=Y,pe.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let ne=pe.get(I);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0};let m0=k.createFramebuffer();this.setRenderTarget=function(I,Y=0,ne=0){P=I,T=Y,A=ne;let ie=!0,Z=null,we=!1,Be=!1;if(I){let Ge=pe.get(I);if(Ge.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(k.FRAMEBUFFER,null),ie=!1;else if(Ge.__webglFramebuffer===void 0)ke.setupRenderTarget(I);else if(Ge.__hasExternalTextures)ke.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let tt=I.depthTexture;if(Ge.__boundDepthTexture!==tt){if(tt!==null&&pe.has(tt)&&(I.width!==tt.image.width||I.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(I)}}let st=I.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Be=!0);let ot=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ot[Y])?Z=ot[Y][ne]:Z=ot[Y],we=!0):I.samples>0&&ke.useMultisampledRTT(I)===!1?Z=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(ot)?Z=ot[ne]:Z=ot,L.copy(I.viewport),N.copy(I.scissor),E=I.scissorTest}else L.copy(W).multiplyScalar(O).floor(),N.copy($).multiplyScalar(O).floor(),E=re;if(ne!==0&&(Z=m0),be.bindFramebuffer(k.FRAMEBUFFER,Z)&&ie&&be.drawBuffers(I,Z),be.viewport(L),be.scissor(N),be.setScissorTest(E),we){let Ge=pe.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ge.__webglTexture,ne)}else if(Be){let Ge=Y;for(let st=0;st<I.textures.length;st++){let ot=pe.get(I.textures[st]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+st,ot.__webglTexture,ne,Ge)}}else if(I!==null&&ne!==0){let Ge=pe.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,ne)}b=-1},this.readRenderTargetPixels=function(I,Y,ne,ie,Z,we,Be,qe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge){be.bindFramebuffer(k.FRAMEBUFFER,Ge);try{let st=I.textures[qe],ot=st.format,tt=st.type;if(!Pe.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ie&&ne>=0&&ne<=I.height-Z&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe),k.readPixels(Y,ne,ie,Z,ve.convert(ot),ve.convert(tt),we))}finally{let st=P!==null?pe.get(P).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ne,ie,Z,we,Be,qe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge)if(Y>=0&&Y<=I.width-ie&&ne>=0&&ne<=I.height-Z){be.bindFramebuffer(k.FRAMEBUFFER,Ge);let st=I.textures[qe],ot=st.format,tt=st.type;if(!Pe.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe),k.readPixels(Y,ne,ie,Z,ve.convert(ot),ve.convert(tt),0);let It=P!==null?pe.get(P).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,It);let Wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Sh(k,Wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.deleteBuffer(yt),k.deleteSync(Wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,ne=0){let ie=Math.pow(2,-ne),Z=Math.floor(I.image.width*ie),we=Math.floor(I.image.height*ie),Be=Y!==null?Y.x:0,qe=Y!==null?Y.y:0;ke.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,ne,0,0,Be,qe,Z,we),be.unbindTexture()};let g0=k.createFramebuffer(),v0=k.createFramebuffer();this.copyTextureToTexture=function(I,Y,ne=null,ie=null,Z=0,we=null){we===null&&(Z!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Z,Z=0):we=0);let Be,qe,Ge,st,ot,tt,yt,It,Wt,Ft=I.isCompressedTexture?I.mipmaps[we]:I.image;if(ne!==null)Be=ne.max.x-ne.min.x,qe=ne.max.y-ne.min.y,Ge=ne.isBox3?ne.max.z-ne.min.z:1,st=ne.min.x,ot=ne.min.y,tt=ne.isBox3?ne.min.z:0;else{let Vn=Math.pow(2,-Z);Be=Math.floor(Ft.width*Vn),qe=Math.floor(Ft.height*Vn),I.isDataArrayTexture?Ge=Ft.depth:I.isData3DTexture?Ge=Math.floor(Ft.depth*Vn):Ge=1,st=0,ot=0,tt=0}ie!==null?(yt=ie.x,It=ie.y,Wt=ie.z):(yt=0,It=0,Wt=0);let Dt=ve.convert(Y.format),nt=ve.convert(Y.type),Vt;Y.isData3DTexture?(ke.setTexture3D(Y,0),Vt=k.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ke.setTexture2DArray(Y,0),Vt=k.TEXTURE_2D_ARRAY):(ke.setTexture2D(Y,0),Vt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Y.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Y.unpackAlignment);let wt=k.getParameter(k.UNPACK_ROW_LENGTH),En=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ws=k.getParameter(k.UNPACK_SKIP_PIXELS),Cn=k.getParameter(k.UNPACK_SKIP_ROWS),Ir=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,st),k.pixelStorei(k.UNPACK_SKIP_ROWS,ot),k.pixelStorei(k.UNPACK_SKIP_IMAGES,tt);let Ht=I.isDataArrayTexture||I.isData3DTexture,kn=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Vn=pe.get(I),xn=pe.get(Y),wn=pe.get(Vn.__renderTarget),Pc=pe.get(xn.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,wn.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pc.__webglFramebuffer);for(let ps=0;ps<Ge;ps++)Ht&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,Z,tt+ps),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.get(Y).__webglTexture,we,Wt+ps)),k.blitFramebuffer(st,ot,Be,qe,yt,It,Be,qe,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||pe.has(I)){let Vn=pe.get(I),xn=pe.get(Y);be.bindFramebuffer(k.READ_FRAMEBUFFER,g0),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,v0);for(let wn=0;wn<Ge;wn++)Ht?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vn.__webglTexture,Z,tt+wn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vn.__webglTexture,Z),kn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xn.__webglTexture,we,Wt+wn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xn.__webglTexture,we),Z!==0?k.blitFramebuffer(st,ot,Be,qe,yt,It,Be,qe,k.COLOR_BUFFER_BIT,k.NEAREST):kn?k.copyTexSubImage3D(Vt,we,yt,It,Wt+wn,st,ot,Be,qe):k.copyTexSubImage2D(Vt,we,yt,It,st,ot,Be,qe);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else kn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Vt,we,yt,It,Wt,Be,qe,Ge,Dt,nt,Ft.data):Y.isCompressedArrayTexture?k.compressedTexSubImage3D(Vt,we,yt,It,Wt,Be,qe,Ge,Dt,Ft.data):k.texSubImage3D(Vt,we,yt,It,Wt,Be,qe,Ge,Dt,nt,Ft):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,yt,It,Be,qe,Dt,nt,Ft.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,yt,It,Ft.width,Ft.height,Dt,Ft.data):k.texSubImage2D(k.TEXTURE_2D,we,yt,It,Be,qe,Dt,nt,Ft);k.pixelStorei(k.UNPACK_ROW_LENGTH,wt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,En),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ws),k.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ir),we===0&&Y.generateMipmaps&&k.generateMipmap(Vt),be.unbindTexture()},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&ke.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ke.setTextureCube(I,0):I.isData3DTexture?ke.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ke.setTexture2DArray(I,0):ke.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,be.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var He=Math.PI,bt=2*He,{sin:Q,cos:ge,floor:ac,sqrt:Fn,abs:je,min:Nt,max:_t,pow:Xt,exp:Yt,atan2:Qn,hypot:Mn}=Math,Ue=(i,e=0,t=1)=>i<e?e:i>t?t:i,rt=(i,e,t)=>i+(e-i)*t;function oe(i,e,t){let n=Ue((t-i)/(e-i));return n*n*(3-2*n)}var C=(i=0,e=0,t=0)=>new j(i,e,t),Ie=(i,e=1,t=0)=>C(ge(i)*e,t,Q(i)*e),Mt=C(0,1,0),te=(i,e=0,t=0,n=0)=>C(i.x+e,i.y+t,i.z+n),le=(i,e,t=1)=>i.clone().addScaledVector(e,t),Ze=(i,e,t)=>i.clone().lerp(e,t),ce=(i,e=1)=>C(i>>16&255,i>>8&255,i&255).multiplyScalar(e/255),Te=(i,e)=>i.clone().multiplyScalar(e),Je=(i,e,t)=>Ze(ce(i),ce(e),t);function it(i=235745){let e=(t=0,n=1)=>{let s=i=i+1831565813|0;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),t+(n-t)*((s^s>>>14)>>>0)/4294967296};return e.pick=t=>t[ac(e()*t.length)],e.n=(t=1)=>e(-t,t),e.a=()=>e()*bt,e}var yr=new Float32Array(256*256),Cv=it(26958);for(let i=0;i<yr.length;i++)yr[i]=Cv.n();function Ye(i,e,t=255){let n=ac(i),s=ac(e),r=n&t,o=n+1&t,a=(s&t)<<8,l=(s+1&t)<<8,c=i-n,u=e-s;return c*=c*(3-2*c),u*=u*(3-2*u),rt(rt(yr[a+r],yr[a+o],c),rt(yr[l+r],yr[l+o],c),u)}function zn(i,e,t){let n=ac(t),s=t-n;return s*=s*(3-2*s),rt(Ye(i+n*73,e+n*97),Ye(i+n*73+73,e+n*97+97),s)}function Zt(i,e,t=5){let n=.59,s=0;for(let r=0;r<t;r++){s+=Ye(i,e)*n;let o=i*1.64-e*1.27;e=i*1.27+e*1.64,i=o,n*=.51}return s}function tf(i,e){let t=new Ri(i,e,e,on);return t.magFilter=Kt,t.minFilter=ai,t.generateMipmaps=!0,t.wrapS=t.wrapT=sr,t.needsUpdate=!0,t}function nf(){let e=new Uint8Array(1048576),t=it(37492);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let r=s/512,o=n/512,a=(n*512+s)*4,l=0,c=0,u=.56;for(let f=4;f<=256;f*=2){let h=Ye(r*f+5,o*f+17,f-1);l+=h*u,c+=Math.abs(h)*.145,u*=.57,f===16&&(e[a+1]=(h*.5+.5)*255)}e[a]=Ue(.5+l*.67)*255,e[a+2]=Ue(c)*255,e[a+3]=t()*256}return tf(e,512)}function sf(){let e=new Uint8Array(1048576),t=new Float32Array(512*512),n=new Float32Array(512*512);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=r/512,a=s/512,l=s*512+r,c=Ye(o*8,a*8,7),u=Ye(o*16+2,a*16+11,15);t[l]=Ye(o*16+c*.42,a*16+u*.19,15)+.32*Ye(o*32+u,a*32+c,31)+.095*Ye(o*64,a*64,63),n[l]=Ye(o*32+u*.46,a*32+c*2,31)+.48*Ye(o*64,a*64+u+c,63)+.24*Ye(o*128,a*128+c,127)+.075*Ye(o*256,a*256,255)}for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=(s*512+r)*4,a=s*512+(r+512-1)%512,l=s*512+(r+1)%512,c=(s+512-1)%512*512+r,u=(s+1)%512*512+r;e[o]=Ue(.5+(t[l]-t[a])*2.35)*255,e[o+1]=Ue(.5+(t[u]-t[c])*2.35)*255,e[o+2]=Ue(.5+(n[l]-n[a])*1.24)*255,e[o+3]=Ue(.5+(n[u]-n[c])*1.24)*255}return tf(e,512)}var br=0,hi=1,Sn=2,Jt=3,An=4,fi=5,Mr=6,an=7,ao=8,cs=9,ei=10,co=11;var oo=18,At=class{constructor(e,t=2048,n=!0,s=2048){this.precision=s,this.name=e,this.compact=n,this.data=n?new Int16Array(t*oo):new Float32Array(t*oo),this.elements=new Uint32Array(t*4),this.len=0,this.ni=0,this.anchor=Mt,this.start=0,this.span=0,this.kind=0}bud(e,t,n,s=this.kind){return this.anchor=e,this.start=t,this.span=n,this.kind=s,this}point(e,t,n,s=0,r=0,o=0,a=this.anchor,l=this.start,c=this.span,u=this.kind){let f=this.len++,h=f*oo,d=this.data;if(h===d.length&&(this.data=new d.constructor(d.length*2),this.data.set(d),d=this.data),this.compact){let p=Math.round;d[h]=p(e.x*this.precision),d[h+1]=p(e.y*this.precision),d[h+2]=p(e.z*this.precision),d[h+3]=p(t.x*16384),d[h+4]=p(t.y*16384),d[h+5]=p(t.z*16384),d[h+6]=p(n.x*8192),d[h+7]=p(n.y*8192),d[h+8]=p(n.z*8192),d[h+9]=p(a.x*this.precision),d[h+10]=p(a.y*this.precision),d[h+11]=p(a.z*this.precision),d[h+12]=p(l*2048),d[h+13]=p(c*8192),d[h+14]=p(s*8192),d[h+15]=u,d[h+16]=p(r*2048),d[h+17]=p(o*(u===hi?256:2048))}else d[h]=e.x,d[h+1]=e.y,d[h+2]=e.z,d[h+3]=t.x,d[h+4]=t.y,d[h+5]=t.z,d[h+6]=n.x,d[h+7]=n.y,d[h+8]=n.z,d[h+9]=a.x,d[h+10]=a.y,d[h+11]=a.z,d[h+12]=l,d[h+13]=c,d[h+14]=s,d[h+15]=u,d[h+16]=r,d[h+17]=o;return f}tri(e,t,n){let s=this.elements,r=this.ni;r+3>s.length&&(this.elements=new Uint32Array(s.length*2),this.elements.set(s),s=this.elements),s[r]=e,s[r+1]=t,s[r+2]=n,this.ni=r+3}quad(e,t,n,s){this.tri(e,t,s),this.tri(t,n,s)}face(e,t,n,s,r,o=0){let a=t.clone().sub(e).cross(n.clone().sub(e)).normalize(),l=this.point(e,a,r,o,0,0);this.point(t,a,r,o,1,0),this.point(n,a,r,o,1,1),s?(this.point(s,a,r,o,0,1),this.quad(l,l+1,l+2,l+3)):this.tri(l,l+1,l+2)}finish(e){let t=new jt,n=new qr(this.data.slice(0,this.len*oo),oo),s=0;for(let[a,l]of[["position",3],["normal",3],["aTint",3],["aRoot",3],["aBud",4],["aUV",2]])t.setAttribute(a,new Xr(n,l,s)),s+=l;let r=this.len>65535?Ts:ws;t.setIndex(new r(this.elements.subarray(0,this.ni),1)),this.data=this.elements=null;let o=new qt(t,e);return o.name=this.name,o.frustumCulled=!1,o}};function _r(i){let e=(Math.abs(i.y)<.98?Mt:C(0,0,1)).clone().cross(i).normalize();return[e,i.clone().cross(e).normalize()]}function ut(i,e,t,n,s=8,r={}){let o=e.length,a=null;for(let l=0;l<o;l++){let c=e[l],u=l/(o-1),f=typeof t=="number"?t:t[l],h=e[Nt(l+1,o-1)].clone().sub(e[_t(0,l-1)]).normalize(),d=a?a.addScaledVector(h,-h.dot(a)).normalize():_r(h)[0],p=h.clone().cross(d).normalize();a=d;let v=i.len,g=Array.isArray(n)?n[l]:n,m=r.flex?r.flex(u):0;for(let y=0;y<s;y++){let _=y*bt/s+(r.turn||0),x=d.clone().multiplyScalar(ge(_)).addScaledVector(p,Q(_)),w=r.bark?.98+.06*Q(5*_+3*u)+.043*Q(8*_+2*u)+.06*Q(3*_+5*u)+.034*Q(12*_+2.5*u):1,T=le(c,x,f*w);if(i.point(T,x,r.bark?Te(g,.96+.06*Q(5*_+3*u)+.04*ge(9*_)):g,m,y/s,u,r.root?.(l,u),r.time?.(l,u)),l>0){let A=v+y,P=v+(y+1)%s;i.quad(A-s,P-s,P,A)}}}if(r.cap)for(let l of[0,o-1]){let c=e[l],u=c.clone().sub(e[l?l-1:1]).normalize(),f=_r(u)[0],h=u.clone().cross(f),d=typeof t=="number"?t:t[l],p=i.len;for(let v=0;v<s;v++){let g=v*bt/s+(r.turn||0);i.point(c.clone().addScaledVector(f,ge(g)*d).addScaledVector(h,Q(g)*d),u,Array.isArray(n)?n[l]:n),v>1&&i.tri(p,p+v-1,p+v)}}}function at(i,e,t,n,s,r=10,o=n,a=!0){ut(i,[e,t],[n,o],s,r,{cap:a})}function gt(i,e,t,n,s,r,o=Mt){let a=t.clone().sub(e).normalize(),l=a.clone().cross(o);l.lengthSq()<1e-6&&l.set(1,0,0),l.setLength(n*.5);let c=l.clone().cross(a).setLength(s*.5),u=d=>[le(le(d,l),c),le(le(d,l,-1),c),le(le(d,l,-1),c,-1),le(le(d,l),c,-1)],f=u(e),h=u(t);for(let d=0;d<4;d++){let p=(d+1)%4;i.face(f[d],h[d],h[p],f[p],r)}i.face(...f,r),i.face(h[3],h[2],h[1],h[0],r)}function Ot(i,e,t,n,s,r,o=0){let a=Ie(o,t*.5);gt(i,le(e,a,-1),le(e,a),s,n,r)}function ct(i,e,t,n,s,r,o=10,a=6,l=0){for(let c=0;c<=a;c++){let u=(c/a-.5)*Math.PI,f=i.len;for(let h=0;h<o;h++){let d=Ie(h*bt/o,ge(u),Q(u)),p=C(d.x/t,d.y/n,d.z/s).normalize();if(i.point(te(e,d.x*t,d.y*n,d.z*s),p,r,l,h/o,c/a),c>0){let v=f+h,g=f+(h+1)%o;i.quad(v-o,v,g,g-o)}}}}function Sr(i,e,t,n,s,r,o,a=t){let l=[],c=[];for(let u=0;u<s;u++)l.push(le(e,Ie(r+bt*u/s,t))),c.push(le(te(e,0,n),Ie(r+bt*u/s,a)));for(let u=0;u<s;u++){let f=(u+1)%s;i.face(l[u],c[u],c[f],l[f],o),i.face(e,l[u],l[f],null,o),i.face(te(e,0,n),c[f],c[u],null,o)}}var zi=C(-.035,2.46,-2.12),rf=[[-.5,-1.48,7.69,3.91],[-6.57,-.44,2.86,2.21],[-7.91,.46,1.35,1.08],[-5.26,1.39,2.62,3.17],[-4.78,3.62,1.43,1.01],[-2.03,.72,4.29,2.4],[.82,1.28,4.2,2.04],[4.38,.03,3.88,2.8],[5.63,2.38,1.89,1.93],[4.41,3.85,1.94,1.31],[3.12,4.78,1.45,.65],[2.2,4.87,.83,.46],[5.26,3.34,1.28,1.35],[4.85,-2.24,1.62,1.44]],Rv=[[[2.34,-.02,.33],[2.31,.54,.32],[1.67,.93,.27],[1.84,1.35,.29],[2.66,1.64,.28],[3.58,1.57,.26],[4.1,1.16,.19]],[[-3.21,2.9,.12],[-2.3,2.45,.18],[-1.45,2.13,.19],[-.74,1.74,.21],[-.38,1.29,.22],[.46,1.13,.24],[1.56,1.13,.24]],[[3.61,1.58,.24],[3.3,2.14,.19],[3.59,2.6,.19],[3.9,3.08,.12],[3.72,3.32,.1]]];function of(i,e,t){let n=9;for(let s of t)for(let r=1;r<s.length;r++){let[o,a,l]=s[r-1],[c,u,f]=s[r],h=c-o,d=u-a,p=Ue(((i-o)*h+(e-a)*d)/(h*h+d*d)),v=i-o-p*h,g=e-a-p*d;n=Nt(n,Fn(v*v+g*g)-rt(l,f,p))}return n}var Os=(i,e)=>Yt(-i*i-e*e);function Fi(i,e){let t=-20;for(let n=0;n<rf.length;n++){let s=rf[n],r=(i-s[0])/s[2],o=(e-s[1])/s[3],a=(1-Fn(r*r+o*o))*Nt(s[2],s[3]),l=_t(.37-je(a-t),0);t=_t(t,a)+l*l*.676}return t+.23*Zt(i*1.84,e*1.84,4)+.096*Ye(i*.67+10,e*.67)}var di=[];for(let i=0;i<=13;i++){let e=i/13,t=e*1.105+.18,n=.62+2.47*(Q(t)-Q(.18)),s=-2.14+2.84*(ge(.18)-ge(t));di.push([n,s,.314+.043*ge(e*5),2.44-i*.133,t])}var Pv=[di],lo=(i,e)=>Os((i+1.38)/1.71,(e-3.08)/.836),cc=(i,e)=>of(i,e,Pv);function pi(i,e){return Nt(of(i,e,Rv),.521-lo(i,e),cc(i,e)-.05,Mn(i+.02,e+2.12)-.74)}function vt(i,e,t=Fi(i,e)){if(t<-.65)return-.42;let n=lo(i,e),s=Zt(i*1.13+9,e*1.13),r=oe(-.38,.88,t),o=.41+.16*s+.087*Ye(i*.73,e*.73)+.082*Ye(i*3.7,e*3.7)+.021*Ye(i*9,e*9);if(o+=1.97*Yt(-Xt(((i+.19)/2.34)**2+((e+2.39)/2.37)**2,1.38)),o+=.34*Os((i+2.92)/1.8,(e+1.73)/1.5),o+=.61*Os((i+6.83)/1.38,(e+1.4)/1.51),o+=.36*Os((i-4.62)/1.86,(e+1.34)/1.38),o+=.22*Os((i+4.97)/1.9,(e-2.22)/1.36)+.23*Os((i-5.48)/1.3,(e-2.18)/1.58),o+=.17*Os((i+2.18)/2.21,(e-.82)/.84),o=rt(o,.07+.08*(3-e)+s*.064,oe(.14,.93,n)),e>3.4&&i>1.25&&(o*=.88),i>0&&i<3.9&&e>-3&&e<1){let u=50,f=0;for(let h=0;h<di.length-1;h++){let[d,p,v,g]=di[h],[m,y]=di[h+1],_=m-d,x=y-p,w=Ue(((i-d)*_+(e-p)*x)/(_*_+x*x)),T=(i-d-w*_)**2+(e-p-w*x)**2;T<u&&(u=T,f=g-.133*w-.13)}o=rt(f,o,oe(.18,.95,Fn(u)))}o=rt(2.303+s*.031,o,oe(.55,1.24,Mn(i+.035,e+2.12)));let a=Nt(2.376,rt(-.236,o,r)+.028*s),l=oe(1.8,2.836,e)*oe(1.76,.77,je(i+1.439+.162*s)),c=(3.153-e)*.152+.026*s+.014*Ye(i*4.3,e*4.3);return rt(a,c,l)}var Oi=(i,e)=>.2+.087*Mn(i,e+1.5)+.09*Zt(i,e,3),Xl=[];function mi(i,e,t,n=1){for(let s=0;s<Xl.length;s++){let{p:r,rx:o,ry:a,rz:l,s:c,c:u}=Xl[s];if(je(r.x-i)>o+l||je(r.z-t)>o+l||r.y+a<e)continue;let f=((i-r.x)*u-(t-r.z)*c)/o,h=((i-r.x)*c+(t-r.z)*u)/l;if(f*f+h*h+(_t(0,e-r.y)/a)**2<n)return!0}return!1}function Ui(i,e,t,n,s,r,o=0,a=11904922,l=10,c={}){let u=e(0,80),f=ge(o),h=Q(o),d=_t(n,s,r),p=l,v=c.flat||!1;d>.24&&!c.bank&&!c.stair&&Xl.push({p:t,rx:n,ry:s,rz:r,s:h,c:f});let g=[];for(let S=0;S<(v?9:15);S++){let L=Ie(e.a(),1,e.n(1.35)).normalize();L.multiplyScalar(1/e(v?1.21:1.025,1.38)),g.push(L)}let m=v&&d>.72&&!c.stair,y=m?e(4.45,6.75):e(v?6.6:3.2,v?11:5.35),_=v?e.n(.048):e.n(.24),x=v?e.n(.06):e.n(.235),w=c.bank?0:Oi(t.x,t.z)+(c.stair?.88:0),T=c.bank?t:te(t,0,-s-.65);i.bud(T,c.start??w,c.bank?0:c.stair?.52:1.07,c.kind??hi);let A=ce(a,e(.92,1.06)),P=(m?.142:v?.047:.161)*(c.rugged||1);function b(S){let L=Xt(Xt(je(S.x),y)+Xt(je(S.y),y)+Xt(je(S.z),y),1/y);for(let re=0;re<g.length;re++)L=_t(L,g[re].dot(S));let N=S.x/L,E=S.y/L,D=S.z/L,F=N+u,B=D-u,z=E+N*_-D*.11,O=zn(F*1.68,z*1.82,B*1.68)+.5*zn(F*4.03,z*5.83,B*4.03)+.238*zn(F*11.7,z*16.2,B*11.7)+.13*zn(F*26,z*33,B*26),X=Q(13.7*(z+.064*O)+u),V=1+P*(O-.62*je(zn(F*3,z*3.8,B*3))+.143*X+.16*zn(F*8.73,z*14.2,B*8.73)),W=(N*V+x*E+P*.33*zn(N*5+u,z*4.8,D*5))*n,$=(D*V+P*.39*zn(F*6,z*4.64,B*6))*r;return te(t,W*f+$*h,(E*rt(V,1,m?.38:0)+_*N+P*.37*zn(F*6,z*5,B*6))*s,$*f-W*h)}for(let S=0;S<3;S++)for(let L of[-1,1]){let N=i.len,E=[],D=p+1;for(let F=0;F<=p;F++)for(let B=0;B<=p;B++){let z=B*2/p-1,O=F*2/p-1;E.push(b(S===0?C(L,z,O):S===1?C(O,L,z):C(z,O,L)))}for(let F=0;F<=p;F++)for(let B=0;B<=p;B++){let z=B+F*D,O=E[z],X=E[z+(B<p?1:0)].clone().sub(E[z-(B>0?1:0)]),V=E[z+(F<p?D:0)].clone().sub(E[z-(F>0?D:0)]),W=X.cross(V).normalize().multiplyScalar(L),$=(O.y-t.y)/s;if(i.point(O,W,Te(A,.94+.041*$+.087*zn(O.x*3+u,O.y*5,O.z*3)),0,$,u),B>0&&F>0){let re=N+z;L>0?i.quad(re-D-1,re-D,re,re-1):i.quad(re-D-1,re-1,re,re-D)}}}}function Iv(i){let e=it(95274),t=[[-.18,1.95,-2.18,.97,.455,.91,.21,12040632,21,1],[-.8,1.51,-1.84,.69,.89,.74,-.21,9604741,20],[-.4,1.57,-1.46,.65,.78,.72,.43,8684932,19],[.52,1.61,-1.56,.62,.71,.71,.35,12367274,19],[.19,1.3,-1.1,.58,.78,.6,-.8,11116171,16],[.75,.81,-.55,.43,.48,.39,.25,11710891,14],[.51,.52,-.32,.32,.46,.27,-.3,10589575,11],[-1.63,1.27,-1.95,.64,.73,.64,.73,7698804,16],[-2.25,1.12,-2.31,.67,.52,.65,-.3,10328974,13],[.35,1.86,-2.87,.62,.55,.64,.46,13616564,15],[.82,1.58,-2.78,.55,.75,.56,-.3,12039333,12],[1.67,.89,-2.61,.61,.66,.65,.55,11050378,16],[1.18,1.46,-1.28,.41,.47,.4,.32,10852233,13],[-.1,.69,-3.97,.82,.98,.8,.2,8552057,16],[-1.49,.43,-4.21,.91,.87,.97,.1,10657687,15],[3.05,.86,-1.57,.72,.39,.62,.12,11970201,14],[3.54,.54,-1,.88,.48,.53,.2,12365470,16],[4.27,.51,-.39,.65,.45,.46,.12,11769731,15],[4.54,.38,.07,.44,.31,.42,.6,10057060,14],[5.04,.54,.69,.44,.29,.41,.4,13020818,12,1],[6.47,.38,2.16,.62,.53,.61,.55,11046262,17],[6.72,.32,2.7,.49,.39,.44,.22,11836554,15],[7.93,.28,.39,.49,.61,.64,.2,9926237,17],[8.13,.19,.94,.29,.5,.39,.32,10585197,12],[7.66,.28,-.21,.69,.53,.6,-.44,11244155,13],[7.1,.26,-1.43,.57,.66,.57,-.58,9276023,13],[5.85,.26,-2.55,.53,.81,.51,.2,11249042,13],[3.99,.225,4.576,.533,.274,.45,-.42,9077882,13],[4.52,.115,4.83,.329,.164,.33,.12,9602167,12],[.89,.374,2.261,1.197,.486,.75,.16,13018256,32,1],[1.35,.162,2.633,.64,.375,.472,.101,9595480,21],[.42,.34,2.29,.64,.42,.6,.24,11043689,15],[-3.95,.722,.974,1.31,.471,.718,.166,12166814,31,1],[-3.16,.831,1.065,.879,.478,.711,-.274,14136217,22,1],[-2.682,.492,1.831,.519,.351,.469,.621,13738112,19],[-4.51,.626,.534,.786,.536,.58,-.22,10391426,14],[-6.98,.74,-1.65,1.01,.99,.87,-.06,9013122,20],[-7.095,1.484,-2.048,.46,.691,.588,.51,10658203,15],[-7.38,1.19,-1.82,.55,.52,.46,.37,10987421,15],[-7.52,.41,-1.02,.61,1.01,.63,.3,7630435,16],[-8.34,.18,-.34,.58,.65,.61,.47,7959915,15],[-8.83,.16,.3,.32,.43,.32,.6,8221542,12],[-5.07,.15,4.1,.34,.36,.46,.2,9931135,14],[-4.67,.14,4.36,.32,.38,.36,-.3,12691605,14],[-4.16,.24,4.04,.36,.43,.33,.5,12824220,14],[-4.41,.321,3.89,.389,.395,.37,.3,11969944,13],[-5.217,.14,3.79,.539,.273,.46,.47,9995893,14]];for(let[n,s,r,o,a,l,c,u,f,h]of t)Ui(i,e,C(n,s,r),o,a,l,c,u,f,{flat:h});for(let n=0;n<di.length;n++){let[s,r,o,a,l]=di[n];Ui(i,e,C(s,a-.088,r),.159+e(0,.023),.083,o+e(-.016,.057),-l+e.n(.046),e.pick([13946038,14733757,13943989,13878707]),9,{flat:!0,stair:!0,start:1.48-.045*n})}for(let n=0;n<1360;n++){let s=e(-9.7,8.65),r=e(-5.7,5.72),o=Fi(s,r);if(o<-.21||o>.65)continue;let a=vt(s,r,o),l=e(.032,.176)*(lo(s,r)>.08?.32:1);Ui(i,e,C(s,a-.25*l,r),l*e(.75,1.74),l*e(.5,1.38),l*e(.6,1.16),e.a(),e.pick([8549733,12231308,9798773,7431766,8747624]),l>.115?4:2)}for(let n=0;n<1e3;n++){let s=e(-4.75,4.45),r=e(-2.2,3.4);if(pi(s,r)>.205||cc(s,r)<.026)continue;let a=vt(s,r),l=e(.009,.064)*e(.5,1)*(1-.481*lo(s,r));Ui(i,e,C(s,a,r),l*e(.86,1.57),l*e(.3,.82),l,e.a(),e.pick([12101001,8745050,8353372,13614235]),2,{flat:!0,start:1.11})}}function af(){let i=new At("汀岸",74e3),e=343,t=213,n=20/e,s=12/t;for(let c=0;c<=t;c++)for(let u=0;u<=e;u++){let f=u*n-10,h=c*s-6,d=Fi(f,h),p=vt(f,h,d),v=C(f,p,h),g=Zt(f*1.83,h*1.83),m=Zt(f*5,h*5,3),y=pi(f,h),_=oe(.17,-.11,y+m*.21+g*.146),x=oe(.21,-.02,p),w=Je(3685404,7697976,.46+g*.7+m*.4);w.lerp(Je(6771263,11244151,.46+g),x),w.lerp(Je(8413259,15255978,.51+g*.45+m*.37+lo(f,h)*.25),_);let T=C(vt(f-n,h)-vt(f+n,h),n*2,vt(f,h-s)-vt(f,h+s)).normalize(),A=i.point(v,T,w,0,_,d,C(f,-.45,h),Oi(f,h)-.37,1.41,br);u>0&&c>0&&d>-.54&&i.quad(A-e-2,A-1,A,A-e-1)}let r=new At("山骨与石阶",143e3);Iv(r);let o=256,a=new Uint8Array(o*o*4);for(let c=0;c<o;c++)for(let u=0;u<o;u++){let f=24*((u+.5)/o-.5),h=24*((c+.5)/o-.5),d=Fi(f,h),p=(c*o+u)*4;a[p]=Ue(d/12+.5)*255,a[p+1]=Ue((vt(f,h,d)+.6)/3.5)*255,a[p+2]=Ue(Zt(f*2,h*2)*.7+.5)*255,a[p+3]=255}let l=new Ri(a,o,o,on);return l.minFilter=l.magFilter=Kt,l.needsUpdate=!0,{land:i,rockery:r,map:l}}var uo=-.062,lc=bt/6,cn=(i,e,t)=>le(zi,Ie(uo+lc*i,e,t)),cf=te(zi,0,.75),Yl=[],uc=[];function lf(){let i=new At("六角攒尖亭",53e3),e=it(2345),t=ce(14272696),n=ce(11380636),s=ce(10042667),r=ce(6498329),o=ce(12142635),a=ce(4595479),l=ce(12161881),c=ce(8807228),u=ce(3686730),f=ce(4541781),h=te(zi,0,-.19),d=(E,D,F,B,z=D)=>Sr(i,te(zi,0,E),D,F,6,uo,B,z);i.bud(h,1.61,.65,hi),d(-.185,.698,.121,n,.665),d(-.064,.68,.034,ce(9799285)),d(-.033,.689,.04,t),d(.007,.612,.007,ce(14995385));for(let E=0;E<6;E++)gt(i,cn(E,.62,.013),cn(E+1,.62,.013),.012,.004,n),gt(i,cn(E,0,.011),cn(E,.612,.011),.004,.006,n);for(let E=0;E<6;E++){let D=V=>cn(E,.519,V),F=D(0),B=(V,W,$,re,Se,Ae=14)=>at(i,D(V),D(V+W),$,Se,Ae,re);i.bud(F,1.93+E*.027,.59,hi),B(.011,.033,.071,.07,n,8),B(.044,.021,.061,.054,t,12),B(.065,.023,.053,.055,n,12),i.bud(F,2.08+E*.028,.82,an),B(.086,.899,.045,.038,Te(s,e(.94,1.085)),16),B(.087,.041,.046,.046,a,16),B(.121,.006,.046,.046,l,16),B(.887,.076,.043,.043,r),B(.877,.01,.0435,.0435,c),i.bud(D(.71),2.6+E*.019,.66,an);let z=D(.776),O=cn(E+1,.519,.776),X=Ze(z,O,.5);gt(i,z,O,.043,.027,r),gt(i,te(z,0,.024),te(O,0,.024),.045,.011,o);for(let V of[.138,.332,.5,.668,.862]){let W=le(te(Ze(z,O,V),0,.123),Ie(uo+lc*(E+.5),.045));i.kind=ei,ct(i,W,.007,.007,.007,l,7,4),i.kind=an}gt(i,te(z,0,.12),te(O,0,.12),.087,.069,s),gt(i,te(z,0,.083),te(O,0,.083),.056,.012,l);for(let V=0;V<=8;V++){let W=Ze(z,O,.105+V*.099);if(gt(i,te(W,0,.026),te(W,0,.089),.009,.012,V%2?r:o),V<8){let $=Ze(z,O,.105+(V+1)*.099);gt(i,te(W,0,V%2?.036:.071),te($,0,V%2?.071:.036),.008,.008,l)}}for(let V of[0,1]){let W=V?O:z,$=V?z:O;gt(i,te(W,0,-.178),Ze(W,$,.279),.028,.029,s),gt(i,te(W,0,-.114),Ze(W,$,.23),.021,.015,r);let re=Ze(W,$,.162);ct(i,te(re,0,-.053),.019,.021,.019,c,8,4)}for(let V=0;V<3;V++){let W=.916+V*.036;Ot(i,cn(E,.517+V*.025,W),.105+V*.062,.039,.088+V*.046,V%2?r:o,uo+E*lc),gt(i,cn(E,.486,W),cn(E,.692+V*.067,W+.022),.043,.034,V%2?o:s)}if(gt(i,cn(E,.53,.887),cn(E,.83,1.034),.04,.051,r),E===3||E===4||E===5){i.bud(F,2.35,.74,an);for(let V of[.105,.134,.245])gt(i,cn(E,.519,V),cn(E+1,.519,V),V===.134?.097:.035,V===.134?.029:.022,V===.245?o:r);for(let V of[.21,.5,.79]){let W=Ze(cn(E,.519,.024),cn(E+1,.519,.024),V);gt(i,W,te(W,0,.219),.018,.018,s)}}}i.bud(te(zi,0,.85),2.77,.65,an),d(.912,.603,.044,r),d(.957,.71,.047,s,.76),d(1.003,.788,.036,a);function p(E,D,F,B=0){let z=je(F*2-1),O=1.128*D*(1+.014*z**5),X=1.098+.816*Xt(_t(0,1-D),2.63)+.237*Xt(z,2.55)*Xt(D,2.92)+.028*Xt(D,6)+B;return Ze(cn(E,O,X),cn(E+1,O,X),F)}let v=12,g=15;for(let E=0;E<6;E++){let D=te(zi,0,1.14),F=2.918+E*.023;i.bud(D,F,.97,an);for(let V=0;V<v;V++){let W=(V+.5)/v,$=.5/v,re=null;for(let Se=0;Se<=5;Se++){let Ae=.355+.637*Se/5,J=p(E,Ae,W,-.084);if(re){gt(i,re,J,.028,.037,Se===5?s:r);let ee=Ae-.637/5;i.face(p(E,ee,W-$,-.06),p(E,Ae,W-$,-.06),p(E,Ae,W+$,-.06),p(E,ee,W+$,-.06),a)}re=J}gt(i,p(E,1,W-$,-.041),p(E,1,W+$,-.041),.04,.066,r),gt(i,p(E,1.016,W-$,-.064),p(E,1.016,W+$,-.064),.013,.014,l)}i.bud(D,F+.028,.991,ao);for(let V=0;V<v;V++){let W=V/v,$=(V+1)/v,re=Te(u,e(.87,1.079));for(let se=0;se<g;se++){let xe=.047+.953*se/g,ue=.047+.953*(se+1)/g,Fe=p(E,xe,W),Xe=p(E,ue,W,.003),k=p(E,xe,$),Qe=p(E,ue,$,.003);i.face(Fe,k,Qe,Xe,Te(re,e(.94,1.066))),i.face(Xe,Qe,te(Qe,0,-.008),te(Xe,0,-.008),Te(re,.63))}let Se=(W+$)*.5;if(V>0){let se=[],xe=[];for(let Xe=0;Xe<=16;Xe++){let k=.079+.94*Xe/16;se.push(p(E,k,W,.013)),xe.push(.005+.016*k)}ut(i,se,xe,Te(f,e(.96,1.12)),8,{cap:!0});let ue=se[se.length-1],Fe=ue.clone().sub(se[se.length-2]).normalize();at(i,ue,le(ue,Fe,.006),.024,Te(f,1.36),9),at(i,le(ue,Fe,.006),le(ue,Fe,.01),.014,Te(u,.82),9)}let Ae=p(E,1.006,W),J=p(E,1.006,$),ee=p(E,1.014,Se,-.032);i.face(Ae,J,ee,null,u)}let B=[],z=[];for(let V=0;V<=22;V++){let W=.065+.983*V/22;B.push(p(E,W,0,.039+.041*W**8)),z.push(.041+.014*Q(W*He)-.02*W**6)}let O=B[B.length-1];B.push(le(O,Ie(uo+lc*E,.033,.064))),z.push(.004),ut(i,B,z,ce(4344400),10,{cap:!0}),ut(i,B.map(V=>te(V,0,-.046)),z.map(V=>V*.88),u,8);for(let V of[.82,.888,.956]){let W=p(E,V,0,.102+.037*V**8);ct(i,W,.024,.032,.023,Te(f,1.1),8,4),at(i,W,te(W,0,.061),.018,f,7,.008)}i.bud(p(E,.88,0,-.064),3.62+E*.021,.65,ei);let X=p(E,.904,0,-.084);at(i,X,te(X,0,-.099),.004,a,5),at(i,te(X,0,-.087),te(X,0,-.133),.012,c,7,.027),ct(i,te(X,0,-.145),.009,.015,.009,l,6,3)}let m=E=>te(zi,0,E);i.bud(m(1.66),3.32,.76,ao);for(let[E,D,F,B]of[[1.707,1.805,.135,.069],[1.798,1.834,.068,.099],[1.835,1.889,.094,.041],[1.875,2.061,.032,.027],[2.07,2.139,.023,.005]])at(i,m(E),m(D),F,f,18,B);ct(i,m(1.945),.063,.081,.063,ce(6910329),16,10),ct(i,m(2.046),.034,.039,.034,c,14,7);for(let E of[.61,3.61]){let D=cn(E,.438,.652);Yl.push(D),i.bud(te(D,0,.18),3.21,.77,ei),at(i,te(D,0,.148),te(D,0,.055),.004,a,5);for(let F of[-1,1])at(i,te(D,0,.065*F),te(D,0,.087*F),.036,l,10,.028);i.kind=cs,ct(i,D,.043,.071,.043,ce(16754007),12,7),i.kind=ei;for(let F=0;F<8;F++){let B=[];for(let z=0;z<=9;z++){let O=z*He/9;B.push(le(D,Ie(F*He/4,.0434*Q(O),ge(O)*.071)))}ut(i,B,.00118,c,3)}ct(i,te(D,0,-.093),.011,.009,.011,l,7,4),i.kind=an,at(i,te(D,0,-.073),te(D,0,-.157),.005,s,6,.009)}let y=E=>te(zi,-.092,E,-.056),_=-.244,x=(E,D,F)=>le(le(y(D),Ie(_,E)),Ie(_+He*.5,F)),w=ce(8535581),T=ce(10773302),A=ce(4598048),P=ce(10141871),b=ce(14871257),S=ce(12089383);i.bud(y(.016),2.935,.819,an);for(let E of[-.14,.14])for(let D of[-.071,.071]){let F=x(E,.023,D);Ot(i,te(F,0,.061),.016,.127,.017,w,_),Ot(i,F,.024,.018,.021,T,_)}Ot(i,y(.125),.318,.026,.179,w,_),Ot(i,y(.146),.371,.019,.211,T,_),Ot(i,y(.157),.354,.006,.193,w,_),Ot(i,x(-.039,.165,0),.214,.009,.127,A,_),i.bud(y(.157),3.516,.581,ei);function L(E,D,F){let B=z=>x(E,.171+z,D);for(let z=0;z<F.length-1;z++){let[O,X,V]=F[z],[W,$]=F[z+1];at(i,B(O),B(W),X,V,12,$,!1)}}L(-.063,-.007,[[0,.023,P],[.006,.03,P],[.023,.041,P],[.038,.039,P],[.051,.029,b],[.055,.031,P],[.061,.024,P],[.065,.003,P]]),ct(i,x(-.063,.241,-.007),.007,.007,.007,b,8,6),ut(i,[x(-.039,.193,-.006),x(-.016,.193,-.006),x(-.002,.217,-.006),x(.012,.224,-.006)],[.014,.011,.008,.007],P,9),uc.push(x(.012,.224,-.006));let N=[];for(let E=0;E<=12;E++){let D=E/12*He;N.push(x(-.091-.035*Q(D),.199+.019*ge(D),-.008))}ut(i,N,.0049,P,7);for(let[E,D]of[[.037,.03],[.103,-.027]]){let F=E>.074?-.01:0;at(i,x(E,.17+F,D),x(E,.174+F,D),.031,b,14),at(i,x(E,.173+F,D),x(E,.196+F,D),.013,b,14,.024),at(i,x(E,.196+F,D),x(E,.197+F,D),.0202,S,14),uc.push(x(E,.197+F,D))}return i}var Lv=6705733,Dv=[[3426593,7571521,11188828],[1781786,5269033,11253831],[1520159,5269556,11184716],[2375196,8690488,12499031],[1519902,3954982,9086533],[4014104,8618025,13940306]];function Gt(i,e,t,n,s,r,o=0,a=!1){let l=C(-t.z,0,t.x).normalize().applyAxisAngle(t.clone().normalize(),o).multiplyScalar(n),c=l.clone().cross(t).normalize(),u=le(e,t,.48),f=le(e,t,1),h=le(u,l),d=le(u,l,-1),p=i.point(e,c,Te(s,.6),r*.78,0,0),v=le(c,l,.26/n).normalize(),g=le(c,l,-.35/n).normalize();if(i.point(h,v,s,r,-1,.5),i.point(d,g,Te(s,.91),r,1,.5),i.point(f,c,Te(s,1.13),r*1.12,0,1),a){i.quad(p,p+1,p+3,p+2);return}i.point(le(u,c,n*.24),c,Te(s,1.1),r,0,.5),i.tri(p,p+1,p+4),i.tri(p+1,p+3,p+4),i.tri(p+4,p+3,p+2),i.tri(p+4,p+2,p)}function uf(i=1){let e=new At("虬枝",93e3),t=new At("树冠",Math.ceil(496e3*i)),n=it(67320),s=it(55654),r=it(11354);function o(y,_,x,w,T,A={}){let P=new Es(y),b=_>.044,S=A.segments||(b?_t(16,y.length*(_>.108?8:4)):y.length+1),L=[],N=[],E=y[0],D=A.col||ce(Lv,n(.69,1.1)),F=n.a();for(let z=0;z<=S;z++){let O=z/S,X=P.getPoint(O),V=x+(_-x)*Xt(1-O,.92),W=b?Q(O*He)*_*.112:0;X.addScaledVector(C(Ye(O*12,F),Ye(O*15,F+6),Ye(O*14,F-6)),W),L.push(X),N.push(V*(1+.058*Q(23*O+F)+.04*ge(13*O+F)))}let B=b&&_>.025;if(e.bud(E,w,T*(B?.46:1),Sn),ut(e,L,N,D,A.sides||(b?_>.107?25:11:5),{bark:b,flex:A.flex,root:B?z=>L[z]:void 0,time:B?(z,O)=>w+.54*T*O:void 0}),_>.115)for(let z=0;z<6;z++){let O=n(0,.39),X=n(.22,.59),V=[],W=[];for(let $=0;$<13;$++){let re=$/12,Se=O+X*re,Ae=rt(_,x,Se),J=P.getPoint(Se),ee=P.getTangent(Se),se=C(1,0,0).cross(ee).normalize().applyAxisAngle(ee,z*1.024+Se*.95+.22*Q(Se*9+F));V.push(le(J,se,Ae*.874)),W.push(Ae*(.041+.16*Q(He*re)))}ut(e,V,W,Te(D,n(.74,1.19)),6,{root:$=>V[$],time:($,re)=>w+(.54*(O+X*re)+.038)*T})}return y[y.length-1]}function a(y,_,x){for(let w=0;w<9;w++){let T=w*2.4+_,A=_*n(1.87,3.7),P=le(y,Ie(T,A)),b=le(y,Ie(T+.22,A*.45));P.y=vt(P.x,P.z)-.04,b.y=_t(vt(b.x,b.z),y.y+.076),o([te(y,0,.19),b,P],_*.47,.008,x,.77,{segments:7})}}function l(y,_,x,w,T,A,P=!1,b=1,S=.62){let L=Dv[T],N=ce(P?5326386:5130536,n(.75,1.12)),E=_.y-y.y,D=te(Ze(y,_,.52),n.n(x*.23),n.n(x*.27)-.055,n.n(x*.18));o([y,D,_],Nt(x*.117,.026+.037*y.distanceTo(_)),.005,A,.47,{col:N,segments:5});let F=n.a(),B=Math.round(w*b);for(let z=0;z<B;z++){let O=z*2.39996+F,X=x*Fn((z+.45)/B)*n(.74,1.27),V=le(_,Ie(O,X,x*(n(-.24,.55)*S+.12)-X*.205)),W=Ze(D,_,n(.24,.99)),$=te(Ze(W,V,.53),n.n(.082),n.n(.11),n.n(.08)),re=A+.415+n(0,.26);e.bud(W,re,.33,Sn),ut(e,[W,$,V],[.012,.007,.002],N,4,{flex:se=>.28*se});let Se=V.x>4.2&&V.y>1.59&&V.z>.613;if((Se||P||T===3)&&r()<i*(Se?.79:.497)){let se=r(.214,Se?.628:.409),xe=se*(Se?r(.13,1.076):r(-.067,.615)),ue=O+r.n(.591),Fe=le(V,Ie(ue,se*.49,.056)),Xe=le(V,Ie(ue+.147,se*.817,-xe*.298)),k=le(V,Ie(ue+.319,se,-xe)),Qe=[V,Fe,Xe,k];e.bud(V,re+.253,.503,Sn),ut(e,Qe,[.005,.004,.003,.001],N,3,{flex:Pe=>.237+.65*Pe});let Le=Se?7:5;for(let Pe=0;Pe<3;Pe++)for(let be=0;be<Le;be++){let ze=(Pe+be/Le)/3,pe=Ze(Qe[Pe],Qe[Pe+1],be/Le),ke=ue+r.n(.23)+(be%2?-1:1)*r(.72,1.462),et=r(.048,.12),Ke=Ie(ke,et,r(-.043,.032)-(Se?.042:.008)),U=Je(L[0],L[2],r(.287,.864));t.bud(pe,re+.496+ze*.431,.781,Jt),Gt(t,pe,Ke,et*r(.112,.206),U,.391+.52*ze,r.n(1.09),!0)}}let Ae=Math.round(n(4.5,7.5)*i),J=n(.73,1.145)*(P?.93+.13*Ue((V.y-3.74)/1.02):1),ee=Ue(x*1.67,.63,1.19);for(let se=0;se<Ae;se++){let xe=O+se*2.4+s.n(.49),ue=Ze($,V,s(.37,1)),Fe=ee*s(.161,.349),Xe=Ie(xe,Fe*s(.42,1.03),Fe*s(-.425,1.125)*S*1.46),k=le(ue,Xe),Qe=re+.25+s(0,.32),Le=s(.84,1.12)*J;e.bud(ue,Qe,.38,Sn);let Pe=Ie(xe+He/2,.0046),be=e.point(le(ue,Pe),Mt,N,.25);e.point(le(ue,Pe,-1),Mt,N,.25),e.point(k,Mt,N,.54),e.tri(be,be+1,be+2);let ze=P?13:10,pe=s(.79,1.18)*ee*(P?.84:Se?.788:.849)*_t(1,1.2-i*.18);for(let ke=0;ke<ze;ke++){let et=(ke+s(.2,.89))/ze,Ke=le(ue,Xe,et),U=xe+(ke%2?-1:1)*s(.62,1.48)+.24*Q(ke),M=pe*s(.066,.145)*(1.19-et*.31),R=Ie(U,M*s(.7,1.12),M*s(-.5,.85)),G=Ue(.2+.53*et+s.n(.31)+Xe.y/Fe*.12),K=G<.72?Je(L[0],L[1],G/.72):Je(L[1],L[2],(G-.72)*2.8),q=Qe+.19+.227*et+s(0,.452)+.19*Ye(Ke.x*1.7,Ke.z*1.7);t.bud(Ke,q,s(.57,.94),Jt),Gt(t,Ke,R,M*s(.146,.273),Te(K,Le),.4+et*.43,s.n(1.25),!P&&ke%3!==0)}}}}let c=C(-1.19,1.59,-2.6);a(c,.284,1.22);let u=o([c,C(-1.31,2.13,-2.67),C(-1.05,2.57,-2.73),C(-1.108,2.945,-2.63),C(-1.287,3.21,-2.55),C(-1.54,3.4,-2.5)],.244,.134,1.33,1.27),f=o([u,C(-1.84,3.58,-2.48),C(-2.21,3.72,-2.35),C(-2.94,3.67,-2.15),C(-3.51,3.61,-2.04),C(-3.937,3.39,-1.994)],.161,.027,2.51,.95),h=o([u,C(-1.43,3.91,-2.69),C(-1.66,4.28,-2.8),C(-1.85,4.65,-2.83),C(-1.72,4.962,-2.93)],.125,.035,2.538,1.07),d=o([C(-1.089,2.82,-2.695),C(-1.36,3.29,-3.03),C(-1.84,3.57,-3.2),C(-2.14,4.05,-3.45),C(-2.44,4.48,-3.49)],.119,.036,2.39,1.01);o([C(-1.2,3.04,-2.589),C(-1.51,3.38,-2.345),C(-1.73,3.48,-2.37),C(-2.15,3.78,-2.27),C(-2.438,3.98,-2.21)],.07,.024,2.48,.97),o([C(-2.202,3.722,-2.351),C(-2.603,3.87,-2.371),C(-3.07,4.01,-2.46),C(-3.38,4.11,-2.437)],.083,.021,2.94,.67),o([C(-1.517,4.052,-2.73),C(-1.06,4.29,-2.565),C(-.79,4.32,-2.48),C(-.55,4.54,-2.36)],.067,.02,2.982,.69),o([C(-1.068,2.692,-2.61),C(-1.51,2.9,-2.58),C(-1.714,3.374,-2.25),C(-1.98,3.588,-2.155)],.091,.022,2.32,.84);let p=[[h,[-1.8,5.403,-2.95],.642,15],[h,[-2.3,5.17,-3.2],.614,14],[h,[-1.25,5.21,-2.774],.533,10],[d,[-2.731,4.87,-3.51],.64,12],[[-1.834,4.64,-2.83],[-2.195,4.762,-2.15],.648,16],[[-1.707,4.439,-2.87],[-1.546,4.841,-2.04],.519,9],[[-1.081,4.284,-2.562],[-.787,4.912,-2.66],.671,13],[[-.631,4.429,-2.449],[-.365,4.673,-2.44],.493,10],[[-1.435,3.91,-2.69],[-.817,4.127,-3.16],.575,11],[d,[-2.651,4.48,-3.07],.686,15],[[-3.263,4.08,-2.446],[-3.183,4.175,-2.6],.7,12],[[-2.499,3.779,-2.383],[-2.85,3.899,-1.997],.632,12],[[-2.538,3.74,-2.28],[-2.32,4.137,-1.749],.608,11],[[-3.033,3.678,-2.1],[-3.5,3.778,-1.764],.665,12],[[-3.63,3.56,-2.013],[-4.016,3.7,-2.158],.558,11],[f,[-4.137,3.35,-1.97],.411,8],[[-2.145,3.71,-2.36],[-2.777,3.468,-2.002],.426,6],[d,[-1.97,4.122,-3.68],.649,11],[[-1.36,3.29,-3.03],[-1.158,3.739,-3.64],.628,11]];for(let[y,_,x,w]of p)l(Array.isArray(y)?C(...y):y,C(..._),x,w,0,3.457+n(0,.289),!0);function v(y,_,x,w,T,A,P,b=1){let S=C(y,vt(y,_)-.08,_),L=Oi(y,_)+1.064,N=te(S,-T*.14,x*.255,.033),E=te(S,T*.24,x*.47,-.082),D=te(S,T*.59,x*.632,-.141),F=te(S,T*.88,x*.76,-.078);o([S,N,E,D,F],x*.023,.011,L,1.024),a(S,x*.031,L);for(let B=0;B<P;B++){let z=B/P,O=B*2.39996,X=w*Fn(z),V=z<.185?F:z<.54?D:z<.81?E:N,W=le(te(S,T*(1-z*.74),x*(.938-.438*z+n.n(.069)),-.14),Ie(O,X*n(.81,1.13))),$=te(Ze(V,W,.51),n.n(.139*w),n.n(.12*w),n.n(.15*w));o([V,$,Ze($,W,.61)],x*n(.004,.011),.011,L+.961,.6),l(Ze($,W,.49),W,w*n(.319,.547),10,A,L+1.436+n(.07,.32),!1,b,.966)}}v(5.49,2.17,3.087,1.566,.878,2,16,.627),v(-5.63,1.024,2.88,1.076,.663,1,10,.547),v(2.941,-1.98,1.984,1.074,-.27,3,13,.782),v(-3.576,-2.481,1.448,.92,.398,4,9,.86),v(-1.916,-4.29,1.72,1.12,-.426,2,8,.84),v(4.96,-2.23,1.348,.918,.27,2,8,.79);function g(y,_,x,w,T,A=5,P=vt(y,_)){let b=C(y,P-.071,_);for(let S=0;S<A;S++){let L=S*2.411+y,N=x*n(.17,.62),E=le(b,Ie(L,N,w*n(.54,1.041)));l(b,E,x*n(.45,.73),n(4.4,7.35),T,1.34+Oi(y,_)+n(0,.432),!1,.916,.96)}}let m=[[-7.954,.29,.97,.94,4,7],[-8.715,.648,.655,.58,1,5],[-6.169,-.827,.976,.87,2,7],[-5.955,-.116,.67,.7,5,4],[-4.156,-2.619,.783,.78,4,5],[-3.06,-1.557,1.074,1,4,8],[-2.233,-1.696,.82,1.091,1,6],[-1.813,-1.032,.809,.81,4,6],[-.388,-.761,.592,.567,4,5],[.222,-.176,.428,.338,1,4],[1.462,-2.221,.583,.76,3,5],[1.81,-2.624,.879,.722,3,6],[3.45,-1.461,.832,.73,3,6],[4.181,-2.166,.71,.698,2,6],[6.104,-.36,.839,.855,1,6],[7.219,.51,.875,.788,3,6],[5.91,1.374,.518,.356,4,4],[5.115,1.37,.6,.5,2,4],[-1.997,-3.643,.773,.72,2,5],[-5.797,-2.456,.8,.632,2,4],[2.144,-3.665,.744,.94,3,5],[-4.917,-3.05,.687,.8,5,5],[-7.743,1.338,.681,.769,4,4]];for(let y of m)g(...y);return g(2.813,-1.614,.721,.74,3,6),g(3.428,-1.268,.61,.643,3,5),g(-2.937,-.859,.63,.457,4,5),g(6.812,1.077,.699,.459,1,4),l(C(-1.46,3.79,-2.65),C(-1.659,4.018,-2.21),.356,8,0,3.511,!0),l(C(-2.012,3.65,-2.421),C(-2.855,3.714,-2.947),.411,7,2,3.771,!0),l(C(-.61,4.479,-2.42),C(-.455,4.562,-2.438),.24,4,2,3.77),l(C(-1.045,2.835,-2.684),C(-1.695,3.244,-2.994),.345,9,4,3.438),[e,t]}var hc=ce(6911801),hf=[[-7.24,1.246,.67,29,0],[-6.55,1.617,.61,18,0],[-6.1,2.94,.47,11,2],[-4.78,2.166,.49,17,0],[-2.404,1.25,.42,18,3],[-1.518,.927,.473,32,0],[-.938,1.616,.43,19,1],[-1.973,1.705,.37,17,2],[-1.106,.14,.754,14,0],[.769,.24,.369,16,2],[1.35,-.592,.516,12,0],[2.815,-.713,.712,29,1],[3.135,.356,.413,24,3],[4.358,-1.712,.672,13,1],[4.48,3.274,.642,54,0],[4.921,2.88,.567,19,1],[4.81,4.161,.39,19,2],[4.35,4.2,.47,15,0],[5.41,3.574,.369,13,1],[6.163,3.395,.428,11,0],[7.621,.87,.5,21,1],[-4.681,-.54,.445,18,2],[-6.241,-2.401,.68,22,0],[-2.364,-3.926,.764,33,0],[3.208,-3.269,.512,23,2],[5.463,-1.568,.74,24,0],[-8.318,.02,.583,11,1],[-.6,-4.264,.54,28,1],[1.148,-3.833,.41,19,0],[2.318,4.69,.512,11,3]],ff=hf.map(([i,e])=>C(i,vt(i,e)+.27,e));function Nv(i,e,t,n,s,r,o,a,l,c,u){let f=ge(t),h=Q(t),d=r*n,p=Q(t+u)*s,v=-ge(t+u)*s,g=C(e.x+d*f+n*.094,e.y+n*(1-.29*r),e.z+d*h),m=C(e.x+d*f*.31+n*.043,e.y+n*.503,e.z+d*h*.31),y=C(ge(t+u),.28,-v/s*.18+Q(t+u)),_=Te(o,.51),x=Te(o,1.12),w=i.point(te(e,-p,0,-v),y,_,0,-1,0,a,l);i.point(te(e,p,0,v),y,_,0,1,0,a,l),y.y+=.35,i.point(te(m,-p*.68,0,-v*.68),y,o,c*.29,-1,.55,a,l),i.point(te(m,p*.68,0,v*.68),y,o,c*.29,1,.55,a,l),y.y+=.31,i.point(g,y,x,c,0,1,a,l),i.quad(w,w+1,w+3,w+2),i.tri(w+2,w+3,w+4)}function df(i=1){let e=it(38047),t=new At("风里的草坡",Math.ceil(595e3*i)),n=it(8133),s=Math.ceil(25100*i);for(let r=0;r<s;r++){let o=e(-9.52,8.46),a=e(-5.5,5.49),l=Fi(o,a);if(l<-.037)continue;let c=vt(o,a,l);if(c<-.035||mi(o,c+.033,a,.884))continue;let u=pi(o,a),f=Zt(o*2.11,a*2.11,3);if(u+e.n(.079)+.089*f<.038)continue;let h=Ue(.48+.67*Ye(o*.714,a*.74)+.22*Ye(o*3.18,a*3.09)),d=c>.36?0:1-oe(.035,.36,c),p=oe(.05,.31,u+e.n(.067)),v=oe(.54,.13,l),g=e(.79,1.22)*(.202+.102*v+.058*d-.061*h+.106*f)*rt(.49,1,p),m=Je(3757867,7115077,Ue(.27+h*.52+f*.57));m.lerp(ce(11052616),oe(.452,.873,f+.318*h));let y=1/Math.sqrt(i),_=1.113+Oi(o,a)+e(0,.806)+.53*f,x=e(5.76,11.87),w=C(o,c-.034,a);t.bud(w,_,e(.72,1.274),An);for(let T=0;T<x;T++){let A=e.a(),P=_t(g,.095)*e(.58,1.59),b=e(.226,1.129),S=le(w,Ie(A,e(.002,.068))),L=e(.009,.017)*y,N=n()<.062?Je(9011501,13546081,e()):Te(m,e(.75,1.417));Nv(t,S,A,P,L,b,N,w,_+e(0,.29),P*2.044+.082,e.n(1.017))}}return t}function ls(i,e,t,n,s,r=1){let o=t.clone().sub(e),a=C(-o.z,0,o.x);a.lengthSq()<1e-5&&a.set(1,0,0),a.setLength(n);let l=i.point(le(e,a),Mt,s,0,0,0);i.point(le(e,a,-1),Mt,s,0,0,0),i.point(le(t,a,-.61),Mt,Te(s,1.23),r,0,1),i.point(le(t,a,.61),Mt,Te(s,1.23),r,0,1),i.quad(l,l+1,l+2,l+3),a.cross(o).setLength(n*.78),i.point(le(e,a),Mt,s,0,0,0),i.point(le(e,a,-1),Mt,s,0,0,0),i.point(le(t,a,-.61),Mt,s,r,0,1),i.point(le(t,a,.61),Mt,s,r,0,1),i.quad(l+4,l+5,l+6,l+7)}function Bs(i,e,t,n,s,r,o=0,a=!1){let[l,c]=_r(n),u=[[16767384,16776957,16756518,8],[14755927,16749497,16758060,7],[16348943,16765510,16488448,7],[13064323,16761821,16751914,6],[16760704,16777204,16756516,10],[15446909,16758447,15177249,9]],[f,h,d,p]=u[r],v=e.a();for(let g=0;g<(a?3:1);g++)for(let m=0;m<p-g;m++){let y=v+(m+g*.51)*bt/(p-g),_=l.clone().multiplyScalar(ge(y)).addScaledVector(c,Q(y)),x=l.clone().multiplyScalar(-Q(y)).addScaledVector(c,ge(y)),w=s*e(.81,1.167)*(1-g*.191),T=w*(a?.29+g*.473+e.n(.19):e(-.103,.398)),A=le(le(t,_,w*.6),n,T*.32),P=le(le(t,_,w),n,T),b=le(A,n,w*.091),S=n.clone().addScaledVector(_,-T/w).normalize(),L=Te(ce(h),e(.91,1.147)),N=i.point(t,n,ce(f),o,0,0),E=w*e(.176,.314);i.point(le(A,x,E),S,L,o,-1,.5),i.point(le(A,x,-E),S,L,o,1,.5),i.point(P,S,Te(L,1.045),o,0,1),i.point(b,S,Ze(ce(f),L,.77),o,0,.54),i.tri(N,N+1,N+4),i.tri(N,N+4,N+2),i.tri(N+1,N+3,N+4),i.tri(N+4,N+3,N+2)}ct(i,le(t,n,s*(a?.235:.11)),s*.244,s*(a?.256:.196),s*.244,ce(d),6,3,o)}function pf(i=1){let e=new At("花信",72e3),t=it(45173);for(let[n,s,r,o,a]of hf){let l=t(3.129,4.138);for(let c=0;c<o*i;c++){let u=t.a(),f=r*t()**.642,h=n+ge(u)*f,d=s+Q(u)*f,p=vt(h,d);if(p<.015||pi(h,d)<.025||mi(h,p+.173,d,.855))continue;let v=C(h,p-.027,d),g=t(.197,.441),m=g*1.35,y=te(v,t.n(.106),g,t.n(.126)),_=l+f*.52+t.n(.231);e.bud(v,_-.61,.77,An),ls(e,v,y,.0044,hc,m);for(let w=0;w<3;w++){let T=t(.29,.74),A=Ze(v,y,T);Gt(e,A,Ie(u+w*2.35,t(.051,.159),t(.025,.116)),t(.019,.039),Je(2507805,6854466,t()),m*T,.12)}e.bud(y,_+.109,t(.528,.946),fi);let x=C(t.n(.564),t(.56,1.21),t(-.241,.956)).normalize();Bs(e,t,y,x,t(.026,.052)*(a===0?.96:1.16),a,m)}}return e}function wr(i,e,t,n,s,r,o,a){let l=e.a(),c=a?15:12,u=a?2:1,f=a?e(.146,.511):e(.073,.376),h=C(r,1,o).normalize(),d=i.point(t,h,Te(s,.59),a?0:.364,0,0),p=e.n(.015);for(let v=1;v<=u;v++){let g=i.len;for(let m=0;m<=c;m++){let y=l+(bt-f)*m/c,_=v/u,x=n*_*(.955+.055*Q(y*4.5)+e.n(.034)),w=ge(y)*x,T=Q(y)*x,A=-(w*r+T*o)+_*_*(n*(a?.048:.198)+n*.067*Q(5*y)+p*.25),P=te(h,-w*.87+e.n(.062),0,-T*.87+e.n(.062)).normalize(),b=te(t,w,A,T);a&&(b.y=_t(b.y,.009));let S=i.point(b,P,Te(s,e(.84,1.13)*(m%2?1:.932)),a?0:.393,ge(y)*_,Q(y)*_);m>0&&(v===1?i.tri(d,S,S-1):i.quad(S-1-c-1,S-c-1,S,S-1))}}}var Uv=[[-3.343,5.77,1.341,.616,29,2],[.129,5.338,.874,.368,17,2],[-2.874,3.69,.872,.37,18,0],[7.53,2.851,.76,.441,31,1],[9.72,-.26,1.1,.572,34,1],[-9.923,-.159,.996,.54,28,0],[-5.137,4.91,.54,.42,9,0],[4.437,5.489,.844,.391,23,0],[3.58,-4.06,1.374,.47,25,2],[-3.387,-4.742,1.17,.38,27,1],[-8.224,2.267,.813,.622,18,0],[-10.284,-1.026,.398,.174,7,0],[1.198,-5.285,1.567,.371,25,1]];function mf(){let i=it(12892),e=new At("水莲",23e3);for(let[t,n,s,r,o,a]of Uv){let l=[];for(let c=0;c<o;c++){let u=i.a(),f=i()**.541,h=t+ge(u)*f*s,d=n+Q(u)*f*r,p=i(.052,.131),v=C(h,i(.008,.024),d);Fi(h,d)>.013||l.some(g=>g.distanceTo(v)<p*.916)||(l.push(v),e.bud(te(v,0,-.072),2.66+i(0,1.76),i(.97,1.51),Mr),wr(e,i,v,p,Je(3754524,9280581,i()),i.n(.077),i.n(.069),!0))}for(let c=0;c<Nt(a,l.length);c++){let u=l[c],f=te(u,i.n(.076),.043,i.n(.069));e.bud(te(f,0,-.109),4.053+i(0,.915),i(.84,1.288),fi),Bs(e,i,f,C(i.n(.231),1,i.n(.247)).normalize(),i(.067,.115),c===1&&i()>.69?5:4,0,!0)}}return e}var Fv=[[-5.754,2.302,.768,32],[-4.938,3.018,.727,21],[-6.875,2.223,.523,13],[-3.09,1.731,.626,12],[-8.93,-.446,.65,18],[5.926,3.37,.527,14],[7.174,2.295,.621,18],[-.858,-4.667,.912,23],[-5.086,-2.535,.635,17],[1.829,-3.21,.523,18],[5.947,-1.556,.66,18],[-2.48,.05,.79,21]];function gf(i=1){let e=new At("岸芷与蕨",84e3),t=it(84272);for(let[n,s,r,o]of Fv)for(let a=0;a<o*i;a++){let l=t.a(),c=r*t()**.624,u=n+ge(l)*c,f=s+Q(l)*c,h=vt(u,f);if(h<-.126||mi(u,h+.12,f,.789))continue;let d=t(.286,.763)*(1-.179*c/r),p=C(u,h-.032,f),v=le(p,Ie(l,t(.048,.171),d));e.bud(p,1.911+Oi(u,f)+t(0,.819),t(.779,1.207),An),ls(e,p,v,t(.006,.012),Te(hc,.87),.372),e.kind=Jt,wr(e,t,v,t(.083,.186),Je(4285473,8955203,t()),t.n(.474),t.n(.479),!1)}for(let n=0;n<925*i;n++){let s=t(-9.187,8.336),r=t(-5.265,5.412),o=vt(s,r),a=C(s,o-.031,r);if(o<.038||mi(s,o+.11,r,.869)||pi(s,r)<.137)continue;let l=1.626+Oi(s,r)+t(0,.887),c=t(.168,.41);e.bud(a,l,.901,Jt);let u=t()<.58;for(let f=0;f<t(7,13);f++){let h=f*2.316+t.n(.377),d=c*t(.38,1.053),p=Ie(h,t(.085,.251),d);Gt(e,a,p,t(.018,u?.04:.069),Je(2705691,7771186,t()),d*1.711,t.n(.361))}}for(let n=0;n<180*i;n++){let s=t(-8.971,7.754),r=t(-4.345,4.342),o=vt(s,r);if(o<.061||pi(s,r)<.268||mi(s,o+.12,r,.94))continue;let a=C(s,o-.04,r);for(let l=0;l<5;l++){let c=l*2.332+n,u=t(.197,.423),f=le(a,Ie(c,u,u*t(.51,1.37))),h=te(Ze(a,f,.5),0,u*.436);e.bud(a,t(2.091,3.311),1.147,An),ls(e,a,h,.005,hc,.271),ls(e,h,f,.003,hc,.418),e.kind=Jt;for(let d=0;d<11;d++){let p=.276+d*.0634,v=p<.5?Ze(a,h,2*p):Ze(h,f,2*p-1),g=u*(.29-p*.211);for(let m of[-1,1])Gt(e,v,Ie(c+m*1.025,g,.026),.014,Je(3692074,9615683,p*.798),p*.39,0,!0)}}}return e}function vf(i,e){let t=document.createElement("div");t.className="glass popover",t.hidden=!0;let n=document.createElement("div");n.id="lakeChoices",n.setAttribute("role","listbox"),t.append(n),document.body.append(t);let s=null,r=[],o=-1,a;function l(){if(!s)return;let p=s.anchor.getBoundingClientRect(),v=i.getBoundingClientRect(),g=10,m=t.offsetWidth,y=t.offsetHeight,_=v.right+m+g+11<=innerWidth;t.classList.toggle("overlay",!_);let x=p.top+p.height/2,w=Math.max(g,Math.min(_?v.right+10:p.right+7-m,innerWidth-m-g)),T=_?y/2:r[s.selected].offsetTop+r[s.selected].offsetHeight/2-n.scrollTop,A=!_&&y+g<v.bottom?v.bottom:innerHeight-g,P=Math.max(g,Math.min(x-T,A-y));t.style.left=Math.round(w)+"px",t.style.top=Math.round(P)+"px",t.style.transformOrigin=(_?"0px":Math.round(p.left+p.width/2-w)+"px")+" "+Math.round(x-P)+"px"}function c(p=!1){if(!s)return;let{anchor:v}=s;s=null,o=-1,cancelAnimationFrame(a),v.setAttribute("aria-expanded","false"),v.removeAttribute("aria-activedescendant"),t.hidden=!0,r=[],n.replaceChildren(),p?v.focus({preventScroll:!0}):document.activeElement===v&&v.blur(),e()}function u(p,v){if(!s)return;o>=0&&r[o].classList.remove("marked"),o=(p+r.length)%r.length;let g=r[o];if(v){g.classList.add("marked");let m=g.offsetTop;m<n.scrollTop&&(n.scrollTop=m),m+g.offsetHeight>n.scrollTop+n.clientHeight&&(n.scrollTop=m+g.offsetHeight-n.clientHeight)}s.anchor.setAttribute("aria-activedescendant",g.id),e()}function f(p,v){if(!s)return;let{choose:g,items:m,selected:y}=s;c(v),p!==y&&g(m[p][0])}function h(p,v,g,m,y){if(s?.anchor===p){c(y);return}c();let _=Math.max(0,g.findIndex(([T])=>String(T)===p.dataset.value));s={anchor:p,selected:_,items:g,choose:m},n.setAttribute("aria-label",v),p.setAttribute("aria-expanded","true"),r=g.map(([T,A],P)=>{let b=document.createElement("div");return b.setAttribute("role","option"),b.id="choice-"+P,b.dataset.value=T,b.setAttribute("aria-selected",String(P===_)),b.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3.6 10.5 4.2 4.3L16.6 5"/></svg>',b.append(document.createTextNode(A)),b.addEventListener("click",()=>f(P,!1)),b.addEventListener("pointermove",S=>{S.pointerType==="mouse"&&P!==o&&u(P,!1)}),n.append(b),b}),t.hidden=!1,n.scrollTop=0,u(_,!0),y||r[_].classList.remove("marked"),l();let x=performance.now()+430;function w(){l(),s&&performance.now()<x&&(a=requestAnimationFrame(w))}a=requestAnimationFrame(w)}function d(p,v,g,m){let y=document.createElement("button");return y.type="button",y.className="choice",y.dataset.pref=v,y.setAttribute("role","combobox"),y.setAttribute("aria-label",p),y.setAttribute("aria-haspopup","listbox"),y.setAttribute("aria-expanded","false"),y.setAttribute("aria-controls",n.id),y.innerHTML='<span></span><svg viewBox="0 0 14 18" aria-hidden="true"><path d="m3.3 6.3 3.7-3.6 3.7 3.6M3.3 11.7l3.7 3.6 3.7-3.6"/></svg>',y.addEventListener("click",_=>h(y,p,g,m,_.detail===0)),y.addEventListener("keydown",_=>{!s&&["ArrowDown","ArrowUp","Home","End"].includes(_.key)&&(_.preventDefault(),_.stopPropagation(),h(y,p,g,m,!0),(_.key==="Home"||_.key==="End")&&u(_.key==="Home"?0:g.length-1,!0))}),y}return document.addEventListener("keydown",p=>{if(!(!s||p.metaKey||p.ctrlKey)){if(p.key==="Tab"){c(!0);return}switch(p.stopPropagation(),p.preventDefault(),p.key){case"Escape":c(!0);break;case"Enter":case" ":p.repeat||f(o,!0);break;case"ArrowUp":case"ArrowLeft":u(o-1,!0);break;case"ArrowDown":case"ArrowRight":u(o+1,!0);break;case"Home":u(0,!0);break;case"End":u(r.length-1,!0);break;default:{let v=s.items.findIndex(([,g])=>g.startsWith(p.key));v>=0&&u(v,!0)}}}},!0),document.addEventListener("pointerdown",p=>{!s||t.contains(p.target)||s.anchor.contains(p.target)||(c(),p.target.tagName==="CANVAS"&&(p.preventDefault(),p.stopPropagation()))},!0),n.addEventListener("pointerdown",e),n.addEventListener("pointermove",e),n.addEventListener("scroll",e,{passive:!0}),i.addEventListener("scroll",()=>{if(!s)return;let p=i.getBoundingClientRect(),v=s.anchor.getBoundingClientRect();v.bottom<=p.top||v.top>=p.bottom?c():l()},{passive:!0}),window.addEventListener("resize",l),window.addEventListener("blur",()=>c()),{control:d,close:c,get open(){return!!s}}}var Tr={boats:4,pairs:5,fish:24},fc={boats:1,pairs:2,fish:9,boatMode:"roam",duckMode:"together",fishMode:"follow",interval:0,monks:!1,monkMode:"wander",cranes:"rare",meeting:"rare"},Zl={boatMode:[["roam","巡游"],["slow","缓行"],["moor","停泊"]],duckMode:[["together","相随"],["dive","觅食"],["circle","嬉水"]],fishMode:[["follow","点水聚拢"],["shoal","成群"],["free","自在游"]],monkMode:[["wander","随性漫游"],["tea","亭中品茶"],["watch","临水观景"]],cranes:[["rare","偶尔"],["often","常见"],["off","关闭"]],meeting:[["rare","偶遇"],["often","常见"],["off","关闭"]],interval:[[0,"手动"],[15,"15 秒"],[30,"30 秒"],[60,"1 分钟"],[180,"3 分钟"],[300,"5 分钟"],[900,"15 分钟"]]};function xf(i,e){return i in Tr?Math.max(0,Math.min(Tr[i],Math.round(+e||0))):i==="monks"?e===!0:Zl[i]?.find(([t])=>String(t)===String(e))?.[0]??fc[i]}var yf="yunting.landscapes.2";function _f(){let i;try{i=JSON.parse(localStorage.getItem(yf))}catch{}let e=[!1,!0].map((n,s)=>{let r={...fc,pairs:n?2:1};for(let o in fc)i?.[s]?.[o]!=null&&(r[o]=xf(o,i[s][o]));return r});function t(n,s,r){if(!Object.hasOwn(fc,s))return;let o=e[+n];o[s]=xf(s,r);try{localStorage.setItem(yf,JSON.stringify(e))}catch{}}return{set:t,get:n=>e[+n]}}function bf(i,e){let t=null,n={boats:"游船",pairs:"鸳鸯",fish:"锦鲤"},s={boats:"艘",pairs:"对",fish:"尾"},r={boatMode:"游船活动",duckMode:"鸳鸯活动",fishMode:"锦鲤活动",monkMode:"一僧一道活动",cranes:"鹤群飞过频率",meeting:"断桥相会频率",interval:"自动轮换间隔"},o=[];function a(g,m="",y=""){let _=document.createElement(g);return _.className=m,_.textContent=y,_}function l(g,m,y,_=""){let x=a("button",_,m);return x.setAttribute("aria-label",g),x.title=g,x.addEventListener("click",y),x}let c=vf(i,e.activity);function u(g){let m=c.control(r[g],g,Zl[g],y=>f(g,y));return o.push(y=>{let _=Zl[g].find(([x])=>x===y[g])[1];m.dataset.value=y[g],m.firstElementChild.textContent=_}),m}function f(g,m){e.change(g,m),h()}function h(){for(let g of o)g(e.prefs())}function d(g,m=""){let y=a("div","setting "+m);return y.append(a("span","settingName",g)),i.append(y),y}function p(g,m){let y=d(n[g]),_=a("div","stepper"),x=l("减少"+n[g],"−",()=>f(g,e.prefs()[g]-1)),w=l("增加"+n[g],"+",()=>f(g,e.prefs()[g]+1)),T=a("output");T.dataset.count=g,T.setAttribute("aria-live","polite"),x.dataset.minus=g,w.dataset.plus=g,_.append(x,T,w);let A=u(m);y.append(_,A),o.push(P=>{T.textContent=P[g]+" "+s[g],x.disabled=P[g]<=0,w.disabled=P[g]>=Tr[g],A.disabled=!P[g]})}function v(g){if(g===t){h();return}c.close(),t=g,i.replaceChildren(),o.length=0;let m=a("header","settingHeader");m.append(a("b","",t?"西湖断桥":"湖心亭"));let y=l("收起设置","×",e.dismiss,"dismiss");if(m.append(y),i.append(m),d(t?"自动轮换天气":"自动轮换时段","timing").append(u("interval")),i.append(a("div","ruler")),p("boats","boatMode"),p("pairs","duckMode"),p("fish","fishMode"),i.append(a("div","ruler")),!t){let w=d("一僧一道","cameo"),T=l("一僧一道","",()=>f("monks",!e.prefs().monks),"switch");T.id="monks",T.setAttribute("role","switch");let A=u("monkMode");w.append(T,A),o.push(P=>{T.setAttribute("aria-checked",String(P.monks)),A.disabled=!P.monks})}let _=d(t?"断桥相会":"仙鹤过境","cameo"),x=l(t?"即刻看相会":"唤来鹤群",t?"看相会":"唤鹤",()=>{e.cue(),e.dismiss()},"playEvent");x.id="encounter",_.append(x,u(t?"meeting":"cranes")),i.scrollTop=0,h()}return v.picker=c,v}var Mf={yaw:-.886,pitch:.2858,r:22,focus:[-1.467,1.476,0]},gi=C(73.113,13.608,-204.433),Sf=.68786,wf=C(.77454789,0,-.63251527),Tf=C(.63251527,0,.77454789),dc=C(1.0133,.4563,-.1951).normalize(),zv=1.145,Bt=-8.46,kt=10.36,ks=1.425,ho=1.283,Bi=12,pc=13,ki=14,Jl=15,Ar=1.099,Er=[[-4.295,-Ar,1.54],[-4.295,Ar,1.41],[4.271,-Ar,1.491],[4.271,Ar,1.329]],ln=class extends At{constructor(e,t){super(e,t,!0,512)}};function Qt(i){return .676+.934*Yt(-(((i-.21)/(i<.21?3.923:4.516))**2))}var Ov=i=>.021+ho*Math.sqrt(_t(0,1-(i/ks)**2));function qn(i,e=1){if(i<=Bt){let t=Bt-i;return 1.36+(e>0?4.669:8.11)*(1-Yt(-t*.611))+(.23*Q(.93*i)+.379*Ye(i*.967,e*3.42))*oe(0,2,t)}return i>=kt?1.172+oe(0,.78,i-kt)*(1.857+.207*e+.151*Ye(i*.36,3.48*e)):zv}function gn(i,e){let t=qn(i,Math.sign(e)),n=t-je(e);if(i<Bt)return n<-.3?-.45:-.213+(.683+oe(1.087,2.367,je(e))*(.116+.437*Zt(i*.713,e*.76)+.182*Ye(i*2.14,e*2.089))+.213)*oe(-.22,1.031,n);if(i>kt){if(n<-.15)return-.32;let s=oe(1.025,1.527,je(e)),r=.15+.234*Ye(i*.84,e*.87)+.048*Zt(i*3,e*3,3);return .615+s*r*oe(.11,.586,n)}return n>-.02?Qt(i):-.394}function mc(i,e){return i>-1.428&&i<1.428?Math.max(-je(i-1.428),-je(i+1.428)):qn(i,Math.sign(e))-je(e)}function Af(i,e,t){return je(i)<1.23&&je(e)<1.198&&t<Ov(i)-.13?.07:i<-31.5?1.04+oe(-31,-49,i):i>62.7?1.18+oe(62.7,79,i):gn(i,e)}var Bv=`
 uniform vec4 uSwim[24];
 uniform vec4 uLife[24];
 uniform float uTime;
 attribute vec3 aTint;
 attribute vec4 aBud;
 attribute vec2 aUV;
 varying vec3 vBody,vColor,vNorm;
 varying vec2 vUv;
 varying float vAge,vIndex;
 void main(){
  int i=int(aBud.w+.5);
  vec4 state=uSwim[i],life=uLife[i];
  vBody=position;
  vColor=aTint;
  vIndex=float(i);
  vAge=life.y;
  vUv=aUV;
  float t=clamp(.55-position.z,0.,1.5);
  float phase=uTime*life.z+vIndex*2.34-t*4.84;
  float wave=(.011+.123*t*t)*sin(phase);
  float turn=life.w;
  vec3 p=position;
  p.x+=wave+t*t*turn;
  p.y+=.012*sin(phase*1.31);
  mat2 yaw=mat2(cos(state.w),-sin(state.w),sin(state.w),cos(state.w));
  p.xz=yaw*p.xz;
  vNorm=normal;
  vNorm.xz=yaw*vNorm.xz;
  gl_Position=projectionMatrix*viewMatrix*vec4(state.xyz+p*life.x,1.);
 }
`,kv=`
 uniform sampler2D uNoise;
 uniform float uNight;
 varying vec3 vBody,vColor,vNorm;
 varying vec2 vUv;
 varying float vAge,vIndex;
 void main(){
  vec3 q=vBody;
  vec2 uv=q.xz+vIndex*vec2(.3185,1.23);
  vec3 c=vColor;
  float n=texture2D(uNoise,uv*.814).x;
  float mottling=texture2D(uNoise,uv*.75).g;
  float band=smoothstep(.483,.527,n*.81+.159*mottling+.116*sin(q.z*26.));
  if(c.r>.891&&c.g>.826){
   float strain=mod(vIndex,9.);
   float ink=smoothstep(.593,.68,mottling+.137*cos(14.*q.z+vIndex));
   vec3 vermilion=vec3(1.,.23,.058),pearl=vec3(1.,.958,.89);
   vec3 black=vec3(.083,.118,.147),gold=vec3(1.,.751,.134);
   // Kohaku, Yamabuki, Tancho, Asagi and calico-like pattern families.
   c=mix(pearl,vermilion,band);
   if(strain<1.)c=mix(pearl,vermilion,smoothstep(.35,.571,n+.122*cos(21.*q.z)));
   else if(strain<2.)c=mix(vec3(1.,.537,.047),vec3(1.,.894,.254),n);
   else if(strain<3.)c=mix(mix(pearl,black,ink),vermilion,band);
   else if(strain<4.)c=mix(pearl,vermilion,1.-smoothstep(.06,.085,length(vec2(q.x,q.z-.326))));
   else if(strain<5.)c=mix(vec3(.296,.535,.759),vec3(.952,.407,.179),smoothstep(.068,.102,abs(q.x)));
   else if(strain<6.)c=mix(black,pearl,1.-band);
   else if(strain<7.)c=mix(vermilion,gold,.118+.268*ink);
   else if(strain<8.)c=mix(black,gold,.36*ink+.64*band);
   else c=mix(pearl,vec3(.995,.678,.331),band*.39);
   float scales=.5+.5*cos(217.*q.z+2.26*sin(137.*q.x));
   c*=.78+.174*scales+.061*mottling;
  }
  float l=clamp(.462+.628*dot(vNorm,normalize(vec3(.234,1.,-.41))),.18,1.);
  c=c*c*l;
  c=mix(c,vec3(.047,.156,.163),.177);
  c*=mix(vec3(1.,.952,.869),vec3(.554,.787,.825),uNight);
  gl_FragColor=vec4(c*vAge,vAge);
 }
`;function Vv(i,e){let t=ce(16378053),n=ce([14980150,15185210,13343107,14206124,13013375,7565942,16738611,11896646,15189651][e%9]);i.bud(C(),0,0,e);let s=[[.52,.022,.021,.006],[.479,.064,.056,.011],[.411,.09,.074,.008],[.313,.112,.086,.004],[.232,.12,.093,0],[.148,.124,.098,0],[.043,.112,.093,0],[-.073,.094,.076,-.002],[-.169,.066,.063,.002],[-.244,.051,.05,.005],[-.317,.034,.038,.01],[-.4,.025,.033,.009]],r=16;for(let o=0;o<s.length;o++){let[a,l,c,u]=s[o],f=i.len;for(let h=0;h<r;h++){let d=h*bt/r,p=C(ge(d)*l,u+Q(d)*c,a);if(i.point(p,C(ge(d),Q(d),o<2?.36:0).normalize(),t,0,h/r,o/s.length),o){let v=f+h,g=f+(h+1)%r;i.quad(v-r,v,g,g-r)}}}for(let o of[-1,1]){ct(i,C(.073*o,.041,.403),.016,.012,.015,ce(2761754),7,4),ct(i,C(.077*o,.048,.408),.007,.006,.006,ce(15848854),6,3),ut(i,[C(.04*o,-.008,.49),C(.083*o,-.02,.509),C(.108*o,-.036,.456)],[.004,.0025,.001],n,4);let a=null,l=C(0,.002,-.285);for(let c=0;c<=12;c++){let u=c/12,f=C(o*(.204*u-.034*u*u),.016*Q(u*He),-.554-.136*u+.028*Q(u*bt));a&&i.face(l,a,f,null,Te(n,c%2?.91:.75)),a=f}for(let c of[0,.293]){let u=c===0?1:.587,f=C(o*.069,-.019,.214-c),h=null;for(let d=0;d<=10;d++){let p=d/10,v=te(f,u*o*(.108+.119*Q(He*p)),-u*(.047+.036*ge(He*p)),u*(-.157-.125*ge(He*p)));h&&i.face(f,h,v,null,Te(n,d%2?.864:1.02)),h=v}}}i.face(C(0,.075,.16),C(.006,.14,.072),C(.023,.093,-.23),C(0,.037,-.253),n)}function Ef(i){let e=new ts,t=Array.from({length:Tr.fish},()=>new mt),n=t.map(()=>new mt),s={uSwim:{value:t},uLife:{value:n},uNoise:i.uNoise,uNight:i.uNight,uTime:i.uTime},r=new xt({vertexShader:Bv,fragmentShader:kv,uniforms:s,side:Rt}),o=new At("锦鲤",9200,!1),a=[0];for(let m=0;m<Tr.fish;m++)Vv(o,m),a.push(o.ni);let l=o.finish(r);e.add(l);let c={time:-100,x:0,z:0,scale:1};function u(m,y){c.time=i.uTime.value,c.x=m.x,c.z=m.z,c.scale=Ue(y/33,.673,1.97)}let f=9,h="follow",d=!0;function p(m){(f!==m.fish||h!==m.fishMode)&&(d=!0,c.time=-100),f=m.fish,h=m.fishMode,l.geometry.setDrawRange(0,a[f])}function v(){if(d=!1,!f)return!1;let m=i.uWest.value>0,y=m?mc:Fi,_=i.uTime.value,x=_-c.time,w=oe(3.36,5.12,i.uGrow.value),T=h==="shoal",A=h==="follow",P=m?[[-3.56,5.176,2.18,.879],[2.61,-4.61,3.48,1.26],[3.739,5.226,2.159,1.431],[-6.63,-6.567,1.761,1.056]]:[[-.617,4.69,1.263,.498],[1.47,-6.438,2.17,.529],[-6.128,5.476,1.374,.53],[6.578,4.841,1.742,.574]];for(let b=0;b<f;b++){let X=function(ee){let se=(_+ee)*O+z,xe=T?Math.sqrt(b)*.225:.104,ue=L+ge(se)*E+xe*ge(2.4*b+se*.84),Fe=N+D*Q(se*1.023+.181*Q(se))+xe*Q(2.4*b+se*.84),Xe=-.087-.044*(1+Q(se*.871+3.425*b));return C(ue,Xe,Fe)},V=function(ee){let se=F+ee,xe=c.scale,ue=b*2.3999+(b%2?1:-1)*(.546*se+.39*Q(.941*se)),Fe=(.27+.154*Math.sqrt(b)+1.046*(1-oe(-.1,2,se))+2.18*oe(5,8.5,se))*xe;return C(c.x+ge(ue)*Fe,-.093-.081*(1+Q(.992*se+b)),c.z+Q(ue)*Fe*.796)},S=T?0:Math.floor(b/5)%P.length,[L,N,E,D]=P[S],F=x-.108*(b%11),B=(m?.471:.416)*(.793+.348*(.5+.5*ge(1.681*b))),z=T?.029*b:b*2.396,O=T?.348:.26+.159*(.5+.5*Q(b*4.714)),W=A&&b<12&&F>.366&&F<7.65,$=W?V:X,re=$(0),Se=$(.079).sub(re),Ae=Math.atan2(Se.x,Se.z),J=.69+.221*Q(b+_*.66);A&&b<12&&(W?J=oe(.365,1.11,F)*(1-oe(6.283,7.65,F)):J*=F<1?1-oe(0,.366,F):oe(7.65,8.561,F)),J*=1-oe(-.611,-.021,y(re.x,re.z)),m&&(J*=1-i.uCover.value*(W?.243:.622)),t[b].set(re.x,re.y,re.z,Ae),n[b].set(B*(W?Ue(c.scale,1,1.42):1),J*w,4.49+.76*Q(b*1.341),.048*Q(.749*_+2.33*b))}return w>.001}function g(){c.time=-100,d=!0}return{stage:e,update:v,call:u,reset:g,configure:p,get dirty(){return d}}}var fo=`
uniform float uFlow;
const mat2 alongShore=mat2(.632515,-.774548,.774548,.632515);
vec3 windSwell(vec2 p,float rain,float snow){
vec2 uv=alongShore*p;
vec4 kx=vec4(.856,-1.407,1.851,3.248);
vec4 kz=vec4(1.263,2.297,3.546,1.223);
vec4 angle=uv.x*kx+uv.y*kz-vec4(.826,.985,1.746,1.181)*uFlow+vec4(.2,1.63,2.78,4.19);
vec4 amplitude=vec4(.0068,.0029,.0022,.0017)*(1.+.96*rain-.62*snow);
vec4 tangent=amplitude*cos(angle);
vec2 slope=vec2(dot(kx,tangent),dot(kz,tangent));
return vec3(dot(sin(angle),amplitude),transpose(alongShore)*slope);
}
`;var $l=`uniform vec4 uTrails[14];
void wakes(vec2 p,float t,inout vec2 slope,inout float glint){
for(int i=0;i<14;i++){
vec4 q=uTrails[i];
if(abs(q.w)<.001)continue;
bool boat=q.w<0.;
vec2 delta=p-q.xy;
float r2=dot(delta,delta);
if(r2>(boat?26.:2.94))continue;
float ct=cos(q.z),st=sin(q.z);
delta=mat2(ct,st,-st,ct)*delta;
float span=(boat?.752:.095)-delta.y;
float side=abs(delta.x);
float arm=side-(boat?.146:.054)-span*(boat?.262:.311);
float wobble=.015*sin(10.*span-t*2.32+float(i))+.016*sin(26.*side+4.*span);
float len=arm+wobble;
float f=exp(-(boat?8.681:83.)*len*len-(boat?.527:2.683)*max(0.,span))*smoothstep(0.,boat?.789:.154,span);
float crest=f*sin(len*(boat?31.:79.))*abs(q.w);
float ring=sin(sqrt(r2)*52.-t*4.7)*exp(-r2*12.)*.116*float(!boat);
glint+=max(0.,crest+ring)*.413;
vec2 axis=mat2(ct,-st,st,ct)*vec2(sign(delta.x),.38);
slope+=(crest+ring)*axis*(boat?.041:.027);
}
}
`;var gc=`uniform highp sampler2D uJoints;
varying float vLife;
attribute vec3 aTint;
attribute vec3 aRoot;
attribute vec4 aBud;
attribute vec2 aUV;
uniform float uTime,uGrow,uNight,uWest,uCover,uMooring;
uniform vec2 uWeather;
uniform vec3 uBank;
uniform float uPlanted[6];
uniform vec4 uTouch,uFleet[4],uBobs[4];
uniform float uRowing;
mat2 rotatePair(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
centroid varying vec3 vPos,vNormal,vTint;
centroid varying vec2 vUv;
centroid varying float vKind;
void main(){
float kind=aBud.w;
vLife=1.;
if(kind<-.5){
int id=int(-kind-.5);
mat4 matrix=mat4(texelFetch(uJoints,ivec2(0,id),0),
texelFetch(uJoints,ivec2(1,id),0),texelFetch(uJoints,ivec2(2,id),0),
texelFetch(uJoints,ivec2(3,id),0));
vLife=matrix[0].w;
if(vLife<=.0001){gl_Position=vec4(0.,0.,-2.,1.);return;}
mat3 basis=mat3(matrix);
vPos=basis*position+matrix[3].xyz;
if(uWest>.5&&vPos.y<.36)vPos.y+=windSwell(matrix[3].xz,uWeather.x,uWeather.y).x;
vec3 weights=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
vNormal=normalize(basis*(normal/max(weights,vec3(.00000001))));
vTint=aTint;vUv=aUV;vKind=kind;
gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
return;
}
bool mooring=kind>=512.;
if(mooring)kind-=512.;
bool skiff=kind>=128.;
bool oar=kind>=256.;
int slotBoat=0;
if(skiff){
kind-=oar?256.:128.;
slotBoat=int(kind/16.);
kind-=16.*float(slotBoat);
}
float clock=uGrow;
if(kind>15.5){
int slot=int(floor(kind/16.));
kind-=16.*float(slot);
clock=uTime-uPlanted[slot-1];
}
float scale=mix(1./2048.,1./512.,uWest);
vec3 root=aRoot*scale;
vec3 rest=position*scale;
vec4 bud=aBud*vec4(1./2048.,1./8192.,1./8192.,1.);
float age=clock-bud.x;
float f=(clock>7.84||bud.y==0.)?1.:smoothstep(0.,bud.y,age);
float frost=max(uCover,.62*uWeather.y);
if(frost>0.){
if(kind==3.){
float clump=.5+.25*sin(root.x*7.63+root.y*3.816)+.25*cos(root.z*8.32-root.x*2.943);
float remain=.174+.459*smoothstep(.414,.927,clump);
f*=mix(1.,remain,smoothstep(.09,.91,frost));
}
if(kind==5.||kind==6.)f*=1.-smoothstep(.08,.772,frost);
if(kind==4.)f*=1.-.78*frost;
if(kind==2.)rest.y+=.013*frost*max(0.,normal.y/16384.);
}
vec3 p=mix(root,rest,f);
if(kind==7.||kind==9.||kind==10.){
p.xz=mix(root.xz,rest.xz,smoothstep(0.,.63,f));
}
if(kind==5.){
vec3 offset=rest-root;
p.y+=.59*length(offset.xz)*sin(3.141593*f);
p.xz=mix(root.xz,rest.xz,f*f*(2.-f));
}
float flex=bud.z;
if(flex>0.){
float t=uTime;
float a=dot(p.xz,vec2(1.7,-.92))+.53*p.y;
float gust=sin(a-1.69*t)+.47*sin(a*2.37-3.03*t)+.23*cos(5.31*t+a*4.23);
float intensity= .59+.36*sin(.74*t-.79*p.z+p.x*.81);
vec3 breeze=vec3(.034*gust,-.011*abs(gust),.017*cos(a*1.32-1.82*t));
vec2 delta=p.xz-uTouch.xz;
float dist=length(delta);
float wave=(dist-2.85*(t-uTouch.w));
float blow=exp(-1.8*wave*wave-.47*dist)*.204;
breeze*=intensity*(1.+.58*uWeather.x-.67*frost);
if(t-uTouch.w<6.)breeze+=vec3(delta.x,-.38,delta.y)*blow/(dist+.16);
p+=breeze*flex*f;
}
if(kind==6.){
vec2 d=p.xz-uTouch.xz;
float ripple=length(d)-(uTime-uTouch.w)*1.79;
p.y+=.016*f*sin(ripple*17.)*exp(-7.*ripple*ripple-.83*length(d));
p.y+=f*.004*sin(uTime*1.36+root.z*4.3+root.x*1.4);
}
#ifdef BANK
p.x*=uBank.y;
p.z+=uBank.x;
p.y*=uBank.z;
#endif
vNormal=normal/16384.;
if(skiff){
vec4 uVessel=uFleet[slotBoat],uSkiff=uBobs[slotBoat];
float oarTime=uRowing+float(slotBoat)*3.041;
if(oar){
vec3 fulcrum=vec3(-.215,.28,-.96);
mat2 sweep=rotatePair(.374*sin(3.68*oarTime));
mat2 lift=rotatePair(-.115+.162*cos(3.68*oarTime));
p-=fulcrum;
p.xz=sweep*p.xz;p.yz=lift*p.yz;
vNormal.xz=sweep*vNormal.xz;vNormal.yz=lift*vNormal.yz;
p+=fulcrum;
}
mat2 pitch=rotatePair(uSkiff.x),roll=rotatePair(uSkiff.z),az=rotatePair(uVessel.z);
p*=uSkiff.w;
p.yz=pitch*p.yz;p.xy=roll*p.xy;p.xz=az*p.xz+uVessel.xy;
p.y+=uSkiff.y;
vNormal.yz=pitch*vNormal.yz;vNormal.xy=roll*vNormal.xy;vNormal.xz=az*vNormal.xz;
}
if(mooring)p.y-=.196*(1.-uMooring);
if(uWest>.5&&(kind==6.||kind==5.&&root.y<.132||mooring)){
vec3 wave=windSwell(root.xz,uWeather.x,uWeather.y);
p.y+=wave.x*f;
if(!mooring){
p.xz+=wave.yz*.422*f;
p.y+=dot(wave.yz,p.xz-root.xz);
}
}
if(skiff&&uWest>.5)p.y+=windSwell(uFleet[slotBoat].xy,uWeather.x,uWeather.y).x;
vPos=p;
vTint=aTint/8192.;
vKind=kind;
vUv=aUV/vec2(2048.,kind==1.?256.:2048.);
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`;var vi=`uniform highp sampler2DShadow uSunMap;
uniform mat4 uSunMatrix;
uniform vec3 uSun;
uniform float uPixel;
float shadow(vec3 p,vec3 n){
vec3 c=(uSunMatrix*vec4(p+.0138*n+.0053*uSun,1.)).xyz*.5+.5;
if(max(abs(c.x-.5),abs(c.y-.5))>.497||c.z>=.999)return 1.;
vec2 a=vec2(uPixel,0.);
float s=texture(uSunMap,c)*.25;
s+=.1875*texture(uSunMap,c+vec3(a.x,.42*a.x,0.));
s+=.1875*texture(uSunMap,c+vec3(-a.x,-.42*a.x,0.));
s+=.1875*texture(uSunMap,c+vec3(.42*a.x,-a.x,0.));
s+=.1875*texture(uSunMap,c+vec3(-.42*a.x,a.x,0.));
return s;
}
`;var vc=`uniform sampler2D uNoise,uLand;
uniform float uTime,uNight,uGrow,uReflecting;
uniform vec3 uBank;
uniform vec3 uLamp,uAutumnRoot;
uniform float uAutumn;
centroid varying vec3 vPos,vNormal,vTint;
centroid varying vec2 vUv;
centroid varying float vKind;
float sq(float x){return x*x;}
vec3 sq(vec3 x){return x*x;}
float sat(float a){return clamp(a,0.,1.);}
vec3 unit(vec3 v){return v*inversesqrt(max(.000001,dot(v,v)));}
vec4 mineral(vec3 p,vec3 n,float scale){
vec3 w=n*n;w*=w;w/=max(.01,w.x+w.y+w.z);
vec3 uv=p*scale;
uv.y+=.184*uv.x+.13*uv.z;
return texture2D(uNoise,uv.zy)*w.x+texture2D(uNoise,uv.xz)*w.y+texture2D(uNoise,uv.xy)*w.z;
}
float pool(vec2 point,vec2 center,vec2 extent){
vec2 p=(point-center)/extent;
return exp(-dot(p,p));
}
float canopy(vec3 p){
vec2 q=p.xz-uSun.xz*(p.y/uSun.y);
vec4 n=texture2D(uNoise,q*.143+vec2(.00116*uTime,.007));
vec2 d=q+.369*(n.rg-.5);
float west=pool(d,vec2(-8.998,1.113),vec2(2.08,2.603));
float east=pool(d,vec2(2.727,3.149),vec2(1.271,1.561));
float near=pool(d,vec2(3.047,6.082),vec2(1.961,1.074));
float side=pool(d,vec2(-6.334,4.601),vec2(1.389,1.513));
float peak=pool(d,vec2(-2.715,.159),vec2(2.396,.945));
float amount=max(max(west,.77*side),max(.61*peak,max(near,.929*east)));
amount*=(1.-smoothstep(1.73,3.186,p.y));
return 1.-.862*smoothstep(.189,.75,amount+.126*(n.g-.5));
}
#ifdef ISLAND_SOIL
void main(){
vec3 p=vPos;
if(p.y<-.0025) discard;
vec3 face=unit(vNormal);
vec2 q=p.xz+vec2(.11,-.08)*p.y;
vec4 lo=texture2D(uNoise,q*.416);
vec4 mid=texture2D(uNoise,q*1.389+.338);
vec4 grain=texture2D(uNoise,q*5.11+.546);
vec2 bump=(mid.gb-.5)*.301+(grain.rg-.5)*.137;
vec3 N=unit(face+vec3(bump.x,.012,bump.y));
float sand=sat(vUv.x);
float shore=sand*smoothstep(1.64,2.81,p.z)*(1.-smoothstep(.73,2.31,abs(p.x+1.441)));
float wet=(1.-smoothstep(.01,.144,p.y))*(1.-.676*shore);
float dust=clamp(.967+.28*(lo.g-.5)+.29*(mid.r-.5)+.235*(grain.g-.5)+.141*(mid.a-.5),.66,1.22);
vec3 col=min(vec3(.887,.794,.712),max(vec3(0.),vTint*dust+vec3(.049,.052,.064)*shore));
col*=mix(vec3(1.),vec3(.69,.686,.637),wet);
float clearSpot=pool(q,vec2(-.19,.74),vec2(2.036,1.062))*(1.-smoothstep(.86,1.44,p.y));
float dap=canopy(p);
float direct=clamp(shadow(p,face)*dap,0.,1.);
direct=mix(direct,1.,.237*clearSpot);
float diffuse=sat(.16+.84*dot(N,uSun));
float openSky=sat(.44+.56*N.y);
vec3 amb=mix(vec3(.064,.057,.061),vec3(.288,.334,.416),openSky)
+vec3(.286,.359,.24)*clearSpot+.072*shore;
vec3 V=unit(cameraPosition-p);
vec3 H=unit(V+uSun);
float glint=pow(sat(dot(N,H)),mix(23.,54.,wet))*(.015+.074*wet)*direct;
vec3 light=amb+vec3(1.526,1.397,1.29)*direct*diffuse;
vec3 albedo=col*col;
vec3 rgb=(albedo*light+vec3(1.,.912,.79)*glint)*(.73+.27*sand)*(.81+.19*smoothstep(0.,.53,p.y));
rgb*=mix(vec3(.433,.556,.856),vec3(1.),dap);
float dusk=smoothstep(.042,.479,uNight)*(1.-smoothstep(.567,.951,uNight));
rgb*=mix(vec3(1.),mix(vec3(.654,.419,.594),vec3(1.21,.586,.343),direct),dusk);
rgb+=dusk*vec3(.044,.019,.014)*(1.-direct*.91);
vec3 delta=p-uLamp;
vec3 night=albedo*vec3(.112,.223,.436)*(.16+.56*direct)*(.46+.43*openSky);
night+=sq(1./(1.+1.16*dot(delta,delta)))*vec3(4.1,1.74,.49)*(albedo+.046);
rgb=mix(rgb,night,smoothstep(.017,1.,uNight));
float lum=max(.001,dot(rgb,vec3(.299,.587,.114)));
float above=max(0.,lum-.293);
float bounded=min(lum,.293)+.173*above/(above+.173);
rgb=clamp(rgb*(bounded/lum),vec3(0.),vec3(.626,.485,.389));
float depth=mix(clamp(.01/gl_FragCoord.w,.001,.99),1.,uReflecting);
gl_FragColor=vec4(rgb,depth);
}
#else
vec3 roughen(vec3 p,vec3 N,float height){
vec3 A=dFdx(p),B=dFdy(p);
vec3 R=cross(B,N),S=cross(N,A);
float D=dot(A,R);
return unit(max(abs(D),.00000005)*N-sign(D)*(dFdx(height)*R+dFdy(height)*S));
}
void main(){
vec3 p=vPos;
if(p.y<-.0025)discard;
vec3 V=unit(cameraPosition-p);
vec3 N=unit(vNormal);
vec3 G=unit(cross(dFdx(p),dFdy(p)));
if(dot(G,N)<0.)G=-G;
int k=int(vKind+.5);
vec3 col=clamp(vTint,0.,1.42);
float rough=.64,shine=.0,ao=1.,trans=0.,glaze=.0,scatter=0.;
bool leaf=k==3||k==4||k==5||k==6||k==11;
float upness=sat(N.y*.5+.5);
float wet=1.-smoothstep(.01,.13,p.y);
vec3 emission=vec3(0.);
if(k==1||k==0||k==12){
vec3 q=p;
if(k==1)q.y+=vUv.y;
vec4 a=mineral(q,N,.416);
vec4 b=mineral(q+1.438,N,1.73);
vec4 grain=mineral(q*.92+vec3(2.5),N,6.7);
vec4 d=mineral(q*vec3(1.,2.71,1.),N,.644);
float l=sin((q.y+.124*q.x+.3*q.z+ .181*a.x+.052*b.y)*36.);
float seam=pow(sat(1.-abs((a.x-.53)*9.+.48*(d.g-.5)+.47*l)),3.);
if(k==1){
N=unit(mix(N,G,.42));
float variation=.39*(a.r-.5)+.16*(d.g-.5)+.33*(b.b-.37)+.18*(b.x-.5)+.055*l-.116*seam+.264*(grain.g-.5)+.093*(grain.r-.5);
col=col*(1.084+variation)+vec3(.074,.076,.088)*(a.g-.34);
col*=mix(vec3(.996,.93,.883),vec3(.85,.902,.969),smoothstep(.21,.68,a.r+d.b*.31));
float vein=smoothstep(.74,.882,d.r+b.r*.362+.029*l);
float crack=smoothstep(.78,.891,abs(.5-b.b)+a.x*.57+.18*d.g)*smoothstep(.2,.81,grain.g);
col*=1.-.216*crack;
col+=.139*vein*vec3(1.,.989,.95);
float moss=smoothstep(.722,.909,a.x*.41+d.b*.517+b.x*.28+.166*N.y-vUv.x*.05);
col=mix(col,vec3(.141,.187,.055)+vec3(.239,.27,.083)*b.g,moss);
ao=.80+.17*sat(vUv.x*.5+.5)+.061*N.y-.11*seam;
shine=.147+.35*wet;rough=.39-.21*wet;
N=roughen(p,N,.027*a.r+.0111*d.b+.0098*b.g+.0028*b.a+.0028*grain.g+.0031*grain.r-.0056*seam);
}else{
col*=.606+.26*a.g+.298*b.r+.246*d.b+.079*b.a+.238*grain.g;
float beach=smoothstep(.51,.91,vUv.x)*smoothstep(1.64,2.804,p.z)*(1.-smoothstep(.73,2.31,abs(p.x+1.441)));
col+=vec3(.098,.096,.109)*beach;
wet*=1.-.714*beach;
ao=.685+.28*vUv.x;rough=.69-.39*wet;shine=.07+.34*wet+.165*beach;
N=roughen(p,N,.009*a.g+.007*b.g+.004*b.a);
}
col*=mix(vec3(1.),vec3(.69,.678,.623),wet);
}else if(k==2){
vec4 a=texture2D(uNoise,vec2(vUv.x*1.79+vUv.y*.106,vUv.y*.761));
vec4 b=texture2D(uNoise,vec2(vUv.x*3.05+vUv.y*.13,vUv.y*.77));
vec4 c=texture2D(uNoise,vec2(vUv.x*4.37+vUv.y*.18,vUv.y*1.38)+a.rg*.067);
vec4 patina=texture2D(uNoise,vec2(vUv.x*10.416+vUv.y*.13,vUv.y*4.726)+c.rg*.167);
float ridge=smoothstep(.41,.62,c.g*.413+a.r*.373+b.r*.229+.058*patina.b);
float splits=pow(sat(1.-abs((b.r-.484)*11.3+.73*c.r)),3.);
col*=.48+.21*a.r+.292*b.g+.359*ridge+.192*c.b+.127*b.a-.181*splits+.224*patina.g;
col=mix(col,col*vec3(.74,1.1,.63),sat(N.y+.23-a.g));
N=roughen(p,N,.0118*a.r+.007*b.r+.0029*ridge-.0041*splits+.0061*c.r+.00293*patina.b+.0021*patina.g);
ao=.853;shine=.067;
}else if(leaf){
if(N.y<0.) N=-N;
N=unit(N+vec3(0.,k==4?.57:.13,0.));
if(k==3){
col*=1.+.086*pow(sat(1.-abs(vUv.x)),16.);
trans=.61;shine=.134;rough=.286;ao=.74+.205*sat(vUv.y);
scatter=.19;
}else if(k==4||k==11){
trans=.61;shine=.063;rough=.38;ao=mix(.36,1.,sat(vUv.y));
scatter=.126;
}else if(k==5){
trans=.638;shine=.061;rough=.33;scatter=.14;
}else{
vec4 a=texture2D(uNoise,p.xz*2.);
vec2 uv=vUv;
float edge=smoothstep(.73,1.,length(uv));
float veins=pow(.5+.5*cos(atan(uv.y,uv.x)*15.+1.32*(a.r-.5)),12.);
col*=.813+.25*a.r+.111*edge+.23*veins;
N=roughen(p,N,.00178*a.r);
trans=.25;shine=.33;rough=.19;ao=.818;
}
}else if(k==7){
vec3 grain=texture2D(uNoise,vec2((p.x+p.z*.723)*3.9,p.y*.341)).rgb;
float age=texture2D(uNoise,(p.xy+p.zy*.56)*2.31).g;
float wear=smoothstep(.66,.986,.43*age+.72*grain.b);
col*=.815+.207*grain.g+.127*age;
col=mix(col,vec3(.643,.373,.191),.294*wear);
N=roughen(p,N,.00067*grain.g+.00041*age);
shine=.112;rough=.32;ao=.886;
}else if(k==8){
float noise=texture2D(uNoise,(p.xz+p.y*.6)*.8).r;
col*=.81+.351*noise;
shine=.64;rough=.224;ao=.9;
glaze=.063;
}else if(k==9){
emission=vec3(1.,.362,.045)*(.119+smoothstep(.194,.91,uNight)*(6.8+.44*sin(3.14*uTime)+.18*cos(8.51*uTime)));
}else if(k==10){
shine=.43;rough=.22;
}
if(uAutumn>0.0001&&leaf){
vec4 speck=texture2D(uNoise,p.xz*.163+.074*p.y);
float dist=length(p-uAutumnRoot);
float wave=smoothstep(.0,.338,uAutumn*1.117-.062*dist+.137*(speck.r-.5));
if(k==3){
float elevation=(texture2D(uLand,p.xz/24.+.5).g*3.5-.6);
float leafage=smoothstep(.375,1.484,p.y-elevation);
float hue=sat(.272*speck.r+.572*speck.g+.239*speck.b+.146*sin(p.y*1.75+p.x*.66));
vec3 pigment=mix(vec3(.633,.153,.066),vec3(1.,.708,.146),smoothstep(.105,.807,hue));
pigment*=.131+dot(col,vec3(.366,.937,.303));
col=mix(col,pigment,wave*(.163+.837*leafage));
}else if(k==4||k==6||k==11){
col=mix(col,col*vec3(1.331,.892,.627),wave*(.741+.266*speck.g));
}
}
float occ=shadow(p,leaf?vec3(0.,.41,0.):G);
float dappling=canopy(p);
occ*=dappling;
float nl=dot(N,uSun);
float soft=sat(nl*.91+.113);
vec3 foliage=mix(vec3(1.),vec3(1.086,1.046,.743),sat(1.-nl));
vec3 irr=mix(vec3(soft),foliage*(abs(nl)*.55+.49),trans);
float sky=sat(.46+.54*N.y);
vec3 sunColor=vec3(2.982,2.749,2.631);
vec3 amb=mix(vec3(.075,.064,.054),vec3(.374,.457,.607),sky);
amb+=vec3(.044,.052,.025)*sat(-N.z+.27);
float fade=smoothstep(0.,.545,p.y);
float lowbank=smoothstep(-.93,1.07,p.z)*(1.-smoothstep(1.04,2.338,p.y));
float away=smoothstep(1.,2.,p.z);
float bounce=sat(.477+.419*cos(3.115*p.x+.873*p.z)+.251*sin(2.04*p.z-.86*p.x));
float clearing=pool(p.xz,vec2(-.192,.741),vec2(2.036,1.062))*(1.-smoothstep(.86,1.436,p.y));
if(leaf||k==0){
amb+=clearing*vec3(.57,.671,.447);
occ=mix(occ,1.,.297*clearing);
}
if(k==4||k==11){
float light=lowbank*(.47+.53*bounce);
amb+=vec3(.199,.228,.136)*light+.211*sky*vec3(.85,.886,.715);
col=mix(col,sqrt(max(col,vec3(.0)))*vec3(.731,.832,.614),light*.35);
}
if(k==1){
amb+=vec3(.081,.054,.052)*bounce;
float stair=1.-smoothstep(.281,.72,abs(length((p.xz-vec2(.076,.665))*vec2(1.,.87))-2.402));
float beam=stair*smoothstep(.594,1.567,p.x)*(1.-smoothstep(-.1,.48,p.z))*(1.-smoothstep(2.63,3.21,p.x));
amb+=vec3(.385,.383,.357)*beam*sky;
}
if(k==0){
amb+=vec3(.294,.322,.313)*smoothstep(2.15,2.81,p.z)*vUv.x;
}
if(k==2)amb+=vec3(.138,.135,.128);
if(k==3){
amb+=vec3(.119,.164,.084)*bounce*lowbank;
col*=vec3(.99,1.,1.054);
}
vec3 Vh=unit(V+uSun);
float specular=shine*pow(sat(dot(N,Vh)),mix(165.,6.,rough))*1.92;
float fres=pow(sat(1.-abs(dot(N,V))),3.);
float edge=pow(sat(-dot(uSun,V)),3.)*scatter*(.46+.98*fres);
vec3 albedo=col*col;
vec3 color=albedo*(amb*(.48+.52*ao)*(.79+.21*occ)+occ*sunColor*irr);
color+=sunColor*occ*(specular+edge*col+glaze*pow(sat(1.-dot(N,V)),4.));
color+=vec3(.068,.1,.145)*fres*shine*sky;
color*=ao*(.775+.225*fade);
if(k==4||k==11){
color+=vec3(.014,.023,.011)*ao*sky*lowbank*(.52+bounce*.58);
color+=vec3(.043,.051,.017)*clearing;
}
if(k==8){
vec3 light=normalize(vec3(-.751,1.12,.182));
float strip=pow(sat(dot(N,normalize(V+light))),29.);
color+=vec3(.446,.469,.561)*strip+.051*sat(N.y)*vec3(.667,.758,.831);
}
if(k==3){
float lift=smoothstep(3.6,5.65,p.y)*smoothstep(-1.,.4,N.y);
color+=albedo*lift*vec3(.56,.483,.32);
color+=.046*lift*vec3(.825,.811,.61);
}
if(k==7)color+=albedo*.173;
color*=mix(vec3(.433,.556,.856),vec3(1.),dappling);
if(k==3||k==4){
float rim=pow(sat(1.-abs(dot(N,V))),2.);
color+=vec3(.051,.048,.016)*rim*occ;
}
if(uNight>0.0001){
vec3 torches=p-uLamp;
float lt=sq(1./(1.+1.16*dot(torches,torches)));
float face=sat(.48-.55*dot(N,unit(torches)));
float facing=sat(dot(N,normalize(vec3(.25,.7,-.79))));
vec3 moon=vec3(.131,.257,.491)*(.166+.56*occ);
vec3 night=albedo*moon*(.38+facing+.22*sky)+occ*specular*vec3(.034,.084,.23);
night+=lt*vec3(5.55,2.37,.608)*(albedo+.046)*(.24+.76*face);
night+=vec3(.074,.158,.328)*(edge+fres*.059)*occ;
night+=vec3(.011,.032,.088)*occ*facing*sky*(.14+.634*shine);
night+=vec3(.008,.024,.049)*(leaf?.31:.17)*sky*occ;
float twilight=smoothstep(.042,.479,uNight)*(1.-smoothstep(.567,.951,uNight));
vec3 sunset=vec3(1.21,.586,.343)*occ+vec3(.654,.419,.594)*(1.-occ);
color*=mix(vec3(1.),sunset,twilight);
color+=twilight*vec3(.051,.018,.014)*(1.-occ*.91);
color=mix(color,night,smoothstep(.017,1.,uNight));
}
color+=emission;
#ifdef BANK
float shade=smoothstep(.34,.687,texture2D(uNoise,p.xz*.264).r);
float warm=.11+.48*shade;
color*=mix(warm,.019,smoothstep(9.12,11.34,p.z-uBank.x));
if(k==1)color*=2.65;
color+=vec3(.0008,.0017,.0036);
#endif
float haze=smoothstep(28.,62.,length(cameraPosition-p));
color=mix(color,vec3(.177,.241,.318)*(1.-uNight*.91),haze*.092);
float depth=mix(clamp(.01/gl_FragCoord.w,.001,.99),1.,uReflecting);
#ifdef BANK
depth=1.;
#endif
gl_FragColor=vec4(clamp(color,0.,7.),depth);
}
#endif
`;var Cf=`uniform sampler2D uNoise;
uniform vec2 uWeather;
uniform vec3 uLights[4];
uniform float uTime,uGrow,uReflecting,uCover;
uniform vec4 uTouch;
centroid varying vec3 vPos,vNormal,vTint;
centroid varying vec2 vUv;
centroid varying float vKind;
float sat(float v){return clamp(v,0.,1.);}
vec3 unit(vec3 a){return a*inversesqrt(max(1.e-10,dot(a,a)));}
vec3 perturb(vec3 p,vec3 n,float height){
vec3 dx=dFdx(p),dy=dFdy(p);
vec3 a=cross(dy,n),b=cross(n,dx);
float area=dot(dx,a);
return unit(max(abs(area),1.e-8)*n-sign(area)*(dFdx(height)*a+dFdy(height)*b));
}
vec4 noise3(vec3 uv,vec3 n){
vec3 w=n*n;w*=w;w/=max(.01,w.x+w.y+w.z);
return texture2D(uNoise,uv.xz)*w.y+texture2D(uNoise,uv.yz)*w.x+texture2D(uNoise,uv.xy)*w.z;
}
void main(){
vec3 p=vPos;
if(p.y<-.002)discard;
vec3 V=unit(cameraPosition-p);
vec3 n=unit(vNormal);
vec3 face=unit(cross(dFdx(p),dFdy(p)));
if(dot(face,V)<0.)face=-face;
int k=int(vKind+.5);
bool leaf=k>=3&&k<=5||k==11;
if(uReflecting<.5&&(k==2||k==3)){
float close=length(p-cameraPosition);
float keep=smoothstep(.51,1.86,close);
if(keep<.999&&texture2D(uNoise,p.xy*.062+p.z*.202).a>keep)discard;
}
if(!leaf&&dot(V,n)<0.)n=-n;
if(leaf&&n.y<0.)n=-n;
if(!leaf&&k!=0&&k!=1&&k!=2&&k!=15)n=face;
float rain=uWeather.x,snow=uWeather.y;
float storm=sat(rain+snow);
vec3 albedo=clamp(vTint,.0,1.51);
vec3 emit=vec3(0.);
float contact=1.,varnish=.023,gloss=39.,thin=0.,grain=.5,deposit=0.;
float moisture=(1.-smoothstep(.021,.319,p.y));
float spray=0.;
float corner=1.-smoothstep(1.01,1.36,abs(p.z));
float sand=smoothstep(-.37,.58,p.y);
if(k==12||k==13||k==14||k==1||k==0){
vec3 q=p+vec3(.471,3.11,.891);
if(k==12){q.x+=p.y*.137;q.y*=2.639;}
vec4 a=noise3(q*.563,n);
vec4 b=noise3(q*2.48,n);
vec4 c=noise3(q*10.146,n);
grain=a.g*.22+b.b*.63+c.r*.37;
float seam=pow(max(0.,1.-abs(.511-a.r+.04*(b.r-.5)+.043*(c.g-.5))*19.),4.);
float pits=smoothstep(.619,.814,c.r*.566+b.b*.334+c.b*.441);
if(k==12||k==1){
if(k==1)n=unit(mix(n,face,.326));
float layer=sin(79.*(p.y-.245*p.x+.016*a.g+.037*b.r));
float fibre=.45*a.r+.251*a.g+.256*b.b+.147*b.r+.32*c.g+.05*layer;
albedo*=.452+.736*fibre-.11*seam-.222*pits;
float moss=smoothstep(.527,.83,.287*a.r+.392*a.g+.36*b.r+.231*b.g-.147+moisture*.161+.084*n.y);
albedo=mix(albedo,vec3(.126,.18,.047)+.221*b.g*vec3(.827,.875,.283),moss*.817);
albedo*=mix(vec3(1.),vec3(.482,.544,.412),moisture);
contact=.847+.137*a.g-.24*moisture;
varnish=.033+.179*moisture+.097*rain;
n=perturb(p,n,.0167*a.r+.009*b.g+.00172*c.r+.0022*b.a-.003*seam+.00275*pits);
}else if(k==0){
albedo*=.719+.261*a.g+.248*c.g+.219*b.b;
contact=.72;
n=perturb(p,n,.0093*a.r+.006*b.g+.00164*c.r);
}else{
float fleck=dot(c.rgb,vec3(.34,.48,.28));
float temper=.166*a.g+.164*b.r+.203*b.b+.154*fleck+.064*c.g;
albedo*=.734+temper-.041*seam-.157*pits;
albedo=mix(albedo,albedo*vec3(.73,.812,.636),smoothstep(.636,.974,a.r*.91+.21*b.b));
varnish=(k==13?.031:.049)+rain*.139;
gloss=66.;
if(k==13){
float roadEdge=smoothstep(.617,.998,abs(p.z));
float variation=smoothstep(.511,.704,.486*a.r+.32*a.g+.218*b.r);
contact=1.-.253*roadEdge-.162*roadEdge*b.g-.077*variation;
spray=rain*smoothstep(.422,.758,.612*a.g+.386*b.b+.16*c.g);
varnish+=.224*spray;
}
n=perturb(p,n,.0049*a.r+.0024*b.g+.00091*c.r+.00069*c.a-.0016*pits);
}
}else if(k==2||k==7){
vec4 a=texture2D(uNoise,vUv*vec2(1.954,.411));
vec4 b=texture2D(uNoise,vUv*vec2(6.363,.939)+.081*a.rg);
float split=pow(max(0.,1.-abs(b.r-.539)*11.),4.);
albedo*=.47+.397*a.g+.452*b.r+.25*b.a-.279*split;
grain=b.r;
contact=.841;varnish=.044;
if(k==2){
albedo*=mix(vec3(.852,.784,.716),vec3(.736,.913,.415),.45*a.r+.5*sat(n.y));
n=perturb(p,n,.012*a.r+.0067*b.g-.0032*split);
}
}else if(leaf){
thin=.668;varnish=.066;gloss=36.;
n=unit(n+vec3(0.,k==4?.561:.215,0.));
contact=.673+.241*sat(vUv.y);
albedo*=vec3(.947,1.,1.057)*(1.+.08*pow(sat(1.-abs(vUv.x)),19.));
grain=.36+vUv.y*.201;
if(k==4||k==11){contact=.252+.73*sat(vUv.y);varnish=.031;}
if(k==5){contact=1.;thin=.72;}
}else if(k==9){
emit=vec3(1.,.52,.224)*(.151+1.06*rain+1.043*snow);
if(vTint.g<.28)emit=vec3(1.,.111,.032)*(.311+1.48*rain+1.87*snow);
albedo*=.596;
}else if(k==15||k==10){
vec4 patina=texture2D(uNoise,(p.xz+p.y*.434)*1.622);
albedo*=.764+.388*patina.r+.157*patina.g;
varnish=.428+.287*rain;gloss=68.;
}
float shade=shadow(p,leaf?vec3(0.,.36,0.):face);
float nl=dot(n,uSun);
float sky=sat(n.y*.5+.5);
vec3 halfVector=unit(V+uSun);
float fres=pow(sat(1.-abs(dot(n,V))),3.);
float thinSun=mix(sat(nl),abs(nl)*.598+.394,thin);
float back=pow(sat(-dot(uSun,V)),3.);
float shaft=shade*(1.-.92*rain-.613*snow);
float lamp=0.;
if(storm>.001){
for(int i=0;i<4;i++){
vec3 q=uLights[i]-p;
lamp+=pow(1./(1.+1.493*dot(q,q)),2.)*(.4+.6*sat(dot(n,unit(q))));
}
lamp*=smoothstep(2.49,3.49,uGrow)*storm;
}
float tunnel=(1.-smoothstep(1.12,1.582,abs(p.x)))*(1.-smoothstep(.217,1.213,abs(p.z)))*(1.-smoothstep(1.172,1.413,p.y));
if(k==12||k==14)contact*=1.-.749*tunnel;
if(uCover>.001){
vec4 mass=texture2D(uNoise,p.xz*.259+p.yy*.124);
float places=mass.r*.37+mass.g*.238+.287*grain;
float snowBed=smoothstep(.06,.576,n.y+.36*(places-.38));
if(k==3||k==4)snowBed=.317+.58*sat(n.y);
if(k==11)snowBed=.14+.87*smoothstep(.07,.617,n.y+.136*mass.g);
if(k==13){
float track=abs(p.z-.138*sin(p.x*.795)-.109*(mass.g-.5));
float thaw=1.-smoothstep(.125,.684,track+.236*(places-.443));
snowBed*=1.-thaw*(.47+.293*mass.g);
}
if(k==12&&p.y<.127)snowBed*=.1;
if(k==12&&abs(face.y)<.31)snowBed*=.52;
if(k==7)snowBed*=.67;
if(k==9)snowBed=0.;
deposit=smoothstep(.331,1.025,uCover*(.833*places+.991*snowBed+.041));
if(k==12)deposit*=.084+.223*smoothstep(.997,.9997,abs(face.y));
if(k==2)deposit=smoothstep(.17,.86,uCover*(.337+.58*max(n.y,0.)+.15*mass.g));
albedo=mix(albedo,vec3(.909,.958,1.)*(.918+.112*grain),deposit);
varnish=mix(varnish,.053,deposit);
}
albedo*=1.-rain*(leaf?.184:.286);
vec3 sun=mix(vec3(3.477,3.182,2.762),vec3(2.15,2.191,2.459),snow);
vec3 ambient=mix(vec3(.094,.113,.119),vec3(.384,.536,.714),sky);
if(leaf)ambient+=vec3(.08,.144,.074);
ambient=mix(ambient,mix(vec3(.153,.208,.257),vec3(.529,.631,.738),sky),storm);
ambient=mix(ambient,vec3(.137,.182,.297)+sky*vec3(.237,.263,.284),snow);
vec3 diffuse=albedo*albedo;
vec3 color=diffuse*(ambient*(.714+.286*contact)+sun*thinSun*shaft);
if(leaf){
vec3 rim=albedo*vec3(1.,.957,.446);
color+=rim*back*shaft*(.568+.726*fres);
color+=vec3(.022,.031,.012)*contact*(.5+back*.472)*(.864+.238*shade);
}
if(k==2)color+=vec3(.014,.009,.004)*(.24+.98*grain);
float spec=pow(sat(dot(n,halfVector)),gloss);
color+=sun*varnish*spec*shaft;
color+=varnish*(.16+.711*fres)*mix(vec3(.34,.49,.68),vec3(.631,.774,.872),storm)*sky;
color+=spray*vec3(.211,.245,.271)*(.428+fres*.98);
if(k==13)color=color*mix(vec3(.581,.523,.546),vec3(.792),storm)+vec3(.029,.023,.016)*(1.-storm);
if(k==13&&p.x< -8.7)color*=1.-.211*(1.-storm);
if(k==14)color*=mix(vec3(.975,.871,.872),vec3(.841),storm);
if(k==12){
float scatter=.271+.877*smoothstep(.31,.889,grain);
color+=vec3(.127,.093,.051)*contact*scatter*(1.-storm)+vec3(.007,.009,.016)*snow;
}
if(k==4)color*=1.-.419*(1.-storm);
if(k==0)color*=1.-.387*(1.-storm);
if(k==3){
float leafage=smoothstep(.064,.779,grain);
color*=mix(vec3(.838,.742,.619),vec3(.73,.744,.777),uCover);
color+=vec3(.023,.014,.011)*shade*(1.-storm)*leafage;
}
if(k==1)color*=vec3(1.033,.897,.841);
if(k==12)color*=mix(vec3(1.),vec3(.548,.678,.863),snow);
if(k==13){
color+=snow*vec3(.204,.187,.187)*(.547+.453*deposit);
if(uCover>.28){
float path=p.z+.112*sin(.962*p.x)+.027*cos(1.482*p.x);
vec2 footprint=vec2(fract(p.x*3.54)-.5,10.6*(path+.076*sign(fract(p.x*1.77)-.5)));
float trail=(1.-smoothstep(.17,.36,length(footprint)))*sat(.221+grain*.651);
color*=1.-.173*trail*uCover;
}
}
if(k==15)color+=vec3(.195,.196,.191)*sat(n.y+.11)*(.52+fres);
color*=contact;
color+=lamp*vec3(1.79,.813,.219)*(.231+diffuse)+emit;
float depth=length(cameraPosition-p);
float fog=1.-exp(-max(0.,depth-10.)*(.001156+rain*.00983+snow*.00323));
vec3 mist=mix(vec3(.154,.291,.454),vec3(.255,.352,.413),rain);
mist=mix(mist,vec3(.391,.524,.718),snow);
color=mix(color,mist,fog);
gl_FragColor=vec4(clamp(color,0.,6.),mix(min(.995,.01/gl_FragCoord.w),1.,uReflecting));
}
`;var Rf=`
uniform highp vec2 uWeather;
uniform highp float uCover,uReflecting;
centroid varying highp vec3 vPos,vNormal,vTint;
centroid varying highp vec2 vUv;
vec2 doubleAngle(vec2 z){
return vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y);
}
float rib(vec2 uv,float radius){
vec2 z=uv/max(.047,radius);
vec2 z2=doubleAngle(z);
vec2 z3=vec2(z.x*z2.x-z.y*z2.y,z.x*z2.y+z.y*z2.x);
vec2 z12=doubleAngle(doubleAngle(z3));
float band=clamp(dot(z12,vec2(1.-.438*radius*radius,-.825*radius)),-1.,1.);
return smoothstep(.699,.995,band)*smoothstep(.053,.23,radius);
}
void main(){
highp vec3 p=vPos;
if(p.y<-.002)discard;
highp vec3 view=cameraPosition-p;
highp float distanceToEye=max(.012,length(view));
view/=distanceToEye;
highp vec3 n=vec3(clamp(vNormal.x,-.38,.38),1.,clamp(vNormal.z,-.38,.38));
n*=inversesqrt(dot(n,n));
highp float radius=min(1.,length(vUv));
float vein=rib(vUv,radius)*(1.-smoothstep(2.,12.,distanceToEye));
float darkEdge=smoothstep(.82,1.,radius);
float storm=clamp(uWeather.x+uWeather.y,0.,1.);
float light=clamp(shadow(p,vec3(0.,.36,0.)),0.,1.)*(1.-.932*storm);
float direct=clamp(.115+.885*dot(n,uSun),0.,1.);
float gloss=clamp(1.-abs(dot(view,n)),0.,1.);
gloss=gloss*gloss;
vec3 leaf=clamp(vTint,vec3(.083,.165,.034),vec3(.639,.752,.366));
leaf*=vec3(.938,1.,.958)*(.925+.082*radius+.141*vein-.042*darkEdge);
leaf.g=max(leaf.g,leaf.r+.063);
vec3 sky=mix(vec3(.485,.624,.632),vec3(.388,.485,.519),storm);
vec3 key=vec3(2.05,1.981,1.587)*light*direct;
vec3 col=leaf*leaf*(sky+key)*.771;
col+=vec3(.008,.017,.004)*(.74+.24*direct);
float h=clamp(dot(reflect(-view,n),uSun),0.,1.);
float glint=smoothstep(.853,.999,h)*light;
col+=vec3(.88,1.,.78)*(.023*glint+.007*gloss);
col+=vec3(.002,.006,.009)*storm*(.43+gloss);
col*=1.-.368*clamp(uCover,0.,1.);
float fog=1.-exp(-max(0.,distanceToEye-10.)*(.001156+uWeather.x*.00983+uWeather.y*.00323));
col=mix(col,mix(vec3(.154,.291,.454),vec3(.255,.352,.413),storm),fog);
col=clamp(col,vec3(.002),vec3(.317,.469,.211));
col.r=min(col.r,.853*col.g);
col.b=min(col.b,.87*col.g);
float depth=mix(min(.995,.01/max(gl_FragCoord.w,.0001)),1.,uReflecting);
gl_FragColor=vec4(col,depth);
}
`;var Pf=`uniform sampler2D uMirror,uNoise,uWaves,uShoal;
uniform float uTime,uGrow,uMagnify,uCover;
uniform vec2 uWeather;
uniform vec4 uRings[6],uVessel;
varying vec2 vUv;
varying vec3 vDir;
float sat(float x){return clamp(x,0.,1.);}
float blob(vec2 v,vec2 origin,vec2 scale){
vec2 measure=(v-origin)/scale;
return exp(-dot(measure,measure));
}
vec3 sky(vec3 r,float lake){
vec2 right=vec2(.632515,.774548);
vec2 front=vec2(.774548,-.632515);
float along=dot(r.xz,front);
float across=dot(r.xz,right);
float mu=dot(r,uSun);
float elevation=max(0.,r.y);
vec2 cyl=vec2(atan(across,along),asin(clamp(elevation,.0,1.)));
vec2 q=vec2(cyl.x*1.36,cyl.y*2.873)+vec2(.147-uTime*.00119,.18);
vec4 a=texture2D(uNoise,q);
vec4 b=texture2D(uNoise,q*vec2(2.58,3.377)+a.rg*.131);
vec4 small=texture2D(uNoise,q*vec2(8.678,10.188)+.097*b.rg);
vec2 shift=cyl+.082*(a.rg-.5)+.039*(b.rg-.5)+.007*(small.rg-.5);
float depth=.471*a.r+.317*b.r+.175*small.r+.153*a.b+.093*b.g;
float variation=.839*blob(shift,vec2(-.115,.126),vec2(.091,.065))+
.681*blob(shift,vec2(-.318,.204),vec2(.069,.049))+
.858*blob(shift,vec2(-.538,.132),vec2(.119,.064))+
.841*blob(shift,vec2(.184,.104),vec2(.134,.036))+
.586*blob(shift,vec2(.525,.219),vec2(.143,.086));
float layer=1.-smoothstep(.055,.235,elevation);
float cloud=smoothstep(.563,.943,depth*.776+variation*.443+.117*layer-.046);
cloud*=1.-smoothstep(.27,.56,elevation);
if(lake<.5)cloud=smoothstep(.509,.832,depth*.793+variation*.427+.071*layer)*(1.-smoothstep(.26,.51,elevation));
float away=smoothstep(1.566,2.48,abs(cyl.x));
cloud*=1.-away;
float bloom=pow(sat(mu),6.);
float halo=pow(sat(mu),35.);
vec3 horizon=mix(vec3(.349,.525,.748),vec3(.857,.888,.975),bloom*.68);
vec3 zenith=vec3(.124,.321,.678);
vec3 air=mix(horizon,zenith,smoothstep(.017,.641,elevation));
air=mix(air,vec3(.994,.912,.969)*(.776+.253*b.r),smoothstep(.0,.66,cloud));
air+=vec3(1.,.893,.866)*(.084*bloom+.198*halo);
vec3 base=mix(vec3(.051,.155,.289),vec3(.004,.047,.111),smoothstep(.107,.517,elevation));
base+=vec3(.029,.076,.095)*bloom+.005*b.r;
base+=vec3(.034,.054,.060)*halo;
base+=vec3(.102,.163,.209)*layer*(.169+.221*a.r);
base=mix(base,vec3(.452,.594,.745)*(.58+.434*b.r),cloud*.627);
vec3 color=mix(air*.875,base,lake);
float rain=uWeather.x,snow=uWeather.y;
float grey=depth*.387+.315*a.g;
vec3 overcast=mix(vec3(.286,.366,.441),vec3(.082,.132,.173),smoothstep(.003,.466,elevation))*mix(.966,1.243,grey);
overcast*=mix(1.129,.692,lake);
color=mix(color,overcast,rain);
if(snow>.0001){
float winterLight=exp(-3.36*pow(abs(cyl.x-.293),2.));
float drift=.884+.133*grey+.142*depth;
vec3 north=mix(vec3(.443,.537,.679),vec3(.699,.681,.811),winterLight);
vec3 ice=mix(north,vec3(.177,.271,.461),smoothstep(.09,.644,elevation))*drift;
vec3 deep=mix(vec3(.0008,.0517,.103),vec3(.009,.194,.383),1.-smoothstep(.397,.586,elevation));
vec3 glass=mix(vec3(.127,.263,.394),vec3(.54,.592,.669),winterLight);
float veil=(1.-smoothstep(.109,.461,elevation))*(.946+.074*depth+.043*b.r);
vec3 lakeIce=mix(deep,glass,veil);
lakeIce+=vec3(.063,.064,.091)*winterLight*(.14+.294*a.r+.16*b.g);
lakeIce+=vec3(.042,.051,.059)*cloud*veil;
color=mix(color,mix(ice,lakeIce,lake),snow);
}
float disc=smoothstep(.99978,.99994,mu);
return color+vec3(3.,2.851,2.779)*disc*(1.-rain-snow)*(1.-lake);
}
float rainWave(vec2 x,float t){
vec2 cell=floor(x);
vec3 p=fract(cell.xyx*vec3(.1719,.1771,.1573));
p+=dot(p,p.yzx+19.19);
vec3 seed=fract((p.xxy+p.yzz)*p.zyx);
float age=fract(t*(.903+seed.y*.322)+seed.z);
vec2 delta=fract(x)-.22-.56*seed.xy;
float radius=length(delta);
float d=radius-.218*age;
return cos(132.*d)*exp(-1626.*d*d)*(1.-age)*smoothstep(.01,.12,age);
}
void main(){
vec3 ray=normalize(vDir);
float t=uTime;
if(ray.y>=-.0001){
gl_FragColor=vec4(sky(ray,0.),1.);
return;
}
float range=-cameraPosition.y/ray.y;
vec2 p=cameraPosition.xz+range*ray.xz;
float rain=uWeather.x,snow=uWeather.y,clearSky=max(.0,1.-rain-snow);
vec3 swell=windSwell(p,rain,snow);
float farAtten=1.-smoothstep(43.,186.,range);
p-=ray.xz*(swell.x*farAtten/max(.076,-ray.y));
vec2 s=alongShore*p;
vec2 wind=vec2(.169,.181)*uFlow;
vec2 lived=s-wind;
vec4 gust=texture2D(uNoise,(s-1.94*wind)*vec2(.045,.075));
vec4 d=texture2D(uWaves,(s-wind*1.358)*vec2(.031,.048),-.626);
vec4 a=texture2D(uWaves,lived*vec2(.054,.095)+.009*d.zw,-.816);
vec4 b=texture2D(uWaves,(s-wind*vec2(.738,1.12))*vec2(.119,.22)+.004*a.xy,-.734);
vec4 c=texture2D(uWaves,(s-wind*vec2(.976,.736))*vec2(.191,.416)+.003*b.zw,-.438);
float squall=smoothstep(.287,.73,.421*gust.r+.347*gust.g+.329*d.y);
float chop=(.819+.426*squall)*(1.+rain*(.769+1.11*squall)-.503*snow);
vec2 facet=(.013*(d.zw-.5)+.023*(a.xy-.5)+.032*(b.zw-.5)+.021*(c.xy-.5))*chop;
vec2 slope=transpose(alongShore)*facet-swell.yz*farAtten;
slope*=1.-.281*clearSky;
float gain=0.;
wakes(p,t,slope,gain);
for(int i=0;i<6;i++){
vec4 event=uRings[i];
float age=t-event.z;
if(age>4.761||event.w<.01)continue;
vec2 dv=p-event.xy;
float r=length(dv);
float u=r-1.812*age;
float mag=exp(-3.388*u*u-1.06*age)*smoothstep(-.11,.066,age)*(1.-smoothstep(.0,.22,u))*event.w;
float wave=mag*sin(27.*u);
slope+=dv/(.02+r)*wave*.047;
gain+=pow(max(.0,wave),1.831);
}
if(uGrow<3.971){
float delta=abs(p.y)-.964-2.161*uGrow-.094*abs(p.x);
float birthRipple=sin(delta*17.)*exp(-.875*delta*delta-.743*uGrow-.016*p.x*p.x);
slope.y+=birthRipple*.068;gain+=.37*abs(birthRipple);
}
if(uVessel.w>.001){
vec2 rel=p-uVessel.xy;
rel=mat2(cos(uVessel.z),sin(uVessel.z),-sin(uVessel.z),cos(uVessel.z))*rel;
float span=1.121-rel.y;
float across=abs(rel.x);
float cut=smoothstep(.0,.93,span);
float bow=across-.132-.358*pow(max(.0,span),.697);
float jitter=.049*(c.x+d.z-1.)+.076*(a.x+b.y-1.);
bow+=jitter;
float crosswave=exp(-38.*bow*bow-.557*max(span,0.))*cut;
float wave=sin(bow*51.2)*crosswave;
float wakeLen=max(0.,span-1.939);
float path=across-.159-.211*wakeLen+jitter*2.;
float wavelet=sin(path*41.23+sin((span-.817)*5.143))*exp(-9.*path*path-.669*wakeLen)*smoothstep(.0,.88,wakeLen);
float turbulence=exp(-3.521*across*across-.67*wakeLen)*smoothstep(.0,.53,wakeLen);
float stroke=fract(t*.58569);
float paddle=length(rel-vec2(-.63,-1.578-.362*stroke));
float eddy=paddle-.571*stroke;
float froth=exp(-115.*eddy*eddy)*sin(eddy*62.)*sin(3.14159*stroke);
vec2 hand=(b.zw+d.xy-1.)*(turbulence*.62+crosswave*.23+abs(froth)*.31);
float roll=wave*.831+wavelet*.419+froth*.531;
gain+=(max(.0,roll)*.331+max(.0,hand.x)*.247)*uVessel.w;
slope+=(vec2(sign(rel.x),.347)*roll*.054+hand*.059)*uVessel.w;
}
float rings=0.,patina=0.;
if(rain>.001){
rings=rainWave(2.653*p,t*1.817)+rainWave(3.711*p+13.2,t*2.416)+.824*rainWave(5.36*p+4.7,t*3.066);
rings*=rain*(1.-smoothstep(18.,76.,range));
slope+=vec2(.068,.081)*rings+.027*(c.xy-.5)*rain;
vec4 flecks=texture2D(uWaves,(s-1.281*wind)*vec2(.329,.617),-.587);
patina=dot(flecks-.5,vec4(.36,.437,.415,.319));
slope+=vec2(flecks.x-.5,flecks.w-.5)*(.032+.057*squall)*rain;
}
vec3 n=normalize(vec3(slope.x,1.,slope.y));
vec3 ref=reflect(ray,n);
vec3 color=sky(ref,1.);
float lambert=shadow(vec3(p.x,0.,p.y),vec3(0.,1.,0.));
vec3 local=(viewMatrix*vec4(slope.x,0.,slope.y,0.)).xyz;
float lens=uMagnify*1.43;
vec2 j=vec2(local.x*.984,-local.z*.642)*lens*(.88+.112*farAtten);
vec2 uv=clamp(vec2(1.-vUv.x,vUv.y)+j,.001,.999);
vec2 spread=vec2(.00149,.00127)*lens;
vec4 land=texture2D(uMirror,uv)*.41+.192*texture2D(uMirror,uv+spread)+.192*texture2D(uMirror,uv-spread);
spread*=vec2(-.861,2.037);
land+=.103*texture2D(uMirror,uv+spread)+.103*texture2D(uMirror,uv-spread);
float fresnel=.194+.562*pow(1.-sat(-ray.y),5.);
float threshold=1.-smoothstep(.22,.784,-ray.y);
float mask=land.a*(.63+.37*smoothstep(.026,.18,-ray.y));
color=color*(1.-mask*.949)+land.rgb*fresnel+mask*vec3(.001,.012,.009);
float airVeil=(1.-smoothstep(.078,.154,-ray.y))*clearSky;
color+=vec3(.009,.014,.028)*mask*airVeil;
color*=.616+.384*lambert+.184*(1.-clearSky)*(1.-lambert);
float radius=length(vec2(p.x*.083,p.y*.081));
float green=(1.-smoothstep(.47,3.391,abs(p.y)))*smoothstep(1.04,1.536,abs(p.x));
float low=green*(.5+.44*b.g);
color=mix(color,vec3(.016,.046,.024)*(.56+a.g),low*.429*clearSky);
float facetLight=dot(facet,vec2(.56,1.));
float crest=.198*(a.r-.5)+.174*(d.g-.5)+.191*(b.g-.5)+.167*(c.a-.5);
float broad=.473*(d.r-.5)+.391*(a.g-.5)+.136*(b.b-.5);
float current=(crest+1.332*facetLight+.437*broad)*chop;
color*=clamp(1.+current*(.382+.519*farAtten)+rain*patina*.96,.48,1.74);
color+=vec3(.043,.073,.089)*max(.0,crest+.199*broad)*(.42+.66*farAtten)*chop;
if(rain>.001){
float lane=smoothstep(-.64,.664,broad+.479*gust.g-.24);
float breeze=(.731+.336*lane-.183*squall);
vec3 stormGlass=vec3(.009,.028,.045)*(.612+.447*d.g);
float lee=smoothstep(.082,.473,-ray.y);
vec3 windBlue=mix(color*vec3(.611,.861,1.09),stormGlass,(.213+.44*lee)*squall);
color=mix(color,windBlue*breeze,rain);
float silver=pow(sat(crest+.69*facetLight+.294*lane+.21),4.);
color+=vec3(.124,.193,.24)*silver*rain;
color*=1.+.096*rain*(gust.a-.5);
color+=vec3(.026,.066,.077)*rain*max(.0,patina);
}
vec4 fish=texture2D(uShoal,vUv-.337*slope*lens);
float show=clamp(.414-ray.y*.412,.38,.92)*(1.-.43*rain-.323*snow);
color=color*(1.-fish.a*show)+fish.rgb*show;
vec3 H=normalize(uSun-ray);
float rough=.016+.006*(d.x-.5);
vec2 micro=texture2D(uNoise,(s-wind*.593)*vec2(.081,.294),-1.682).ga;
vec2 jitter=.074*(b.zw-.5)+.073*(c.zw-.5)+.031*(a.rg-.5)+.078*(micro-.5);
vec2 diff=H.xz-slope-jitter;
float sun=exp(-dot(diff,diff)/(.3*rough*rough));
float light=exp(-dot(H.xz,H.xz)/.0062);
float heart=exp(-dot(H.xz,H.xz)/.000961);
float shimmer=exp(-dot(H.xz,H.xz)/.0162)*pow(sat(micro.y),18.);
float sliver=pow(smoothstep(.42,.91,.47*c.r+.42*b.b+.32*a.b),3.);
float sheen=pow(smoothstep(.36,.893,.44*c.r+.36*b.b+.33*a.b),3.)*light;
color+=vec3(1.293,.831,.694)*clearSky*(sun*3.89+light*(.104+.567*sliver)+1.034*heart+1.912*shimmer+.746*sheen)*(.29+.71*lambert)*(1.-.913*mask);
if(snow>.001){
vec2 tangent=normalize(vec2(-uSun.z,uSun.x));
vec2 path=vec2(dot(ref.xz-uSun.xz,tangent),ref.y-uSun.y);
path+=.59*slope+.011*(a.xy-.5)+.019*(c.zw-.5);
float center=exp(-dot(path,path)/.00251);
float mistSun=exp(-dot(path*vec2(1.411,.567),path*vec2(1.411,.567))/.01387);
float shards=.066+.331*sliver+1.886*pow(sat(micro.y),14.)+sun*3.36;
float breakUp=exp(-dot(path*vec2(1.255,.614),path*vec2(1.255,.614))/.00649);
float ribbon=exp(-123.*path.x*path.x)*smoothstep(.15,.29,-path.y);
vec3 spectrum=vec3(1.095,.947,.977);
float light=center*.844+mistSun*.073+shards*breakUp*1.497+ribbon*(.177+.132*b.g);
color+=snow*spectrum*light*(.14+.86*lambert)*(1.-.947*mask);
color=mix(color,color*vec3(.093,.871,.914),snow*smoothstep(.358,.534,-ray.y)*(1.-mistSun));
}
color+=mix(vec3(.842,.711,.548),vec3(.396,.613,.731),1.-clearSky)*(.343*gain+.464*max(.0,rings));
float mist=smoothstep(29.,229.,range);
color*=mix(vec3(1.),vec3(.762,1.009,1.015),smoothstep(.31,.57,-ray.y)*clearSky*(1.-light));
float longSwell=smoothstep(.063,.132,-ray.y)*(1.-smoothstep(.177,.421,-ray.y));
float sunlight=.45*a.r+.39*d.r+.159*b.b;
color+=clearSky*vec3(.057,.082,.099)*smoothstep(.338,.669,sunlight)*longSwell*.183;
color=mix(color,mix(vec3(.291,.414,.518),vec3(.412,.488,.689),snow),mist*(.102+.43*rain+.112*snow));
gl_FragColor=vec4(max(color,0.),1.);
}
`;var If=`
float ridge(vec2 p,float phase){
vec2 uv=p*vec2(.862,1.27)+vec2(.13,.37)*phase;
float a=texture2D(uNoise,uv).r;
float b=texture2D(uNoise,uv*1.83+phase).r;
float c=texture2D(uNoise,uv*6.73+phase).r;
float d=texture2D(uNoise,uv*24.72+phase).g;
return (.63*a+.31*b+.156*c+.017*d);
}
vec3 hills(vec2 horizon,float angle,vec3 sky,float night){
vec2 d=normalize(horizon);
float y=abs(angle);
vec3 haze=mix(vec3(.832,.873,.911),vec3(.147,.212,.338),night);
vec3 blue=mix(vec3(.176,.325,.483),vec3(.058,.093,.179),night);
vec3 pale=mix(vec3(.619,.768,.842),vec3(.11,.20,.329),night);
vec3 c=mix(haze,sky,smoothstep(.042,.173,y));
float mist=texture2D(uNoise,vec2(d.x+.821*d.y+uTime*.00091,y*6.42)).r;
float low=texture2D(uNoise,vec2(d.y-.81*d.x-uTime*.000917,y*4.31)).r;
float farH=.025+.096*ridge(d,1.773);
float midH=.01+.071*ridge(d*1.57,4.147);
float nearH=-.013+.068*ridge(d*.861,11.74);
float cliff=texture2D(uNoise,(d+vec2(y*.35,y*.81))*3.436).r;
vec3 farInk=mix(pale,blue,.31-.087*cliff);
c=mix(c,farInk,1.-smoothstep(farH-.0019,farH+.0019,y));
c=mix(c,haze,.766*(1.-smoothstep(.024,.088,y+.049*(mist-.5))));
vec3 ink=mix(pale,blue,.442+.31*cliff);
c=mix(c,ink,1.-smoothstep(midH-.0018,midH+.0015,y));
c=mix(c,haze,.798*(1.-smoothstep(.014,.052,y+.029*(low-.5))));
vec3 shore=mix(blue,pale,.174*cliff);
c=mix(c,shore,1.-smoothstep(nearH-.001,nearH+.0011,y));
c=mix(c,haze,(1.-smoothstep(.0,.020,y+.02*(mist-.41)))*.518);
c=mix(c,haze,.34*(1.-smoothstep(.0,.007,y)));
return mix(c,sky,smoothstep(.074,.135,y));
}
`;var Lf=`uniform sampler2D uMirror,uNoise,uWaves,uLand,uShoal;
uniform float uTime,uNight,uGrow,uMagnify,uAutumn;
uniform vec4 uRings[6];
varying vec2 vUv;
varying vec3 vDir;
float sat(float a){return clamp(a,0.,1.);}
float blob(vec2 p,vec2 c,vec2 r){
vec2 q=(p-c)/r;return exp(-dot(q,q));
}
float clouds(vec2 pos){
vec2 st=pos;
vec2 q=st*vec2(1.63,2.32);
q+=vec2(-.0031*uTime,.00065*uTime);
vec4 a=texture2D(uNoise,q);
vec4 b=texture2D(uNoise,q*vec2(1.47,2.7)+.047*a.rg);
vec4 c=texture2D(uNoise,q*vec2(4.1,7.6)+.062*b.rg);
st.y+=.082*(a.x-.53)+.062*(b.b-.42)+.039*(c.g-.47)+.039;
st.x+=.089*(a.r-.5)-.093*sin(uTime*.0135);
vec2 v=st-.76;
vec2 L=vec2(st.x,st.y-.22*(st.x-.76));
float haze=blob(L,vec2(.768,.14),vec2(.154,.047))+
.45*blob(L,vec2(.89,.142),vec2(.156,.056))+
.72*blob(st,vec2(.316,.229),vec2(.077,.083))+
.54*blob(st,vec2(.021,.21),vec2(.161,.045))+
.68*blob(st,vec2(.01,.513),vec2(.095,.178))+
.62*blob(st,vec2(1.008,.471),vec2(.095,.16))+
.63*blob(st,vec2(.572,.036),vec2(.07,.048))+
.34*blob(st,vec2(.138,.037),vec2(.084,.053))+
.41*blob(st,vec2(.948,.238),vec2(.121,.095));
float general=.165+.64*a.r+.371*b.b+.17*b.x+.123*c.r;
haze*=.71+.73*general;
float f=smoothstep(.492,1.796,haze*.892+general-.398+.167*b.g);
f*=mix(.33,1.,smoothstep(.04,.65,haze));
float farCloud=smoothstep(.74,1.038,.61*a.r+.33*b.g+.274*c.r);
return f*(.4+.35*a.x+.25*c.b)+smoothstep(.05,.33,abs(st.x-.5)-.47)*farCloud*.59;
}
#include <yunting_horizon>
float stars(vec3 look){
vec2 uv=vec2(atan(look.x,-look.z),asin(clamp(look.y,-1.,1.)))*57.296;
vec2 tile=floor(uv);
tile.x=mod(tile.x+180.,360.);
vec3 seeds=texture2D(uNoise,(tile+vec2(.5,33.5))/512.,-8.).gba;
vec2 d=fract(uv)-(.18+.64*seeds.rg);
float twinkle=.78+.22*sin(uTime*(.73+seeds.x)+97.*seeds.z);
return smoothstep(.909,.999,seeds.z)*exp(-dot(d,d)*362.)*twinkle;
}
vec3 environment(vec3 ray,vec3 N,float night){
vec3 r=reflect(ray,normalize(mix(vec3(0.,1.,0.),N,.197)));
float yaw=atan(r.x,-r.z);
float phi=asin(clamp(r.y,-1.,1.));
vec2 angular=vec2(.5+yaw/.61,(phi-.139)/.345);
float level=smoothstep(.035,.641,phi);
vec3 tint=mix(vec3(.259,.465,.659),vec3(.103,.189,.274),level);
tint+=.025*texture2D(uNoise,vec2(r.x+.309*r.z,phi)*2.51+uTime*.0018).r;
float cloud=0.;
if(abs(yaw)<.586)cloud=clouds(angular)*(1.-smoothstep(.365,.586,abs(yaw)));
float farSky=smoothstep(.235,.465,abs(yaw));
float m=texture2D(uNoise,vec2(r.x+.77*r.z,r.y)*1.77+vec2(.0018*uTime,.23)).r;
float k=texture2D(uNoise,vec2(r.x-.61*r.z,r.y)*vec2(2.42,4.7)-vec2(.0026*uTime,.0)).g;
float extra=texture2D(uNoise,vec2(r.z-.492*r.x,r.y)*vec2(1.124,2.44)+vec2(uTime*.0012,-.27)).r;
float veil=smoothstep(.481,.92,.434*m+.141*k+.59*extra)*(.279+.32*extra);
cloud+=veil*farSky*(1.-smoothstep(.274,.634,phi));
tint+=vec3(.029,.036,.041)*smoothstep(.512,1.21,phi)*(m-.38);
tint=mix(tint,vec3(.941,.91,1.),cloud*.71);
tint*=mix(vec3(1.),vec3(1.092,1.041,.987),uAutumn);
vec3 col=tint*tint;
if(night>0.){
float luna=length((vec2(yaw-.169,phi-.219)+N.xz*vec2(.76,.943))*vec2(.97,1.));
vec3 midnight=mix(vec3(.014,.047,.108),vec3(.003,.010,.029),level);
midnight+=vec3(.028,.058,.126)*cloud;
midnight+=vec3(.62,.796,1.)*(.106*exp(-luna*24.)+1.65*(1.-smoothstep(.010,.0115,luna)));
float gold=smoothstep(.041,.483,night)*(1.-smoothstep(.536,.973,night));
float sunset=length(vec2((yaw-.184)*.617,phi-.119));
vec3 mauve=mix(vec3(.773,.346,.167),vec3(.157,.158,.283),smoothstep(.065,.483,phi));
mauve+=vec3(.502,.182,.048)*exp(-sunset*9.7)+vec3(.44,.248,.217)*cloud;
col=mix(col,mauve,gold*.941);
col=mix(col,midnight,smoothstep(.396,.997,night));
}
if(phi<.135){
vec3 fog=hills(r.xz,phi,sqrt(max(col,vec3(0.))),night);
col=mix(col,fog*fog,1.-smoothstep(.114,.135,phi));
}
return col;
}
void main(){
vec3 ray=normalize(vDir);
float t=uTime;
vec2 uv=vUv;
if(ray.y>=-.0001){
vec3 c=environment(vec3(ray.x,-ray.y,ray.z),vec3(0.,1.,0.),uNight);
if(uNight>.616)c+=stars(ray)*smoothstep(.616,.98,uNight)*smoothstep(.119,.24,ray.y)*vec3(.52,.639,.809);
gl_FragColor=vec4(c*(1.+.322*smoothstep(.0,.143,ray.y)),1.);
return;
}
float hit=-cameraPosition.y/ray.y;
vec2 p=cameraPosition.xz+ray.xz*hit;
vec2 wind=vec2(t*.0137,t*.0098);
vec4 big=texture2D(uWaves,p*vec2(.039,.054)-wind*.237,-.89);
vec4 med=texture2D(uWaves,p*vec2(.061,.196)+wind*.507+.002*big.xy,-1.22);
vec4 small=texture2D(uWaves,p*vec2(.115,.337)-wind*.643+big.xy*.0059,-1.086);
vec4 ripple=texture2D(uWaves,p*vec2(.023,.051)+wind*.214+big.zy*.006,-.842);
vec2 slope=.0041*(ripple.zw-.5)+vec2(.006,.009)*(big.xy-.5)+vec2(.006,.014)*(med.ba-.5)+vec2(.004,.009)*(small.zw-.5);
float glint=0.;
wakes(p,t,slope,glint);
for(int i=0;i<6;i++){
vec4 event=uRings[i];
float age=t-event.z;
if(age>4.62||event.w<.001)continue;
vec2 dv=p-event.xy;
float dist=length(dv);
float s=dist-age*1.854;
float mag=exp(-3.19*s*s-1.131*age)*smoothstep(-.13,.067,age)*(1.-smoothstep(0.,.19,s))*event.w;
float w=mag*sin(29.*s);
slope+=dv/(.01+dist)*w*.0145;
glint+=pow(max(w,0.),1.69);
}
vec2 drift=p-vec2(-.14,-1.59);
float birth=length(drift*vec2(1.,1.34))-uGrow*4.35;
float wake=uGrow<3.4?cos(birth*11.)*exp(-.311*birth*birth-.674*uGrow):0.;
slope+=.046*drift/(.01+length(drift))*wake;
glint+=.576*abs(wake);
vec2 hazeRipple=vec2(0.);
if(ray.y>-.145){
float mask=smoothstep(.002,.039,-ray.y)*(1.-smoothstep(.089,.145,-ray.y));
vec2 farUV=vec2(ray.x+.72*ray.z,ray.y);
vec2 glisten=texture2D(uWaves,farUV*vec2(.781,6.2)+wind*1.74,-.5).rg;
vec2 shimmer=texture2D(uWaves,farUV*vec2(1.961,12.63)-wind*2.15,-.32).zw;
hazeRipple=mask*((glisten-.5)*.025+(shimmer-.5)*.044);
}
vec3 n=normalize(vec3(slope.x+hazeRipple.x,1.,slope.y+hazeRipple.y));
vec3 c=environment(ray,n,uNight);
if(ray.y>-.134){
float waterLine=smoothstep(.001,.042,-ray.y)*(1.-smoothstep(.075,.139,-ray.y));
vec3 lakeBlue=mix(vec3(.105,.224,.383),vec3(.009,.035,.089),uNight);
c=mix(c,lakeBlue,.716*waterLine);
}
vec2 j=vec2(1.313,.808)*slope*uMagnify;
vec2 sampleUV=clamp(vec2(1.-uv.x,uv.y)+j,.001,.999);
vec2 feather=vec2(.00138,.00038)*uMagnify;
vec4 scene=texture2D(uMirror,sampleUV)*.4+.18*texture2D(uMirror,sampleUV+feather)+.18*texture2D(uMirror,sampleUV-feather);
feather*=vec2(2.27,-1.45);
scene+=.12*texture2D(uMirror,sampleUV+feather)+.12*texture2D(uMirror,sampleUV-feather);
vec3 sub=texture2D(uLand,p/24.+.5).rgb;
float coast=(sub.r-.5)*12.;
float shallows=smoothstep(-.89,.033,coast+small.x*.11-.05)*smoothstep(.1,1.85,uGrow);
float sh=shadow(vec3(p.x,0.,p.y),vec3(0.,1.,0.));
vec3 bottom=mix(vec3(.021,.044,.031),vec3(.156,.106,.06),sub.b)*(.193+.98*sh);
bottom*=1.-uNight*.958;
c=mix(c,bottom,shallows*.674);
float refl=sat(1.-1.53*ray.y*ray.y);
float mask=scene.a;
c=c*(1.-mask*.959)+scene.rgb*(.183+.223*refl);
c+=mask*vec3(.0036,.009,.007)*(1.-uNight*.8);
c*=mix(.651,1.,sh);
float silt=smoothstep(-2.121,-.326,coast)*sh;
c+=vec3(.018,.009,.0039)*silt*(1.-uNight)*sub.b;
float breakup=texture2D(uNoise,p*vec2(.024,.06)-wind*.073).r;
c*=1.+.109*(med.g-.5)+.123*(ripple.b-.5)+.083*(big.x-.5)+.069*(breakup-.5);
vec4 koi=texture2D(uShoal,uv-slope*vec2(.245,.296)*uMagnify);
float visibility=clamp(.47-ray.y*.51,.46,.936);
c=c*(1.-koi.a*visibility)+koi.rgb*visibility;
vec2 angular=vec2(.5+atan(ray.x,-ray.z)/.61,(asin(-ray.y)-.139)/.345);
float line=texture2D(uNoise,p*vec2(.026,.037)+wind*.712,-.821).a;
float roll=dot((med.zw-.5)*1.82+(small.zw-.5)*1.22+(big.xy-.5)*.48,vec2(.37,.74));
float sun=blob(angular,vec2(.755,.32),vec2(.188,.257))+.36*blob(angular,vec2(.06,.488),vec2(.18,.13));
float windbelt=smoothstep(.137,.69,breakup-.221*(big.g-.5));
float spec=smoothstep(.286,.918,roll)*(.157+line*.856);
float flicker=.374*ripple.y+.24*ripple.z+.221*big.y+.18*med.x+.14*line;
float glimmer=pow(smoothstep(.554,.851,flicker),3.)*windbelt;
float sharp=smoothstep(.763,.879,flicker);
float shard=smoothstep(.746,.919,.549*line+.218*small.g+.246*med.r);
c+=vec3(1.,.792,.626)*(glimmer*(.121*sun+.014)+sharp*sun*.229+shard*sun*.621)*(1.-uNight);
vec3 sparkle=vec3(.947,.716,.595)*(sun*.241+.032)*spec*(.646+.354*breakup)*(1.-uNight);
if(uNight>.001){
float column=blob(angular,vec2(.78,.326),vec2(.038,.209));
float dance=smoothstep(.148,.569,roll)*smoothstep(.31,.82,line);
c+=vec3(.29,.511,.868)*uNight*column*(.022+.251*glimmer+.239*sharp+.39*spec+.637*dance);
}
c+=sparkle*sh+.233*glint*mix(vec3(1.,.815,.606),vec3(.131,.459,.871),uNight);
gl_FragColor=vec4(max(c,0.),1.);
}
`;var Df=`#ifdef TEMPORAL
uniform sampler2D uHistory;
uniform mat4 uPrevious;
uniform mat3 uRay;
uniform vec3 uOrigin;
uniform vec2 uSample;
uniform float uHistoryMix,uStationary;
#endif
uniform sampler2D uScene,uGlow,uBankImage,uFarGlow;
uniform float uTime,uNight,uFade,uMagnify;
uniform vec2 uTexel;
varying vec2 vUv;
float random(vec2 p){
vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
a+=dot(a,a.yzx+33.33);
return fract((a.x+a.y)*a.z);
}
vec3 grade(vec3 c){
c=max(c,0.);
vec3 hi=max(c-.513,vec3(0.));
c=min(c,vec3(.513))+.529*(1.-exp(-hi*1.956));
c=sqrt(c);
vec3 shadow=vec3(.057,.065,.089);
c+=shadow*exp(-c*7.24);
float lum=dot(c,vec3(.29,.58,.13));
c=mix(vec3(lum),c,.971);
return c;
}
float obscurance(vec2 uv,float z,float radius){
if(z>.91)return 0.;
vec2 stepper=vec2(1.,0.);
float obscured=0.;
for(int i=0;i<5;i++){
float size=radius*(.13+.198*float(i));
vec2 off=stepper*size;
vec2 delta=(vec2(z)-vec2(texture2D(uScene,uv+off).a,texture2D(uScene,uv-off).a))*100.;
vec2 w=smoothstep(vec2(.012),vec2(.046+.037*float(i)),delta)*(1.-smoothstep(vec2(.13),vec2(.43+.047*float(i)),delta));
obscured+=max(0.,w.x+w.y-.282);
stepper=mat2(-.737369,.67549,-.67549,-.737369)*stepper;
}
return min(obscured*.139,.81);
}
void main(){
vec2 uv=vUv;
vec4 base=texture2D(uScene,uv);
vec3 c=base.rgb;
vec3 glow=texture2D(uGlow,uv).rgb;
vec3 mist=texture2D(uFarGlow,uv).rgb;
float radius=.0075*uMagnify/max(.093,base.a);
float ao=obscurance(uv,base.a,radius);
c*=1.-ao*.482;
c+=glow*vec3(.283,.275,.261)+mist*vec3(.255,.242,.251);
vec4 bank=texture2D(uBankImage,uv);
c=c*(1.-bank.a)+bank.rgb;
c=grade(c);
vec2 q=uv*2.-1.;
c*=1.-.068*pow(dot(q,q)*.5,1.39);
#ifdef TEMPORAL
if(uHistoryMix>.0){
vec2 oldUV=uv;
float w=uHistoryMix,compareDepth=base.a;
if(uStationary<.5){
if(base.a<.975){
vec3 dir=uRay*vec3(uv*2.-1.,1.);
vec4 clip=uPrevious*vec4(uOrigin+dir*(base.a*100.),1.);
oldUV=.5+.5*clip.xy/clip.w;
compareDepth=clip.w*.01;
w*=.75;
if(any(greaterThan(abs(oldUV-.5),vec2(.499)))||clip.w<0.)w=0.;
}else w=0.;
}
vec4 old=texture2D(uHistory,oldUV);
float diff=abs(old.a-compareDepth);
if(uStationary<.5)w*=1.-smoothstep(.001,.014,diff);
else if(base.a>.97&&old.a>.97)w*=.38;
float lumDiff=abs(dot(c-old.rgb,vec3(.281,.591,.128)));
w*=1.-.36*smoothstep(.262,.76,lumDiff);
float emissive=smoothstep(1.25,3.,max(max(base.x,base.y),base.z));
w*=1.-emissive*.811;
c=mix(c,old.rgb,w);
}
gl_FragColor=vec4(c,base.a);
#else
c+=(random(gl_FragCoord.xy)-.5)*.0129;
gl_FragColor=vec4(c,1.);
#endif
}
`;var Nf=`uniform sampler2D uFrame,uFrom;
uniform float uBlend;
uniform vec2 uStep;
uniform float uSharpen;
varying vec2 vUv;
float grain(vec2 p){
vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
a+=dot(a,a.yzx+33.33);
return fract((a.x+a.y)*a.z);
}
void main(){
vec3 c=texture2D(uFrame,vUv).rgb;
vec3 a=texture2D(uFrame,vUv+vec2(uStep.x,0.)).rgb;
vec3 b=texture2D(uFrame,vUv-vec2(uStep.x,0.)).rgb;
vec3 d=texture2D(uFrame,vUv+vec2(0.,uStep.y)).rgb;
vec3 e=texture2D(uFrame,vUv-vec2(0.,uStep.y)).rgb;
c+=uSharpen*clamp(c-.25*(a+b+d+e),-.079,.079);
c+=(grain(gl_FragCoord.xy)-.5)*.012;
if(uBlend<1.){
vec2 delta=vUv-.5;
float radius=length(delta);
float age=uBlend*1.57-radius*.937;
float wave=sin(42.*radius-19.*uBlend)*exp(-9.*(age-.33)*(age-.33))*sin(3.141593*uBlend);
vec2 drift=wave*.009*delta;
vec3 old=texture2D(uFrom,vUv+drift).rgb;
c=mix(old,c,smoothstep(.023,.857,age));
}
gl_FragColor=vec4(c,1.);
}
`;var Uf=`uniform sampler2D uImage;
uniform vec2 uRadius;
uniform float uBankOpacity;
varying vec2 vUv;
void main(){
const mat2 golden=mat2(-.737369,.67549,-.67549,-.737369);
vec2 a=vec2(.164,.051);
vec4 c=texture2D(uImage,vUv);
for(int i=1;i<18;i++){
a=golden*a;
c+=texture2D(uImage,vUv+uRadius*(sqrt(float(i))*a));
}
gl_FragColor=c*(uBankOpacity/18.);
}
`;function Ff(){let i=new At("镜前的芦岸",89e3),e=it(97413),t=r=>9.46+Zt(r*.66,7)*.856-.79*oe(2,7.2,je(r))+.17*Q(2.47*r),n=(r,o)=>-.32+oe(-.48,1.07,o-t(r))*(.94+.37*Zt(r,2*o,3))+.128*Ye(r*3.17,o*2.46);i.bud(Mt,0,0,br);for(let r=0;r<=43;r++)for(let o=0;o<=175;o++){let a=o*.16-14,l=r*.16+7.27,c=C(a,n(a,l),l),u=i.point(c,Mt,Je(1583384,3559460,e()),0,0,1);r&&o&&i.quad(u-177,u-1,u,u-176)}for(let[r,o,a,l,c]of[[-5.984,9.106,.32,.51,.59],[-5.37,9.746,.168,.433,.427],[4.173,9.531,.117,.642,.357],[5.018,9.338,.18,.67,.52],[.063,10.15,.11,.579,.48],[-7.17,9.255,.12,.521,.541]])Ui(i,e,C(r,a,o),l,c,l*.77,e.n(),12627093,8,{bank:!0});function s(r,o,a,l){for(let c=0;c<a;c++){let u=c*2.41+e.n(.41),f=o*e(.43,1.144),h=e(.29,.91)*o,d=le(r,Ie(u,h,f)),p=le(r,Ie(u-.163,h*.29,f*.54)),v=ce(3353369,e(.72,1.32));i.bud(r,0,0,Sn),ut(i,[r,p,d],[.028,.018,.005],v,5);for(let g=0;g<7;g++){let m=u+g*2.39,y=Ze(p,d,.137*(g+1)),_=le(y,Ie(m,e(.056,.314),e(.074,.294)));i.bud(r,0,0,Sn),ut(i,[y,_],[.009,.003],v,3),i.kind=Jt;for(let x=0;x<9;x++){let w=m+x*2.42,T=e(.113,.241),A=Ze(y,_,(x+.86)/9),P=Te(Je(1651482,5271850,e()),l*e(.67,1.21));Gt(i,A,Ie(w,T,e(-.084,.123)),T*.243,P,.96,e.n(.96),!0)}}}}for(let[r,o,a,l,c]of[[-7.563,9.29,1.04,14,1.32],[-6.883,9.602,.98,9,1.76],[-8.027,9.38,1.36,10,.77],[-7.114,10.261,.796,11,.74],[7.66,9.311,2.162,12,.673],[7.061,9.419,1.305,12,.914],[6.562,10.14,1.02,10,.741],[4.265,9.789,.727,10,1.03],[5.431,9.281,.619,8,.96],[-4.694,10.181,.797,6,.87]])s(C(r,n(r,o),o),a,l,c);for(let r=0;r<1756;r++){let o=e(-11,11),a=t(o)+e(-.12,2.31),l=C(o,n(o,a)-.074,a),c=e()<.051?e(1.5,2.21):e(.67,1.17),u=Te(Je(1385489,4741411,e()),c),f=e(.121,.536);i.bud(l,0,0,Jt);for(let h=0;h<8;h++){let d=h*2.27+o;Gt(i,l,Ie(d,f*e(.42,1.008),f*e(.38,1.18)),f*e(.077,.27),Te(u,e(.76,1.32)),.75,e.n(.53),!0)}}return i}var zf=`uniform sampler2D uImage;
uniform vec2 uAxis;
uniform float uThreshold;
varying vec2 vUv;
vec3 tap(vec2 q){
vec3 c=texture2D(uImage,q).rgb;
float k=dot(c,vec3(.32,.545,.135));
return min(c,vec3(3.4))*mix(1.,smoothstep(.123,.864,k),uThreshold);
}
void main(){
vec3 c=tap(vUv)*.204164;
c+=.304005*(tap(vUv+uAxis*1.407333)+tap(vUv-uAxis*1.407333));
c+=.093913*(tap(vUv+uAxis*3.29421)+tap(vUv-uAxis*3.29421));
gl_FragColor=vec4(c,1.);
}
`;var Cr=fo+gc,$e=i=>({value:i}),po=`
 varying vec2 vUv;
 void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,Of=`
 uniform mat3 uRay;
 varying vec3 vDir;
 varying vec2 vUv;
 void main(){
  vUv=position.xy*.5+.5;
  vDir=uRay*vec3(position.xy,1.);
  gl_Position=vec4(position.xy,1.,1.);
 }
`;function Xn(i,e=!1,t=0){return new Ln(1,1,{type:i,samples:t,depthBuffer:e,minFilter:Kt,magFilter:Kt})}function Bf(i,e,t){let n=new rc({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.info.autoReset=!1,n.autoClear=!0,n.setClearColor(0,0);let r=n.extensions.has("EXT_color_buffer_float")?li:bn,o=t.samples??0,a=o===0,l=[[.0625,-.1875],[-.0625,.1875],[.3125,.0625],[-.1875,-.3125],[-.3125,-.0625],[.1875,.3125],[.384,-.378],[-.384,.378]],c=[Xn(r),Xn(r)],u=0,f=Xn(r,!0,o),h=Xn(r,!0),d=Xn(bn,!0),p=Xn(r),v=Xn(r),g=Xn(r),m=Xn(r),y=Xn(r,!0),_=Xn(r),x=new ts,w=new ts,T=x,A=!1,P,b=new dn(19.92,1,.16,220),S=b.clone(),L=t.mobile?2048:3072,N=new Rs(-11,11,10,-10,1,46),E=new Ln(L,L,{depthBuffer:!0,type:bn,format:Qr});E.depthTexture=new As(L,L,ci),E.depthTexture.compareFunction=so,E.depthTexture.minFilter=Kt,E.depthTexture.magFilter=Kt;let D={uJoints:$e(null),uFlow:$e(0),uMooring:$e(0),uWest:$e(0),uWeather:$e(new pt),uCover:$e(0),uVessel:$e(new mt(0,0,0,0)),uFleet:$e(Array.from({length:4},()=>new mt(0,0,0,0))),uBobs:$e(Array.from({length:4},()=>new mt)),uRowing:$e(0),uTrails:$e(Array.from({length:14},()=>new mt(0,0,0,0))),uLights:$e(Er.map(([Ce,ve,fe])=>C(Ce,Qt(Ce)+.863*fe,ve))),uSun:$e(C(1.034,1.188,-.638).normalize()),uTime:$e(0),uNight:$e(0),uAutumn:$e(0),uAutumnRoot:$e(C(-1.7,4.51,-2.122)),uPlanted:$e(new Float32Array(6)),uHistory:$e(c[1].texture),uPrevious:$e(new Ct),uOrigin:$e(b.position),uSample:$e(new pt),uHistoryMix:$e(0),uStationary:$e(0),uReflecting:$e(0),uFarGlow:$e(m.texture),uGrow:$e(8),uFade:$e(1),uTouch:$e(new mt(0,0,0,-90)),uShoal:$e(d.texture),uBank:$e(new j(0,1,1)),uBankImage:$e(_.texture),uSunMap:$e(E.depthTexture),uSunMatrix:$e(new Ct),uPixel:$e(.984/L),uLand:$e(e),uLamp:$e(cf),uNoise:$e(nf()),uWaves:$e(sf()),uMirror:$e(h.texture),uRay:$e(new lt),uRings:$e(Array.from({length:6},()=>new mt(0,0,-90,0))),uMagnify:$e(1),uTexel:$e(new pt),uScene:$e(f.texture),uGlow:$e(v.texture)},F=C(.8693,.4099,-.2763).normalize(),B=-1,z=Ef(D);N.position.copy(D.uSun.value).multiplyScalar(23),N.lookAt(0,0,0),N.updateMatrixWorld(),D.uSunMatrix.value.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse);let O=new xt({uniforms:D,vertexShader:Cr,fragmentShader:vi+vc,side:Rt}),X=new xt({defines:{ISLAND_SOIL:1},precision:"highp",uniforms:D,vertexShader:Cr,fragmentShader:vi+vc,side:Rt}),V=new xt({uniforms:D,vertexShader:Cr,fragmentShader:vi+Cf,side:Rt}),W=new xt({precision:"highp",uniforms:D,vertexShader:Cr,fragmentShader:vi+Rf,side:Rt}),$=new xt({uniforms:D,vertexShader:Cr,fragmentShader:"centroid varying vec3 vPos;varying float vLife;void main(){if(vPos.y<0.||vLife<.24)discard;gl_FragColor=vec4(1.);}",colorWrite:!1,side:Rt}),re=Ff().finish(new xt({uniforms:D,defines:{BANK:1},vertexShader:Cr,fragmentShader:vi+vc,side:Rt})),Se=new Ii(2,2);function Ae(Ce,ve,fe=D,Ve=!1){let H=new qt(Se,new xt({vertexShader:Ce,fragmentShader:ve,uniforms:fe,depthTest:Ve,depthWrite:!1}));return H.frustumCulled=!1,H}let J=Ae(Of,vi+$l+Lf.replace("#include <yunting_horizon>",If),D,!0);J.renderOrder=45,J.name="云影",x.add(J),P=J;let ee=Ae(Of,vi+$l+fo+Pf,D,!0);ee.name="西湖",ee.renderOrder=45,w.add(ee),b.layers.enable(2);let se=new Rs(-1,1,1,-1,0,1),xe=Ae(po,Df);a&&(xe.material.defines.TEMPORAL=1);let ue=Xn(bn),Fe=Ae(po,"uniform sampler2D image; varying vec2 vUv;void main(){gl_FragColor=texture2D(image,vUv);}",{image:$e(null)}),Xe=-1,k=Ae(po,Nf,{uFrame:$e(null),uStep:D.uTexel,uSharpen:$e(.214),uFrom:$e(ue.texture),uBlend:$e(1)}),Qe=Ae(po,Uf,{uImage:$e(y.texture),uRadius:$e(new pt),uBankOpacity:$e(1)}),Le=Ae(po,zf,{uImage:$e(null),uAxis:$e(new pt),uThreshold:$e(1)}),Pe=0,be=-50,ze=0,pe=0,ke=-100,et=-100,Ke=-100,U=-9,M=-9,R=-10,G=0,K=new Ct;function q(Ce){let ve=1-oe(.497,1.605,b.aspect),fe=.295-.242*oe(16.8,34.72,Ce),Ve=Math.max(.314,Math.min(.816,Sf/b.aspect*(1-ve*.203))),H=A?Ve:Math.max(.156,Math.min(.769,.3117*(1-fe*ve)/b.aspect)),me=360/Math.PI*Math.atan(H);if(b.fov===me)return;if(b.fov=me,A){b.updateProjectionMatrix();return}let ye=(.781*H*35.25-.76)/(.31+.781*H*.95),Ne=Ue((35.16-.95*ye)/26.4*H*b.aspect/.3117,.418,1.161);G=ye-9.195,D.uBank.value.set(G,Ne,1+.081*ve),b.updateProjectionMatrix()}function Re(Ce,ve,fe){if(ze=Math.max(1,Math.round(Ce*fe)),pe=Math.max(1,Math.round(ve*fe)),ke=Ke=R=et=-100,Pe=0,b.aspect=Ce/ve,b.fov=-1,q(35),n.setSize(ze,pe,!1),D.uTexel.value.set(1/ze,1/pe),f.setSize(ze,pe),a)for(let me of c)me.setSize(ze,pe);let Ve=t.mobile?.47:.641;h.setSize(Math.ceil(ze*Ve),Math.ceil(pe*Ve)),d.setSize(Math.ceil(ze*.722),Math.ceil(pe*.722)),p.setSize(Math.max(1,ze>>2),Math.max(1,pe>>2)),v.setSize(p.width,p.height),g.setSize(Math.max(1,ze>>4),Math.max(1,pe>>4)),m.setSize(g.width,g.height),y.setSize(Math.ceil(ze*.445),Math.ceil(pe*.445)),_.setSize(y.width,y.height);let H=Math.max(4.85,Math.min(ze/1300,pe/710)*5.4);Qe.material.uniforms.uRadius.value.set(H/ze,H/pe)}function ae(Ce){let ve=b.position.distanceTo(Ce);b.aspect<1.605&&q(ve),b.lookAt(Ce),b.updateMatrixWorld();let fe=b.matrixWorld.elements,Ve=Math.tan(b.fov*Math.PI/360),H=Ve*b.aspect;D.uRay.value.set(fe[0]*H,fe[4]*Ve,-fe[8],fe[1]*H,fe[5]*Ve,-fe[9],fe[2]*H,fe[6]*Ve,-fe[10]),D.uMagnify.value=.17561/Ve;let me=Math.abs(Math.atan2(fe[8],fe[10])),ye=Math.asin(fe[9]);D.uBank.value.x=G+Math.max(0,ve-35)*.959;let Ne=oe(.217,.298,ye)*(1-oe(.54,.765,ye))*(1-oe(.18,.61,me))*oe(26,32,ve)*(1-oe(40.65,46.1,ve));Qe.material.uniforms.uBankOpacity.value=A?0:Ne,S.copy(b),S.layers.disable(3),S.position.y*=-1,S.up.set(0,-1,0),S.lookAt(Ce.x,-Ce.y,Ce.z),S.updateMatrixWorld()}function Me(Ce,ve=O,fe=x){let Ve=Ce.finish(ve),H={树冠:2,风里的草坡:5,岸芷与蕨:4,花信:3,六角攒尖亭:1,虬枝:7,水莲:0,山骨与石阶:8,汀岸:9};return Ve.renderOrder=H[Ve.name]||0,fe.add(Ve),Ve}function Ee(Ce,ve=V){return Me(Ce,ve,w)}function de(Ce,ve=!1){ve&&a&&Pe>0?(ue.setSize(ze,pe),Fe.material.uniforms.image.value=c[1-u].texture,n.setRenderTarget(ue),n.render(Fe,se),n.setRenderTarget(null),Xe=0):Xe=-1,A=Ce,B=-1,T=A?w:x,P=A?ee:J,D.uWest.value=+A,A?(D.uSun.value.copy(dc),N.left=-13.5,N.right=13.5,N.top=14.5,N.bottom=-14.5,N.far=146,N.position.copy(dc).multiplyScalar(74).add(C(4.3,0,0)),N.lookAt(4.3,0,0),b.near=.083,b.far=695):(D.uSun.value.set(1.034,1.188,-.638).normalize(),N.left=-11,N.right=11,N.top=10,N.bottom=-10,N.far=46,N.position.copy(D.uSun.value).multiplyScalar(23),N.lookAt(0,0,0),b.near=.16,b.far=220),N.updateProjectionMatrix(),N.updateMatrixWorld(),D.uSunMatrix.value.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),b.fov=-1,q(A?22:35),ke=R=Ke=et=-100,be=-10,Pe=0}function De(){n.info.reset();let Ce=D.uGrow.value,ve=D.uTime.value,fe=D.uWeather.value.y;A&&Math.abs(B-fe)>1e-5&&(B=fe,D.uSun.value.copy(dc).lerp(F,fe).normalize(),N.position.copy(D.uSun.value).multiplyScalar(74),N.position.x+=4.3,N.lookAt(4.3,0,0),N.updateMatrixWorld(),D.uSunMatrix.value.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),R=-100);let Ve=!K.equals(b.matrixWorld),H=Ve||Pe===0||Math.abs(D.uNight.value-U)>.016||ve<ke;K.copy(b.matrixWorld);let me=Ce<7.23||Ce<be;if(P.visible=!1,(Pe===0||Ce<be||me&&Math.abs(Ce-be)>.081||Math.abs(ve-R)>.254)&&(T.overrideMaterial=$,n.setRenderTarget(E),n.render(T,N),T.overrideMaterial=null,be=Ce,R=ve),(H||Math.abs(ve-ke)>.089||Math.abs(M-Ce)>.057)&&(D.uReflecting.value=1,n.setRenderTarget(h),n.render(T,S),D.uReflecting.value=0,ke=ve,M=Ce,U=D.uNight.value),(z.dirty||H||Math.abs(ve-et)>.041||Ce<5.68)&&(n.setRenderTarget(d),z.update()?n.render(z.stage,b):n.clear(),et=ve),P.visible=!0,a){let[Ne,_e]=l[Pe%8];b.projectionMatrix.elements[8]=2*Ne/ze,b.projectionMatrix.elements[9]=2*_e/pe,D.uSample.value.set(Ne/ze,_e/pe)}n.setRenderTarget(f),n.render(T,b),a&&(b.projectionMatrix.elements[8]=0,b.projectionMatrix.elements[9]=0);let ye=Le.material.uniforms;if(ye.uAxis.value.set(1/p.width,0),ye.uImage.value=f.texture,ye.uThreshold.value=1,n.setRenderTarget(p),n.render(Le,se),ye.uAxis.value.set(0,1/p.height),ye.uImage.value=p.texture,ye.uThreshold.value=0,n.setRenderTarget(v),n.render(Le,se),ye.uAxis.value.set(.83/g.width,0),ye.uImage.value=v.texture,n.setRenderTarget(g),n.render(Le,se),ye.uAxis.value.set(0,.83/g.height),ye.uImage.value=g.texture,n.setRenderTarget(m),n.render(Le,se),(H||Math.abs(ve-Ke)>.113)&&(Ke=ve,Qe.material.uniforms.uBankOpacity.value>.001?(n.setRenderTarget(y),n.render(re,b),n.setRenderTarget(_),n.render(Qe,se)):(n.setRenderTarget(_),n.clear())),a){D.uStationary.value=Ve?0:1,D.uHistory.value=c[1-u].texture,D.uHistoryMix.value=Math.min(Pe/(Pe+1),me?.43:.747),n.setRenderTarget(c[u]),n.render(xe,se),D.uPrevious.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Xe===0&&(Xe=performance.now());let Ne=Xe>0?Ue((performance.now()-Xe)/961):1;k.material.uniforms.uBlend.value=Ne,Ne>=1&&(Xe=-1),k.material.uniforms.uFrame.value=c[u].texture,n.setRenderTarget(null),n.render(k,se),u=1-u}else n.setRenderTarget(null),n.render(xe,se);Pe++}return{device:n,world:x,westWorld:w,eye:b,school:z,add:Me,addWest:Ee,view:ae,draw:De,resize:Re,u:D,gardenMaterial:O,soilMaterial:X,bridgeMaterial:V,padMaterial:W,framebuffer:f,setScene:de,get west(){return A},get fading(){return Xe>=0}}}function kf(i,e){let t=new At("石上青苔",74e3),n=it(34809),s=i.data;for(let o=0;o<i.len;o++){let a=o*18;if(s[a+15]!==hi||s[a+4]<4766||s[a+1]<200||s[a+13]<7e3)continue;let l=C(s[a]/2048,s[a+1]/2048,s[a+2]/2048),{x:c,y:u,z:f}=l;if(Mn(c+.036,f+2.1)<.802&&l.y>2.25)continue;let h=c<-6.47&&c>-8.52&&u>1.17&&u<1.647,d=u>1.18&&f<-.77&&Mn(c+.15,f+2.08)<1.712,p=c>-4.88&&c<2.17&&f>.56&&u>.351,v=h?.28:d?.179:p?.016:.052;if(n()>v*e)continue;let g=zn(c*3.773,1.874*u,f*3.72)+.382*Ye(f*13.7,c*13.79);if(!h&&g<(d?-.04:.186))continue;let m=C(s[a+3],s[a+4],s[a+5]).normalize(),y=le(l,m,-.021);if(y.y<vt(c,f)-.012||pi(c,f)<.096)continue;let _=n(1.98,3.117)+.09*je(c),x=n(.793,1.11),w=(h?.139:d?.089:.069)*n(.716,1.32);t.bud(y,_,n(.84,1.181),co);let[T,A]=_r(m);for(let P=0;P<7;P++){let b=P*2.383+_,S=n(.69,1.22)*w,L=Ie(b,S*n(.28,.95),S*n(.31,.78)),N=le(y,Ie(b,n(.005,.053))),E=le(le(N,m,S*.55),L),D=Ie(b+He*.5,w*n(.068,.245)),F=Te(Je(3756835,9675573,n()),x),B=t.point(le(N,D),m,Te(F,.439),0,-1,0);t.point(le(N,D,-1),m,Te(F,.632),0,1,0),t.point(E,m,Te(F,1.187),S*1.491,0,1),t.tri(B,B+1,B+2)}if(n()<.239){t.kind=Jt;for(let P of[-1,1]){let b=Ie(n.a(),n(.035,.091),n(.032,.096)).addScaledVector(m,.045);Gt(t,y,b,n(.021,.041),Je(2114077,7115822,n()),.263,P*.55)}}}let r=[[[-.28,2.361,-1.226],[-.36,2.231,-1.018],[-.211,2.067,-.89],[-.14,1.78,-.719],[-.26,1.463,-.605]],[[-.31,2.37,-1.43],[-.626,2.306,-1.161],[-.829,2.154,-1.007],[-.864,1.939,-.821],[-.791,1.807,-.861]],[[.302,2.24,-1.357],[.429,2.205,-.964],[.598,1.968,-.784],[.63,1.781,-.762]],[[-1.413,1.947,-1.665],[-1.419,1.913,-1.362],[-1.508,1.722,-1.31],[-1.437,1.313,-1.234]]];for(let o of r){let a=o.map(l=>C(...l));for(let l=0;l<5*e;l++){let c=a.map(f=>te(f,l*.051+n.n(.038),n.n(.08),n.n(.06))),u=n(2.688,3.384);t.bud(c[0],u,.948,Sn),ut(t,c,.0053,ce(4604706),4);for(let f=0;f<c.length-1;f++)for(let h=0;h<5;h++){let d=Ze(c[f],c[f+1],h/5);t.bud(d,u+.82+.104*f,.873,Jt);let p=C((h%2?1:-1)*n(.022,.101),n(-.121,.018),n(.014,.102));Gt(t,d,p,n(.024,.049),Je(2112291,6852659,n()),.237,n.n(.916))}}}for(let o=0;o<5342*e;o++){let a=n(-8.955,7.86),l=n(-4.92,5.55),c=vt(a,l);if(c<.017||pi(a,l)<.106||mi(a,c+.121,l,.883)||Ye(a*1.967,l*1.93)<.222)continue;let u=n(.179,.442),f=n.a(),h=C(a,c-.024,l),d=le(h,Ie(f,n(.031,.151),u)),p=te(Ze(h,d,.5),-.024,.022,0),v=te(d,.038,.082,-.014),g=Je(5597991,12559689,n());t.bud(h,n(2.14,3.158)+.079*je(a),1.268,An);let m=t.point(te(h,-.0044),Mt,Te(g,.462),0,-1,0);if(t.point(te(h,.0044),Mt,Te(g,.536),0,1,0),t.point(te(p,.003),Mt,g,.338,1,.56),t.point(te(p,-.003),Mt,g,.338,-1,.56),t.point(d,Mt,Te(g,1.21),.738,0,1),t.quad(m,m+1,m+2,m+3),t.tri(m+2,m+4,m+3),n()<.386){let y=Je(10392877,16112511,n()),_=Ze(d,v,.371),x=t.point(d,Mt,g,.738,0,.55);t.point(te(_,.008),Mt,y,.827,1,.84),t.point(v,Mt,Te(y,1.28),.941,0,1),t.point(te(_,-.008),Mt,y,.827,-1,.84),t.quad(x,x+1,x+2,x+3)}}return t}function Vf(i,e=!1){let t=e?i.westWorld:i.world,n=e?i.addWest:i.add,{u:s}=i,r=e?ln:At,o=e?gn:vt,a=new Float32Array(6);function l(){s.uPlanted.value=a}let c=[],u=it(13115),f=0;function h(v){let g=c[v];if(g){for(let m of g)t.remove(m),m.geometry.dispose();c[v]=null}}function d(){for(let v=0;v<6;v++)h(v);f=0}function p(v,g=!1){if(e&&(v.x<-30||v.x>57||Math.abs(v.z)>23))return;let m=new r(g?"初荷":"一簇新花",2800),y=u.pick([0,1,3,1,2,0]),_=e&&g?new r("新荷叶",132):m;if(g){let w=C(v.x,.022,v.z);for(let A=0;A<4;A++){let P=le(w,Ie(2.399*A+.662,u(.108,.309)));o(P.x,P.z)>.025||(_.bud(te(P,0,-.072),.036*A,.997,Mr),wr(_,u,P,u(.089,.161),Je(4611872,8757311,u()),u.n(.065),u.n(.055),!0))}let T=te(w,0,.081);m.bud(te(w,0,-.121),.326,1.277,fi),Bs(m,u,T,Ie(u.a(),.18,1).normalize(),.163,u()<.58?5:4,0,!0)}else{let w=0;for(let T=0;T<39;T++){let A=T*2.399963+.632,P=T===0?0:Math.sqrt(T/39)*u(.31,.573),b=le(v,Ie(A,P));if(b.y=o(b.x,b.z)-.043,b.y<-.056||(e?Math.abs(b.z)<1.328||Math.abs(b.z)>qn(b.x,Math.sign(b.z))-.087:mi(b.x,b.y+.097,b.z,1.016)||cc(b.x,b.z)<.045))continue;let S=u(.31,.589)+.113*(1-P/.611),L=le(b,Ie(A,u(.018,.172),S)),N=S*1.402,E=.044+P*1.02+u.n(.045);m.bud(b,E,.668,An),ls(m,b,L,.0061,Je(4354596,8030500,u()),N),m.kind=Jt;for(let F=0;F<5;F++){let B=u(.208,.739);Gt(m,Ze(b,L,B),Ie(A+F*2.453,u(.091,.172),u(.046,.114)),u(.021,.038),Je(3037737,8823359,u()),N*B,.189)}m.bud(L,E+.572,u(.618,.847),fi);let D=Ie(u.a(),u(.18,.995),1).normalize();if(Bs(m,u,L,D,u(.046,.097),T%4===1?0:y,N),++w>=18)break}}if(!m.len)return;h(f),a[f]=s.uTime.value;let x=_!==m&&_.len?[m,_]:[m];c[f]=x.map(w=>{for(let A=0;A<w.len;A++)w.data[18*A+15]+=16*(f+1);let T=n(w,w===m?void 0:i.padMaterial);return T.renderOrder=2,T}),f=(f+1)%6}return{plant:p,clear:d,show:l}}var nx=`
 attribute vec3 aTint;
 attribute vec2 aUV;
 attribute vec4 aBud;
 uniform vec4 uWings[10],uPose[10];
 varying vec3 vColor;
 varying vec2 vWing;
 mat2 rot(float theta){return mat2(cos(theta),sin(theta),-sin(theta),cos(theta));}
 void main(){
  int i=int(aBud.w+.5);
  vec4 place=uWings[i],pose=uPose[i];
  vec3 p=position;
  vColor=aTint;vWing=aUV;
  if(aTint.r+aTint.g+aTint.b>.771){
   float angle=pose.y*sign(p.x);
   p.xy=rot(angle)*p.xy;
   vColor*=.76+.39*abs(cos(pose.y));
  }else{
   vWing=vec2(-1.);
  }
  p.xy=rot(pose.z)*p.xy;
  p.zy=rot(pose.w)*p.zy;
  p.zx=rot(pose.x)*p.zx;
  gl_Position=projectionMatrix*viewMatrix*vec4(place.xyz+p*place.w,1.);
 }
`,ix=`
 uniform float uReflecting,uNight;
 varying vec3 vColor;
 varying vec2 vWing;
 void main(){
  vec3 c=vColor;
  if(vWing.x>=0.){
   float t=vWing.x,a=vWing.y;
   float veins=pow(.5+.5*cos(51.*a+sin(11.*a)+1.796*t),9.);
   float rim=smoothstep(.767,.924,t+.045*cos(69.*a));
   float spots=smoothstep(.967,1.,.5+.5*cos(57.*a))*smoothstep(.056,.0,abs(t-.873));
   c*=.82+.28*t;
   c=mix(c,vec3(.146,.083,.051),.287*veins+.78*rim);
   c+=vec3(.713,.713,.64)*spots;
  }
  gl_FragColor=vec4(c*c*vec3(1.9,1.671,1.45)*(1.-uNight*.937),mix(.01/gl_FragCoord.w,1.,uReflecting));
 }
`;function sx(i,e){i.bud(C(),0,0,e);let t=ce([16768635,16774879,9360107,16435811,16772538,16774362,16497993,8901089,16775644,15841367][e]),n=ce(4268824);for(let s of[-1,1]){for(let r=0;r<2;r++){let o=i.len,a=20,l=C(s*.023,0,r?-.052:.039);for(let c=0;c<=a;c++){let u=c/a,f=r?-.124-1.247*u:-.23+1.467*u,h=r?.271+.361*Q(.42+u*2.708)+.038*ge(29*u)+.174*Yt(-((u-.731)**2)*361):.61+.587*_t(0,Q(u*2.904))**1.451-.241*u;for(let d=0;d<=3;d++){let p=d/3,v=te(l,s*p*h*ge(f),.069*p*(1-p)+.042*Q(f*4.71)*p,p*h*Q(f)),g=i.point(v,C(0,1,0),Te(t,r?.851:1),0,p,u);c&&d&&i.quad(g-5,g-4,g,g-1)}}}ut(i,[C(0,.01,.188),C(s*.047,.083,.287),C(s*.128,.121,.369)],[.013,.01,.012],n,4)}ct(i,C(0,0,-.066),.047,.052,.307,n,7,8),ct(i,C(0,0,.201),.059,.063,.071,n,7,5)}var rx=`
 attribute vec3 aTint;
 attribute vec2 aUV;
 attribute vec3 aRoot;
 attribute vec4 aBud;
 uniform float uTime,uNight,uAutumn;
 uniform vec4 uTouch;
 varying vec3 vColor;
 void main(){
  float age=max(0.,uTime-uTouch.w-aBud.x);
  float f=clamp(age/aBud.y,0.,1.);
  float theta=aBud.w;
  float spin=age*(3.16+aRoot.x);
  float angle=theta+1.81*f+sin(3.06*age)*.248;
  float path=(1.-exp(-2.44*age))*aRoot.y+.471*f;
  vec3 trail=vec3(path*cos(angle)+.363*age,0.,path*sin(angle));
  float ht=clamp(uTouch.y-.43,0.,4.);
  trail.y=(1.-exp(-4.76*age))*aRoot.z-(ht+.35+aRoot.z)*f*f+.067*cos(spin);
  float size=(1.-smoothstep(.673,1.,f))*smoothstep(0.,.10,age);
  vec3 centre=uTouch.xyz;
  if(theta>6.3){
   // Autumn leaves drift independently. Small arcs and a sideways
   // oscillation carry the leaves off their original branch.
   float s=fract((uTime+aBud.x)/aBud.y);
   centre=aRoot;
   float k=uTime*2.433+theta;
   trail=vec3(1.85*s+.331*cos(k),.084*sin(k*2.)-3.415*s,.923*s+.32*sin(k*.68));
   size=smoothstep(.244,.818,uAutumn)*smoothstep(0.,.123,s)*(1.-smoothstep(.751,1.,s));
   size*=smoothstep(.026,.162,centre.y+trail.y);
   spin=k+.735*sin(k*1.803);
  }else if(uTouch.y<1.33)size=0.;
  vec3 q=position*size;
  q.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q.xy;
  q.yz=mat2(cos(theta+spin*.49),sin(theta+spin*.49),-sin(theta+spin*.49),cos(theta+spin*.49))*q.yz;
  vec3 p=centre+trail+q;
  vColor=aTint*(.79+.36*abs(cos(spin)));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`,ox=`
 uniform float uNight,uReflecting;
 varying vec3 vColor;
 void main(){gl_FragColor=vec4(mix(vColor*vColor*1.782,vColor*vec3(1.04,.617,.14),uNight),mix(.01/gl_FragCoord.w,1.,uReflecting));}
`,ax=`
 attribute vec4 aState;
 uniform float uTime,uGrow,uNight,uPointScale;
 uniform vec4 uTouch;
 varying vec3 vColor;
 varying float vType;
 void main(){
  float theta=aState.x,t=uTime*aState.y;
  float mode=aState.w;
  vec3 p=position;
  float phase=aState.z;
  float size=.121;
  vType=mode;
  float life=smoothstep(2.21,5.311,uGrow);
  float glimmer=.5+.5*sin(theta*6.63+t*2.577+phase);
  vec3 cold=vec3(.387,.743,1.);
  vec3 gold=vec3(1.,.71,.177);
  if(mode<1.5){
   p+=vec3(.563*sin(theta+t*.738)+.116*cos(t*1.81),.206*sin(theta+t*1.137)+.084*sin(t*.918),.537*cos(t*.79+theta));
   float night=pow(max(0.,uNight),.809);
   float flash=.058+.968*glimmer*glimmer;
   vColor=life*mix(vec3(.813,.711,.423)*pow(glimmer,5.)*.26,3.11*mix(gold,vec3(.728,1.,.421),phase)*flash,night);
   size=mix(.109,.324,night)*(.692+.59*phase);
  }else if(mode<2.5){
   p+=vec3(sin(t*.263+theta)*1.36+.23*sin(t*.948),.473*sin(t*.677+phase+theta),cos(t*.271+theta)*1.199);
   size=.089+.045*phase;
   vColor=life*vec3(.976,.871,.529)*pow(glimmer,4.01)*(.611-.47*uNight);
  }else if(mode<3.5){
   float age=uTime-uTouch.w-phase*.337;
   float spread=max(0.,1.-exp(-1.944*max(0.,age)))*(.472+phase*1.518);
   p=uTouch.xyz+vec3(spread*cos(theta+age*.45),.671*age+.135*sin(age*4.+theta),spread*sin(theta+age*.45));
   size=.134+.113*phase;
   vColor=mix(vec3(1.,.844,.551),gold,uNight)*smoothstep(.0,.231,age)*(1.-smoothstep(.88,3.48,age))*(.201+glimmer*1.871);
  }else if(mode<4.5){
   float age=(uGrow-position.y*.579-.378*phase-1.094);
   p.y+=age*.517;
   p.x+=age*.275*cos(theta);
   vColor=vec3(1.,.782,.253)*smoothstep(0.,.391,age)*(1.-smoothstep(.531,1.72,age))*glimmer*1.31;
   size=.153+phase*.059;
  }else if(mode<5.5){
   vColor=vec3(1.,.333,.052)*uNight*smoothstep(2.613,3.907,uGrow)*(.591+.073*sin(t*2.114));
   size=1.409;
  }else{
   float tea=mode-6.;
   float f=fract(uTime*(.392+.041*tea)+phase);
   float intensity=smoothstep(3.98,4.653,uGrow)*(1.-smoothstep(9.2,15.3,length(cameraPosition-p)));
   float curve=sin(7.*f-uTime*1.671+tea);
   float bend=.009*f+.017*f*f;
   p+=vec3(curve*bend+.067*f*f,.216*f,cos(6.*f-uTime+tea)*bend*.693);
   p.y-=f*.036*tea;
   p.xz+=vec2(cos(theta),sin(theta))*.0063*f;
   size=.023+.063*f;
   vColor=mix(vec3(.103,.123,.153),vec3(.176,.108,.061),uNight)*intensity*smoothstep(.01,.114,f)*(1.-smoothstep(.201,.991,f))*(1.-.217*tea);
  }
  vec4 clip=projectionMatrix*viewMatrix*vec4(p,1.);
  gl_PointSize=clamp(uPointScale*size/max(.2,clip.w),1.89,211.);
  gl_Position=clip;
 }
`,cx=`
 varying vec3 vColor;
 varying float vType;
 void main(){
  vec2 xy=gl_PointCoord-.5;
  float d=dot(xy,xy);
  float f=exp(-d*213.)+.113*exp(-d*34.)+.018*exp(-d*10.6);
  if(vType>4.5)f=.199*exp(-d*24.)+.086*exp(-d*11.);
  if(vType>5.5)f=.194*exp(-d*18.);
  gl_FragColor=vec4(vColor*f,0.);
 }
`;function lx(i){let e=it(196),t=[],n=[];function s(l,c){t.push(...l.toArray()),n.push(e.a(),e(.59,1.32),e(),c)}for(let l=0;l<138;l++){let c=e(-8.75,8.304),u=e(-4.995,5.5);s(C(c,_t(0,vt(c,u))+e(.236,1.118),u),1)}for(let l=0;l<192;l++){let c=e(-8.95,8.562),u=e(-4.6,4.54);s(C(c,_t(.18,vt(c,u))+e(.31,3.892),u),2)}for(let l=0;l<47;l++)s(C(),3);for(let l=0;l<86;l++)s(C(e(-2.928,1.1),e(1.53,5.293),e(-3.157,-1.14)),4);for(let l of Yl)s(l,5);uc.forEach((l,c)=>{for(let u=0;u<46;u++)s(l,6+c),n[n.length-2]=(u+e())/46});let r=new jt;r.setAttribute("position",new tn(t,3)),r.setAttribute("aState",new tn(n,4));let o=new xt({uniforms:i,vertexShader:ax,fragmentShader:cx,transparent:!0,depthWrite:!1,blending:rs,blendSrc:Un,blendDst:Un,blendSrcAlpha:os,blendDstAlpha:Un}),a=new Pi(r,o);return a.frustumCulled=!1,a.renderOrder=49,a}function Hf(i){let{u:e,world:t,eye:n}=i,s=Array.from({length:10},()=>new mt),r=s.map(()=>new mt),o={...e,uWings:{value:s},uPose:{value:r},uPointScale:{value:1024}},a=new At("戏蝶",7200,!1),l=new At("风吹叶落",320,!1);for(let v=0;v<10;v++)sx(a,v);let c=it(33118);for(let v=0;v<77;v++){let g=v>=41;if(g){let x=v<67?C(c(-3.953,-.844),c(4.283,5.147),c(-3.462,-1.871)):C(c(5.08,7.347),c(2.082,2.927),c(.29,2.146));l.bud(x,c(0,10),c(5.31,8.419),6.4+c.a())}else l.bud(C(c.n(1.284),c(.19,1.622),c(.43,1.428)),c(.017,.582),c(3.06,5.667),c.a());let m=g?Je(11284759,16431679,c()):Je(10596913,16763986,c()),y=c(.025,.077),_=l.point(C(-y,0,0),C(0,0,1),Te(m,.563));l.point(C(0,y*.413,0),C(0,0,1),m),l.point(C(y,.052*y,0),C(0,0,1),Te(m,1.24)),l.point(C(0,-y*.412,0),C(0,0,1),m),l.point(C(0,0,.154*y),C(0,0,1),Te(m,.854));for(let x=0;x<4;x++)l.tri(_+x,_+(x+1)%4,_+4)}let u=a.finish(new xt({uniforms:o,side:Rt,vertexShader:nx,fragmentShader:ix})),f=l.finish(new xt({uniforms:o,side:Rt,vertexShader:rx,fragmentShader:ox})),h=lx(o);for(let v of[u,f,h])v.layers.set(1),t.add(v);n.layers.enable(1);let d=[16,5,1,12,23].map(v=>ff[v]);function p(){let v=e.uTime.value,g=e.uTouch.value,m=v-g.w,y=oe(4.87,6.51,e.uGrow.value),_=1-oe(.43,.859,e.uNight.value);o.uPointScale.value=.5*n.projectionMatrix.elements[5]/e.uTexel.value.y,f.visible=(m<6.3&&g.y>1.33||e.uAutumn.value>.244)&&e.uGrow.value>2.1,u.visible=_>.008&&y>.001;for(let x=0;x<s.length;x++){let w=x<5,T=2.3961*x,A=v*(.681+.18*Q(x*2))+T,P=Q(v*(33.71+3.87*Q(T))+T+Q(A)*2.1),b=w?.138+.862*oe(-.47,.633,Q(A*.782+T)):oe(.06,1.13,m),S=A*.822+.239*Q(A*2.66),L=w?.078+.021*Q(2.62*x):.094+.026*ge(T),N=w?1:(1-oe(5.178+x*.088,7.244+x*.071,m))*oe(.07,.491,m);if(!w&&g.y>1.701){s[x].set(0,0,0,0);continue}let E;if(w){let F=d[x];E=te(F,b*(1.039*ge(A)+.246*Q(1.722*A)),.17+b*(.481+.294*Q(2.126*A)+.083*ge(7.151*A)),.773*b*Q(A))}else{let F=Ue(m,0,8.6),B=(1-Yt(-1.246*F))*(1.21+.574*Q(T)+.25*F);E=C(g.x+ge(T+F*.574)*B,g.y+.183+b*(.493+.53*ge(T)+.33*Q(2.15*A)+.183*F),g.z+Q(T+F*.518)*B)}E.y=_t(E.y,vt(E.x,E.z)+.263);let D=w?-A:T+m*.54+He;s[x].set(E.x,E.y,E.z,_*y*L*N),r[x].set(D,.33+.768*P*(.287+b*.713),.39*Q(A*2.17),.153+.314*ge(2.126*A))}}return{update:p}}var Gf={yaw:0,pitch:.315,r:35,focus:[0,1.35,0]},ux=new ri(C(-.664,2.375,-2.73),C(.586,3.69,-1.528));function Wf(i,e,t){let n={yaw:0,pitch:.315,r:35},s=C(...Gf.focus),r=C(-8.5,.085,-5.5),o=C(7.9,5.6,5.5),a=!1,l=52,{eye:c,view:u,device:f,framebuffer:h}=e,d=s.clone(),p={...n},v={...n},g=d.clone(),m=new Map,y=new $r,_=new pt,x=C(),w=C(),T=h.texture.type===li,A=T?new Uint16Array(484):new Uint8Array(484),P=M=>100*(T?Hr.fromHalfFloat(A[M]):A[M]/255),b=0,S=!1,L=!1,N=1,E=0,D=0,F=0,B=!1,z=0,O=0,X=0,V=!1,W=0,$=()=>Ue(1.775/c.aspect,1,2.33),re=()=>(a?3.1:6.3)/Math.sqrt($());function Se(M,R){clearTimeout(Ke),et=null,m.clear(),S=B=!1,a=M,l=a?38:52,a?(r.set(-19,.034,-15),o.set(37,6.3,15)):(r.set(-8.5,.085,-5.5),o.set(7.9,5.6,5.5));let G=a?Mf:Gf;for(let K in n)n[K]=G[K];s.fromArray(G.focus),Fe(R||G)}function Ae(){return{...p,focus:d.toArray()}}let J=null;function ee(){O=X=0,V=!1,J=null}function se(M){ee(),J=M,V=!0}function xe(){ee(),clearTimeout(Ke),et=null,v.r=n.r,v.pitch=n.pitch,v.yaw=n.yaw+Math.round((p.yaw-n.yaw)/bt)*bt,g.copy(s),V=!0}function ue(M,R,G){ee(),g.copy(M).clamp(r,o),v.r=Ue(R,re(),l),G!==void 0&&(v.pitch=G),V=!0}function Fe(M){ee();for(let R of["yaw","pitch","r"])M[R]!==void 0&&(p[R]=v[R]=M[R]);M.focus&&g.fromArray(M.focus),d.copy(g)}function Xe(M){if(J){let ae=J(c.aspect);ae?(g.copy(ae.focus),v.r=ae.r,v.pitch=ae.pitch,v.yaw=ae.yaw+Math.round((p.yaw-ae.yaw)/bt)*bt,V=!0):xe()}let R=1-Yt(-M*(V?4.7:14.85));S||(v.yaw+=O*M,v.pitch+=X*M,O*=Yt(-7.1*M),X*=Yt(-7.1*M)),v.pitch=Ue(v.pitch,.058,1.489),v.r=Ue(v.r,re(),l),g.clamp(r,o),W=Math.abs(v.yaw-p.yaw)+Math.abs(v.pitch-p.pitch)+Math.abs(v.r-p.r)/p.r+g.distanceTo(d)/p.r;for(let ae in n)p[ae]=rt(p[ae],v[ae],R);d.lerp(g,R),W<5e-5&&(V=!1,Object.assign(p,v),d.copy(g));let{yaw:G,pitch:K,r:q}=p,Re=q*ge(K);if(c.position.set(d.x+Re*Q(G),d.y+q*Q(K),d.z+Re*ge(G)),a||Re<17.5){let ae=c.position.x,Me=c.position.z,Ee=a?Math.max(.238,Af(ae,Me,c.position.y)+.23):vt(ae,Me)+.34;c.position.y<Ee&&(c.position.y=Ee)}return u(d),W>1e-6}function k(M,R=innerWidth*.5,G=innerHeight*.5){ee();let K=Ue(v.r*M,re(),l),q=c.matrixWorld.elements,Re=Math.tan(c.fov*He/360)*(v.r-K)*2/innerHeight;if(K<v.r){let ae=(R-innerWidth*.5)*Re,Me=(innerHeight*.5-G)*Re;g.x+=(ae*q[0]+Me*q[4])*.96,g.y+=(ae*q[1]+Me*q[5])*.96,g.z+=(ae*q[2]+Me*q[6])*.96}else K>v.r&&g.lerp(s,Ue((K-v.r)/Math.max(1,n.r+1-v.r)));v.r=K,g.clamp(r,o)}function Qe(M,R){ee();let G=2*v.r*Math.tan(c.fov*He/360)/innerHeight;w.setFromMatrixColumn(c.matrixWorld,0).multiplyScalar(-M*G),x.setFromMatrixColumn(c.matrixWorld,1).multiplyScalar(R*G),g.add(w).add(x).clamp(r,o)}function Le(M,R){return _.set(M/innerWidth*2-1,1-R/innerHeight*2),y.setFromCamera(_,c),y.ray}function Pe(M,R){let G=Le(M,R);if(G.direction.y>=-.002)return null;let K=-G.origin.y/G.direction.y;return G.at(K,C())}function be(M,R){let G=Le(M,R),K=h.width,q=h.height,Re=Ue(Math.floor(M/innerWidth*K),0,K-1),ae=Ue(q-1-Math.floor(R/innerHeight*q),0,q-1),Me=Math.min(5,Math.ceil(K/innerWidth*(matchMedia("(pointer:coarse)").matches?3.45:2.3))),Ee=Math.max(0,Re-Me),de=Math.max(0,ae-Me),De=Math.min(K,Re+Me+1)-Ee,Ce=Math.min(q,ae+Me+1)-de;f.readRenderTargetPixels(h,Ee,de,De,Ce,A);let ve=P(((ae-de)*De+Re-Ee)*4+3);if(ve>85){let ye=Me*Me+.1;for(let Ne=0;Ne<Ce;Ne++)for(let _e=0;_e<De;_e++){let he=(Ee+_e-Re)**2+(de+Ne-ae)**2;if(he>=ye)continue;let We=P((Ne*De+_e)*4+3);We>0&&We<85&&(ve=We,ye=he)}}let fe=G.direction.dot(c.getWorldDirection(x)),Ve=!a&&G.intersectBox(ux,C());if(Ve&&e.u.uGrow.value>2.52&&Ve.distanceTo(c.position)<ve/fe+.042)return{p:Ve,land:!0,depth:ve};let H=G.at(ve/fe,C()),me=ve>.001&&ve<85&&H.y>-.045&&(a?H.x>-29&&H.x<57&&Math.abs(H.z)<22:Math.abs(H.x)<11&&Math.abs(H.z)<7.8);return me||(H=Pe(M,R)),{p:H,land:me,depth:ve}}function ze(M,R){if(a){if(p.r<12/Math.sqrt($())){xe();return}let{p:q,land:Re}=be(M,R);if(!q||q.x<r.x||q.x>o.x||Math.abs(q.z)>14.3){xe();return}if(Re&&Math.abs(q.x)<3.11&&Math.abs(q.z)<1.57){ue(C(-.12,1.267,0),8.21/Math.sqrt($()),.174);let ae=ge(p.yaw)>0?-.46:He-.46;v.yaw=ae+Math.round((p.yaw-ae)/bt)*bt}else ue(q,7.42/Math.sqrt($()),Ue(p.pitch,Re?.186:.33,1.28));return}if(p.r<18/$()||p.r<14){xe();return}let{p:G,land:K}=be(M,R);if(!G||!K&&Math.max(Math.abs(G.x),Math.abs(G.z))>11){xe();return}K&&Math.abs(G.x)<1.34&&Math.abs(G.z+2.12)<1.266&&G.y>2.36?ue(C(-.26,3.131,-2.021),11.26/Math.sqrt($()),.219):ue(G,13.6/Math.sqrt($()),Ue(p.pitch,.26,1.16))}function pe(){let[M,R]=m.values();return R?{x:(M.x+R.x)*.5,y:(M.y+R.y)*.5,len:Mn(M.x-R.x,M.y-R.y)}:{x:M.x,y:M.y,len:0}}i.addEventListener("contextmenu",M=>M.preventDefault()),i.addEventListener("wheel",M=>{M.preventDefault();let R=M.deltaMode===1?16:M.deltaMode===2?innerHeight:1;k(Yt(Ue(M.deltaY*R*(M.ctrlKey?.0086:.00162),-.36,.36)),M.clientX,M.clientY),t.activity()},{passive:!1}),i.addEventListener("pointerdown",M=>{if(M.button>2)return;i.setPointerCapture(M.pointerId),m.set(M.pointerId,{x:M.clientX,y:M.clientY}),S=!0,B=m.size>=2,F=z=performance.now(),b=0,L=M.button!==0||M.shiftKey||M.metaKey;let R=pe();E=R.x,D=R.y,N=R.len,ee(),t.activity()}),i.addEventListener("pointermove",M=>{if(!m.has(M.pointerId)){M.pointerType==="mouse"&&t.hover(M.clientX,M.clientY,Pe);return}m.set(M.pointerId,{x:M.clientX,y:M.clientY});let R=pe(),G=R.x-E,K=R.y-D,q=performance.now(),Re=Ue((q-z)*.001,.009,.074);if(b+=Mn(G,K),m.size>=2)N>3&&R.len>3&&k(N/R.len,R.x,R.y),Qe(G,K);else if(L)Qe(G,K);else if(b>2){let ae=Ue(v.r/30,.42,1),Me=-G*ae*3.291/Math.min(innerWidth,1230),Ee=K*ae*1.897/Math.min(innerHeight,960);v.yaw+=Me,v.pitch+=Ee,O=rt(O,Ue(Me/Re,-3.1,3.1),.389),X=rt(X,Ue(Ee/Re,-1.6,1.6),.39)}z=q,E=R.x,D=R.y,N=R.len});let ke=268,et=null,Ke=0;function U(M){if(!m.has(M.pointerId))return;if(m.delete(M.pointerId),m.size>0){let G=pe();E=G.x,D=G.y,B=!0;return}S=!1;let R=performance.now();if(R-z>64&&ee(),!B&&b<6&&!L&&M.type==="pointerup"&&R-F<640){let G=M.clientX,K=M.clientY;if(et&&R-et.time<ke&&Mn(et.x-G,et.y-K)<29)clearTimeout(Ke),et=null,ze(G,K);else{et?.hit&&t.touch(et.hit);let q=be(G,K);!q.land&&q.p&&t.water(q.p),et={time:R,x:G,y:K,hit:q.land?q.p:null},clearTimeout(Ke),Ke=setTimeout(()=>{let Re=et?.hit;et=null,Re&&t.touch(Re)},ke)}}B=!1}for(let M of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(M,U);return addEventListener("keydown",M=>{if(M.altKey||M.metaKey||M.ctrlKey||M.target.tagName==="INPUT"||M.target.tagName==="SELECT")return;let R=M.key;if(R==="Home"||R==="0")xe();else if(R==="="||R==="+")k(.874);else if(R==="-"||R==="_")k(1.136);else if(R.startsWith("Arrow"))ee(),R==="ArrowLeft"&&(v.yaw-=.11),R==="ArrowRight"&&(v.yaw+=.11),R==="ArrowUp"&&(v.pitch+=.075),R==="ArrowDown"&&(v.pitch-=.075);else return;M.preventDefault(),t.activity()}),{state:p,goal:v,select:Se,save:Ae,focus:d,aim:g,watch:se,reset:xe,snap:Fe,goTo:ue,zoom:k,hit:be,update:Xe,get moving(){return W>.004||S}}}var xc=new Map;async function hx(i,e){for(let t=0;t<2;t++)try{let n=await fetch(i,{cache:t?"reload":"default"});if(!n.ok)throw new Error("媒体加载失败 "+n.status);let s=await n.arrayBuffer();if(s.byteLength!==e)throw new Error("媒体包不完整");return s}catch(n){if(t)throw n;await new Promise(s=>setTimeout(s,500))}}async function yc({url:i,start:e,end:t,size:n}){if(!xc.has(i)){let r=hx(i,n).catch(o=>{throw xc.delete(i),o});xc.set(i,r)}return(await xc.get(i)).slice(e,t)}var qf=`
uniform float uHeight,uReflecting;
varying vec2 vPaper;
varying float vDist;
void main(){
vec4 foot=modelViewMatrix*vec4(0.,0.,0.,1.);
vPaper=vec2((uv.x-.5)*2.08,uv.y*1.31-.113);
vDist=-foot.z;
foot.xy+=vPaper*uHeight*mix(1.,-1.,uReflecting);
gl_Position=projectionMatrix*foot;
}
`;var Xf=`uniform sampler2D uSheetA,uSheetB,uNoise;
uniform vec4 uPlaceA,uPlaceB,uCropA,uCropB;
uniform float uTime,uOpacity,uChange,uNight,uHeight,uTurn,uDrift,uSeed;
uniform vec2 uWeather,uTexel;
uniform vec3 uColor;
varying vec2 vPaper;
varying float vDist;
vec4 ink(sampler2D sheet,vec4 rect,vec4 placement,vec2 q){
vec2 uv=placement.xy+q*placement.zw;
vec2 test=min(uv-rect.xy,rect.zw-uv);
vec3 c=texture2D(sheet,uv,-.616).rgb;
float within=smoothstep(.00017,.0032,min(test.x,test.y));
float strength=max(max(c.r,c.g),c.b);
float a=within*smoothstep(.017,.142,strength)*mix(.72,.998,smoothstep(.07,.386,strength));
vec3 hue=mix(c*1.13,max(vec3(.0),c-.032),.536);
return vec4(hue*a,a);
}
void main(){
vec2 q=vPaper*vec2(uTurn,1.);
vec4 color=ink(uSheetA,uCropA,uPlaceA,q);
if(uChange>.0001){
vec4 next=ink(uSheetB,uCropB,uPlaceB,q);
color=mix(color,next,uChange);
}
if(color.a<.002)discard;
float clock=uTime;
vec3 c=color.xyz/max(.001,color.a);
float light=max(max(c.r,c.g),c.b);
vec2 z=q+vec2(uSeed,.031*uSeed);
vec2 dust=texture2D(uNoise,z*.617+vec2(.011,-.027)*clock).rb;
float sparkle=texture2D(uNoise,z*1.141).a;
float arc=.5+.5*sin(clock*2.657+q.y*9.97+q.x*6.43+uSeed+3.921*dust.r);
float glimmer=.084*arc+pow(arc,5.)*sparkle*sparkle*.486;
float bright=smoothstep(.051,.597,light);
float dusk=smoothstep(.05,.48,uNight)*(1.-smoothstep(.48,1.,uNight));
vec3 tint=mix(vec3(1.),vec3(1.13,.97,.796),dusk*.61);
vec3 lit=c*c*1.473+uColor*(.028+.117*bright);
lit+=uColor*(.239+bright*.827)*glimmer;
lit*=tint;
lit*=1.-.146*uNight-.084*uWeather.x;
float dissolve=1.-uOpacity;
float fade=1.-smoothstep(.0,1.,dissolve);
float grain=texture2D(uNoise,z*.231+clock*vec2(.001,-.013)).x;
float noise=.727*grain+.273*dust.x;
float d=mix(noise,1.-q.y,.474);
float veil=smoothstep(d-.236,d+.22,uOpacity*1.39-.189);
float rim=(1.-abs(2.*veil-1.))*smoothstep(.0,.1,dissolve);
lit+=uColor*1.027*rim;
float alpha=mix(veil,fade,.285)*color.a;
gl_FragColor=vec4(lit,alpha);
}
`;var Yf=`uniform float uHeight,uTime,uSeed,uOpacity,uReflecting,uTurn,uDrift;
uniform vec2 uTexel;
uniform vec3 uColor;
varying vec4 vGlow;
void main(){
float p=position.x,s=position.y,d=position.z;
float clock=uTime+uSeed;
float loss=1.-uOpacity;
float alpha=sin(3.14159265*loss);
float wave=fract(clock*(.129+.268*d)+s*18.64);
float lift=smoothstep(.0,1.,wave);
float a=6.2831853*p+.926*sin(s*2.69-clock*.576)+lift*1.24;
float span=(.089+.121*(1.-s))*(.64+.543*d);
float spin=alpha*(.081+.332*loss)*(d+.366);
vec2 q=vec2(sin(a)*span,s);
float breeze=lift*(.114+.27*d+uDrift*.304);
q+=vec2(-breeze*(1.-s)+spin*cos(a+clock),.092*lift+spin*(.75+s*.55));
q.x+=.063*sin(wave*4.+s*3.7+clock*.624)*wave;
q.x*=uTurn;
vec4 foot=modelViewMatrix*vec4(0.,0.,0.,1.);
foot.xy+=q*uHeight*mix(1.,-1.,uReflecting);
gl_Position=projectionMatrix*foot;
float h=projectionMatrix[1][1]*uHeight/(-2.*foot.z*uTexel.y);
float radius=clamp(.0061*h,.79,2.47);
float light=pow(max(0.,sin(clock*2.19+83.067*s)),8.);
float live=smoothstep(.0,.189,wave)*(1.-smoothstep(.55,1.,wave));
float seed=fract(d*274.19);
float amount=.068+.638*alpha+.051*uDrift;
if(seed>amount){gl_Position=vec4(0.,0.,-2.,1.);gl_PointSize=1.;return;}
gl_PointSize=radius*(1.+.968*light)*(.681+.776*p);
float fade=smoothstep(.011,.173,uOpacity);
vGlow=vec4(uColor*(1.99+light*2.46),live*fade*(.37+.412*light));
}
`;var Zf=`varying vec4 vGlow;
void main(){
vec2 p=gl_PointCoord*2.-1.;
float r=dot(p,p);
gl_FragColor=vec4(vGlow.rgb,vGlow.a*(1.-smoothstep(0.,1.,r)));
}
`;var Jf={url:"./assets/38aa023ea2025d2f.bin",start:0,end:367080,size:1779268};var $f={url:"./assets/38aa023ea2025d2f.bin",start:1433336,end:1779268,size:1779268};var Kf={url:"./assets/38aa023ea2025d2f.bin",start:1021250,end:1433336,size:1779268};var jf={url:"./assets/8dabc481bc3f3ebd.bin",start:0,end:419796,size:2090358};var Qf={url:"./assets/38aa023ea2025d2f.bin",start:367080,end:1021250,size:1779268};var ed={url:"./assets/8dabc481bc3f3ebd.bin",start:419796,end:965260,size:2090358};var td={url:"./assets/8dabc481bc3f3ebd.bin",start:1452322,end:1751766,size:2090358};var nd={url:"./assets/8dabc481bc3f3ebd.bin",start:965260,end:1452322,size:2090358};var id={url:"./assets/8dabc481bc3f3ebd.bin",start:1751766,end:2090358,size:2090358};var gx={horizon:Jf,closer:jf,pilgrims:Kf,tea:$f,mist:Qf,embrace:ed,passage:td,rush:id,laugh:nd},_c={},On=i=>({value:i});async function vx(i){let e=new Image,t=gx[i];if(typeof t=="string")e.src="data:image/png;base64,"+t,await e.decode();else{let s=await yc(t),r=URL.createObjectURL(new Blob([s],{type:"image/webp"}));try{e.src=r,await e.decode()}finally{URL.revokeObjectURL(r)}}let n=new pn(e);return n.name=i,n.needsUpdate=!0,n}var xx=i=>_c[i]??(_c[i]=vx(i).catch(e=>{throw delete _c[i],e}));async function rd(i){let t=i?["closer","embrace","passage","rush","laugh"]:[...["mist"],"tea","pilgrims","horizon"],n=Object.fromEntries(await Promise.all(t.map(async u=>[u,await xx(u)])));function s(u,f,h,d,p,v,g,m){let y=n[u],{width:_,height:x}=y.image;return{image:y,place:new mt(f/_,1-h/x,d/_,d/x),crop:new mt(p/_,1-m/x,g/_,1-v/x)}}let r=i?[]:[s("mist",223,848,816,0,0,383,879),s("mist",565,849,817,388,0,684,870),s("mist",928,854,830,685,0,1041,878),s("mist",1273,846,803,1043,0,1402,871),s("mist",1620,845,831,1404,0,1774,871)];if(!i){let u=[0,1].map(v=>[0,1,2].map(g=>{let m=[39,593,1153,1706],y=[279,837,1397][g];return s("tea",y,v?858:408,v?416:385,m[g],v?432:0,m[g+1],v?893:426)})),f=[0,1].map(v=>[0,1,2,3,4].map(g=>{let m=[0,377,629,987,1243,1610],y=[217,518,833,1126,1412][g];return s("pilgrims",y,v?944:429,v?472:418,m[g],v?452:0,m[g+1],v?977:450)})),h=f.map(v=>[v[0],v[1],v[2],v[1]]),d=[0,1].map(v=>{let g=[0,342,651,957,1261,1625],y=(v?[208,517,810,1106,1421]:[209,514,809,1117,1418]).map((x,w)=>s("horizon",x,v?925:427,v?472:415,g[w],v?444:0,g[w+1],v?968:441)),_=x=>{let w=x.place.clone();return w.z*=-1,{...x,place:w}};return[...y,_(y[3]),_(y[2]),_(y[1])]}),p=f.map(v=>v[4]);return{rest:r,sip:u,walk:h,watch:d,bow:p}}let o=[s("embrace",385,806,785,0,0,720,836),s("closer",280,508,484,0,0,492,530),s("closer",714,508,484,495,0,937,530),s("closer",1157,508,484,942,0,1402,530),s("closer",262,1079,530,0,532,485,1122),s("closer",709,1079,530,486,532,944,1122),s("closer",1160,1079,530,949,532,1402,1122),s("embrace",1629,806,786,1312,0,1881,836)],a=[0,1,2].map(u=>[0,1,2,3].map(f=>{let h=[0,342,689,1041,1391],d=[188,532,891,1233][f],p=[356,728,1112][u],v=[0,370,744,1131];return s("passage",d,p,[343,346,352][u],h[f],v[u],h[f+1],v[u+1])})),l=[0,1,2].map(u=>[0,1,2,3].map(f=>{let h=[0,392,727,1127,1463],d=[0,356,708,1075],p=[222,591,951,1332][f],v=[329,674,1035][u];return s("rush",p,v,[307,306,315][u],h[f],d[u],h[f+1],d[u+1])})),c=[265,682,1098,1526].map((u,f)=>{let h=[0,456,878,1288,1774];return s("laugh",u,864,841,h[f],0,h[f+1],887)});return{rest:r,hug:o,walk:a,run:l,smile:c}}var yx=new Ii(1,1),sd={transparent:!0,depthTest:!0,depthWrite:!1,blending:rs,blendSrc:ji,blendDst:Qi,blendSrcAlpha:os,blendDstAlpha:Un},_x=[15592186,5306548,8625624,16759378,11582167,15331071];function bx(i){let e=it(79342+i*7),t=new Float32Array(1920*3);for(let s=0;s<t.length;s++)t[s]=e();let n=new jt;return n.setAttribute("position",new en(t,3)),n}function bc(i,e,t){let n=new si;return n.name=t,i.eye.layers.enable(4),(e?i.westWorld:i.world).add(n),n}function Vs(i,e,t,n){let s=new si;s.visible=!1;let{u:r}=i,o={uSheetA:On(null),uSheetB:On(null),uCropA:On(null),uCropB:On(null),uPlaceA:On(null),uPlaceB:On(null),uTurn:On(1),uOpacity:On(0),uChange:On(0),uColor:On(ce(_x[t])),uHeight:On(n),uDrift:On(0),uSeed:On(t*2.637),uTime:r.uTime,uReflecting:r.uReflecting,uNoise:r.uNoise,uWeather:r.uWeather,uNight:r.uNight,uTexel:r.uTexel},a=new xt({...sd,uniforms:o,vertexShader:qf,fragmentShader:Xf}),l=new qt(yx,a),c=new Pi(bx(t),new xt({...sd,uniforms:o,vertexShader:Yf,fragmentShader:Zf,blendDst:Un}));for(let f of[l,c])f.layers.set(4),f.frustumCulled=!1,f.renderOrder=f===l?47:48,s.add(f);e.add(s);function u(f,h,d,p=d,v=0,g=1,m=1,y=0){s.position.copy(f),s.visible=g>1e-4,s.visible&&(o.uTurn.value=h,o.uSheetA.value=d.image,o.uSheetB.value=p.image,o.uPlaceA.value=d.place,o.uPlaceB.value=p.place,o.uCropA.value=d.crop,o.uCropB.value=p.crop,o.uChange.value=Ue(v),o.uOpacity.value=Ue(g),o.uHeight.value=n*m,o.uDrift.value=y)}return{show:u,hide(){s.visible=!1},group:s,position:s.position,role:t,height:n}}function Mc(i,e){let t=Math.floor(e),n=(t%i.length+i.length)%i.length;return[i[n],i[(n+1)%i.length],oe(.58,1,e-t)]}function Mx(i,e){let t=new ln(["一叶乌篷","画舫","渔舟","兰舟"][i],11500),n=it(2834+i);e||(t.precision=2048);let s=ce(4272170),r=ce(9130546),o=ce(13276510),a=ce([3749685,3887175,7820852,3228499][i]),l=ce([10495507,11744536,7287065,10893338][i]);t.bud(C(),0,0,an);let c=p=>.338-.265*(p/1.25)**2,u=p=>.148+.111*(p/1.245)**4;for(let p of[-1,1]){let v=(g,m)=>C(p*c(g)*(.59+.41*m),-.137+(u(g)+.137)*m,g);for(let g=0;g<4;g++){let m=[];for(let y=0;y<=24;y++){let _=(y-12)*.104,x=g*.25,w=v(_,x),T=v(_,x+.25);if(y){let A=v(_-.104,x),P=v(_-.104,x+.25);t.face(A,w,T,P,Te(r,.532+.113*g)),g===3&&(gt(t,P,T,.031,.036,s),gt(t,te(P,0,.023),te(T,0,.023),.038,.018,o))}m.push(w)}g>0&&ut(t,m,g===3?.008:.005,g===3?l:s,5)}for(let g of[-1.194,-.927,-.628,-.298,.085,.418,.83,1.122])gt(t,v(g,.03),v(g,1),.021,.024,s)}for(let p=0;p<32;p++){let v=(p-16)*.078,g=v+.075,m=(y,_)=>C(_*c(y)*.91,u(y)-.077,y);t.face(m(v,-1),m(g,-1),m(g,1),m(v,1),Je(8606263,11630417,n()))}for(let p of[-1,1])Ot(t,C(0,.133,p*1.234),.156,.262,.043,r),Ot(t,C(0,.264,p*1.247),.189,.034,.074,s),Ot(t,C(0,.293,p*1.25),.139,.029,.049,l);for(let p of[-.778,-.48,.306,.621])Ot(t,C(0,.166,p),c(p)*1.811,.034,.164,Te(r,1.235));let f=(p,v,g=0)=>C((.334+g)*ge(v),.296+(.383+g)*Q(v),p);for(let p of[-1,1]){for(let v of[-.709,-.394,-.055,.317])at(t,C(.296*p,.143,v),C(.324*p,.339,v),.014,o,6);gt(t,C(.328*p,.29,-.738),C(.328*p,.29,.366),.031,.036,l),gt(t,C(.323*p,.323,-.738),C(.323*p,.323,.366),.029,.027,o)}for(let p=0;p<36;p++){let v=p/36*He,g=(p+1)/36*He,m=Te(a,n(.77,1.13));t.face(f(-.758,v),f(.38,v),f(.38,g),f(-.758,g),m),p%2===1&&at(t,f(-.763,v,.004),f(.383,v,.004),.0041,Te(a,1.296),5)}for(let p of[-.761,-.732,-.52,-.147,.122,.346,.378]){let v=[];for(let g=0;g<=30;g++)v.push(f(p,g/30*He,.006));ut(t,v,.009,p<-.682||p>.329?o:s,6)}for(let p of[-1,1]){let v=C(.245*p,.384,.413);at(t,te(v,0,.148),te(v,0,-.091),.004,s,5),t.kind=cs,ct(t,v,.052,.063,.052,l,12,8),t.kind=ei;for(let g of[-.067,.052])at(t,te(v,0,g),te(v,0,g+.015),.03,o,8);at(t,te(v,0,-.066),te(v,0,-.148),.004,l,5,.012)}t.kind=an,at(t,C(-.183,.108,-.959),C(-.213,.283,-.959),.016,o,8);let h=t.len,d=C(-.215,.28,-.96);at(t,te(d,.124,.176,.307),te(d,-.29,-.397,-.719),.013,o,8,.016),gt(t,te(d,-.194,-.269,-.498),te(d,-.331,-.456,-.804),.088,.016,r);for(let p=0;p<t.len;p++)t.data[p*18+15]+=(p<h?128:256)+i*16;return t}var Sc=i=>{let e=new Es(i.map(([t,n])=>C(t,0,n)),!0,"centripetal");return e.arcLengthDivisions=460,e},Sx=[Sc([[.164,-1.96],[.155,1.97],[.536,4.38],[-1.7,7.53],[-6.822,6.562],[-4.6,3.465],[-1.795,2.91],[-.395,1.83],[-.456,-1.978],[-2.45,-4.1],[-5.416,-6.47],[-2.719,-8.381],[1.841,-6.415]]),Sc([[4.98,-4.86],[11.78,-6.871],[15,-13.63],[7.5,-16.92],[-5.23,-15.8],[-7.7,-11.65],[2.384,-9.712]]),Sc([[-7.47,8.624],[-10.828,9.1],[-9.05,11.698],[-3.16,11.19],[-1.53,9.53]]),Sc([[4.385,4.21],[7.852,2.483],[10.57,4.746],[9.816,8.289],[5.586,9.491],[3.659,6.691]])],Kl=[.839,.035,.036,.426];function od(i,e,t){let n=e?i.addWest:i.add,{u:s}=i,r=Array.from({length:4},(v,g)=>{let m=n(Mx(g,e));m.visible=!1;let y=Sx[g],_=e?y.getLength():2*He/.087;return{mesh:m,route:y,length:_,s:Kl[g]*_,pace:e?.729-.057*g:.651}}),o=0,a=t.boatMode==="moor"?0:1,l=-100,c=-100,u=0;function f(v){if(!t.boats||t.boatMode==="moor")return;l=v;let g=r[0],m=g.s%g.length,_=([0,.535,1].find(x=>x*g.length>m+.15)??1)*g.length-m;c=v+Math.min(12,Math.max(1,_/1.713))}function h(v,g){let m=Ue(v-o,0,.144);o=v;let y=t.boatMode==="moor"?0:t.boatMode==="slow"?.441:1;a+=(y-a)*(1-Math.exp(-2.1*m)),u+=m*a;let _=oe(2.67,4.53,g);for(let x=0;x<r.length;x++){let w=r[x],T=s.uFleet.value[x],A=s.uBobs.value[x],P=s.uTrails.value[10+x],b=w.mesh;b.visible=x<t.boats&&_>.001;let S=e&&x===0&&y?Math.max(0,Math.min(1,(c-v)*.884,(v-l)*1.782)):0,L=a+S*(2.5-a);if(w.s=(w.s+m*w.pace*L)%w.length,!b.visible){T.w=P.w=0;continue}let N=w.s/w.length,E,D;if(e)E=w.route.getPointAt(N),D=w.route.getTangentAt(N);else{let O=[.348,2.051,3.384,-1.258][x]+(w.s-Kl[x]*w.length)*.087,X=11.821+x*.247,V=7.746+x*.246;E=C(X*ge(O),0,V*Q(O)),D=C(-X*Q(O),0,V*ge(O))}let F=Math.atan2(D.x,D.z),B=(e?1:.784)*[1,.93,.842,1.062][x],z=_*Ue(L,0,1.27);T.set(E.x,E.z,F,z),x||!e?P.set(E.x,E.z,F,-z*B):P.w=0,A.set(.013*Q(v*1.726+x)+.009*ge(v*1.062+x),.006*Q(v*3.621+x)-.784*(1-_),.026*ge(v*2.681-x)+.015*Q(v*1.363+x),B)}s.uVessel.value.copy(s.uFleet.value[0]),s.uRowing.value=u}function d(v){r.forEach((g,m)=>g.s=(Kl[m]*g.length+g.pace*v)%g.length)}function p(){l=c=-100,d(0)}return{sail:f,update:h,reset:p,boats:r,seek:d}}var ad=`uniform float uNight,uTime,uCover,uWest,uReflecting;
uniform vec2 uWeather;
uniform vec3 uLamp;
uniform sampler2D uNoise;
centroid varying vec3 vPos,vNormal,vTint;
centroid varying vec2 vUv;
centroid varying float vKind;
varying float vLife;
void main(){
if(vLife<.001||vPos.y<-.012)discard;
if(vLife<.999){
float cell=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
if(cell>vLife)discard;
}
vec3 V=normalize(cameraPosition-vPos);
vec3 n=normalize(vNormal);
if(dot(V,n)<0.)n=-n;
float sky=.5+.5*n.y;
float rain=uWeather.x,snow=uWeather.y,storm=rain+snow;
float night=smoothstep(.404,1.,uNight);
float sunset=smoothstep(.04,.477,uNight)*(1.-smoothstep(.53,.971,uNight));
float light=shadow(vPos,n);
vec3 surface=vTint*vTint;
vec3 bounce=mix(vec3(.231,.239,.227),vec3(.43,.523,.619),sky);
bounce=mix(bounce,vec3(.322,.401,.473)*(.79+.32*sky),storm);
bounce+=vec3(.118,.142,.224)*snow;
vec3 sun=mix(vec3(1.76,1.56,1.38),vec3(2.27,.918,.334),sunset);
vec3 col=surface*(bounce+(.054+.9*light)*sun*(.14+.86*max(0.,dot(n,uSun)))*(1.-.921*storm));
float rim=pow(clamp(1.-dot(n,V),0.,1.),3.);
col+=vec3(.222,.176,.116)*rim*(.09+.611*light)*(.281+.721*sky);
float shine=pow(max(0.,dot(n,normalize(uSun+V))),36.);
col+=sun*.067*light*shine;
if(uWest<.5){
float lantern=1./(1.+1.73*dot(uLamp-vPos,uLamp-vPos));
col*=mix(vec3(1.),vec3(1.13,.59,.422),sunset*.533);
col=mix(col,surface*vec3(.147,.232,.412)+vec3(.014,.031,.086)*rim,night);
col+=surface*vec3(2.4,.965,.28)*lantern*(night+.65*sunset);
}
float d=distance(cameraPosition,vPos);
float mist=1.-exp(-max(.0,d-(uWest>.5?13.:32.))*(.0015+.009*rain+.004*snow));
vec3 skyFog=mix(vec3(.181,.324,.427),vec3(.61,.711,.806),snow);
col=mix(col,skyFog*(1.-.912*night),mist);
col/=1.+max(vec3(0.),col-.67)*.344;
gl_FragColor=vec4(max(col,0.),mix(min(.993,.01/gl_FragCoord.w),1.,uReflecting));
}
`;var ld=C(),Tx=C(),cd=new jn,Ax=new Gn,jl=new Ct;function Ex(i,e=ld,t=0,n=0,s=0,r=1,o=new Ct){return cd.setFromEuler(Ax.set(n,t,s,"YXZ")),jl.compose(e,cd,typeof r=="number"?Tx.setScalar(r):r),i?o.multiplyMatrices(i,jl):o.copy(jl)}function ud(i,e){let t=new Float32Array(1280),n=new Ri(t,4,80,on,Wn);n.generateMipmaps=!1,n.needsUpdate=!0;let s=new xt({uniforms:i.u,vertexShader:fo+gc,fragmentShader:vi+ad,side:Rt}),r=0;function o(){if(r>=80)throw Error("Joint limit");let u=r++,f=new Ct;function h(d,p=1){let v=u*16;return t.set(d.elements,v),t[v+3]=p,d}return{id:u,draw(d){return d.bud(ld,0,0,-1-u),d},at(d,p,v=0,g=0,m=0,y=1,_=1){return h(Ex(d,p,v,g,m,y,f),_)}}}function a(u,f=3e3){return new At(u,f,!1)}function l(u){let f=u.finish(s);return f.renderOrder=4,(e?i.westWorld:i.world).add(f),f}function c(){i.u.uJoints.value=n,n.needsUpdate=!0}return{joint:o,group:a,mount:l,commit:c,west:e}}function wc(i,e,t,n){let s=(v,g)=>v+(g-v)*Math.random(),r=-1,o=0,a=!1,l=0;function c(v=!1){let g=i[e]==="often";o=v?g?s(3,7):s(9,21):g?s(10,25):s(39,94)}function u(){r=-1,a=!1,l=0,c(!0)}function f(v=!0,g=!1){r=l=0,a=v,n(v,g)}function h(v){e===v&&(r<0?c(!0):!a&&i[e]==="off"&&(l=1))}function d(v,g){g&&(r>=0?(r+=v,l>0&&(l+=v*1.35),(r>t||l>=2)&&(r=-1,a=!1,c())):i[e]!=="off"&&(o-=v)<=0&&f(!1))}function p(v){if(v<0)return u();f(!0,!0),r=v}return u(),{start:f,change:h,reset:u,update:d,seek:p,get age(){return r},get manual(){return a},get opacity(){return Ue(2-l)}}}var Rr=ce(1513512),Tc=ce(16773586),mo=ce(13992488),Hs=ce(16776172),hd=ce(14705699),Ql=ce(2454371),fd=ce(10044188),go=[-1,1];function Yn(i,e,t,n,s,r,o=.13,a){let l=t.clone().sub(e),c=l.clone().cross(s).normalize().multiplyScalar(n),u=s.clone().normalize(),f=e,h=e,d=e;for(let p=1;p<=5;p++){let v=p/5,g=le(Ze(e,t,v),u,n*o*Q(He*v)),m=.07+.93*Q(v*He)**.72,y=le(g,c,-m),_=le(g,c,m),x=le(g,u,n*.19*m);i.face(f,y,x,d,r),i.face(d,x,_,h,Te(r,.931)),f=y,h=_,d=x}a&&at(i,e,t,n*.055,a,4,5e-4)}function dd(i,e,t){let n=i.joint(),s=i.joint(),r=t?ce(7352386):ce(8811616),o=t?ce(2504266):ce(6773585),a=t?ce(15121280):ce(12361598),l=t?ce(1461578):ce(8286822),c=t?ce(15221286):ce(10051415);n.draw(e),ct(e,C(0,.068,-.081),.205,.157,.359,a,16,8),ct(e,C(0,.121,.113),.177,.157,.184,r,14,8),ct(e,C(0,.18,-.085),.179,.103,.298,o,16,8),ct(e,C(0,.04,.084),.168,.104,.202,Tc,12);for(let u of go){let f=C(u,.36,0);for(let d=0;d<4;d++){let p=d*.038;Yn(e,C(u*p,.17,-.206),C(u*p*1.25,.212-.02*d,-.559+.019*d),.048,C(0,1,0),d===3?Hs:o,.28)}let h=(d,p,v)=>ut(e,[C(u*.182,.086,d+.036),C(u*.178,.162,d),C(u*.143,.221,d-.047),C(u*.095,.24,d-.079)],[v,v*1.16,v,v*.48],p,6);if(t){h(.106,Rr,.014),h(.077,Hs,.013),h(.044,Rr,.015),h(.019,Tc,.01);for(let v=0;v<5;v++){let g=.073+v*.018;ut(e,[C(u*.198,g,.018-v*.004),C(u*.205,g,-.083),C(u*.187,g,-.19)],.0032,fd,4)}let d=C(u*.152,.212,-.069),p=C(u*.183,.452,-.331);Yn(e,d,p,.093,f,Rr,.37),Yn(e,te(d,u*.017,.002,0),te(p,u*.016,-.007,.008),.084,f,hd,.34,mo),ut(e,[te(d,u*.014,.018,.011),C(u*.193,.32,-.076),C(u*.204,.418,-.193),te(p,u*.013)],[.012,.014,.009,.002],mo,5),Yn(e,C(u*.166,.194,.023),C(u*.154,.253,-.35),.038,f,Ql,.2)}else{for(let d=0;d<3;d++)for(let p=0;p<6;p++){let v=.103-p*.046-d*.025;ct(e,C(u*(.207-.44*(v+.065)**2-d*.005),.068+d*.037,v),.005,.01,.018,Tc,6,4)}Yn(e,C(u*.154,.198,.018),C(u*.136,.216,-.387),.059,f,Ql)}}s.draw(e),ut(e,[C(0,-.049,-.04),C(0,.052,-.008),C(0,.122,.043)],[.112,.111,.088],r,12),ct(e,C(0,.139,.031),.124,.121,.135,t?fd:l,18,10),ct(e,C(0,.198,.013),.116,.078,.144,l,16,9),ct(e,C(0,.127,.174),.07,.026,.095,c,14,7),ct(e,C(0,.125,.251),.044,.015,.026,t?mo:Rr,10,5);for(let u of go){let f=C(u,0,0);if(t){for(let p=0;p<5;p++){let v=C(u*(.109-.007*p),.128,.085-.004*p);Yn(e,v,C(u*(.119-.008*p),.037-.017*p,-.192+.031*p),.031,f,p%2?mo:hd,.27)}Yn(e,C(u*.06,.244,.077),C(u*.091,.172,-.229),.042,f,Ql,.17)}let h=t?Tc:Hs,d=C(u*.108,.164,.093);ut(e,[C(u*.102,.166,.137),te(d,u*.004,.015),C(u*.112,.183,.009),C(u*.102,.155,-.096),C(u*.077,.138,-.207)],t?[.01,.034,.037,.03,.005]:[.007,.018,.011,.009,.002],h,7),ct(e,d,.016,.027,.029,h,10,6),ct(e,te(d,u*.01),.014,.018,.018,Rr,10,6),ct(e,te(d,u*.023,.007,.004),.004,.004,.004,Hs,6,4)}return function(f,h,d,p,v,g,m,y){let _=.026*Q(4.9*p)+.278*v,x=n.at(null,C(f,.004*Q(p*3.73)-.008*v,h),d,_,.045*ge(p*2.7),g,m);s.at(x,C(0,.183-.063*v,.14+.048*v),y,.04*Q(2.684*p)+1.211*v,.064*Q(p*1.22),1,m)}}var Cx=[[[-.855,4.956,1.192,.48],[-5.391,-5.639,.968,.331,-.436],[5.857,-5.515,.967,.484,.394],[-8.967,2.977,.319,.888,-.371],[9.516,.37,.447,1.283]],[[-3.1,5.13,1.212,.674],[3.65,-3.174,1.375,.472],[1.356,7.65,.359,.847],[-5.913,-3.221,1.019,.483],[6.99,5.782,1.285,.849]]];function md(i,e,t){let n=+(t.duckMode==="circle"),s=+(t.duckMode==="dive"),r=Cx[+e.west].map(([c,u,f,h,d=0],p)=>{let v=e.group("鸳鸯 · "+(p+1),8200),g=[dd(e,v,!0),dd(e,v,!1)];return{mesh:e.mount(v),x:c,z:u,rx:f,rz:h,tilt:d,phase:p*2.141+1.1,play:0,impulse:0,birds:g}});function o(c){for(let u of r){let f=Mn(u.x-c.x,u.z-c.z);u.mesh.visible&&f<3.98&&(u.impulse=1-oe(1,4,f))}}function a(c,u,f){n+=(+(t.duckMode==="circle")-n)*(1-Yt(-u*2.52)),s+=(+(t.duckMode==="dive")-s)*(1-Yt(-u*2.13));let h=oe(3.47,4.918,f);r.forEach((d,p)=>{let{mesh:v,x:g,z:m,rx:y,rz:_,tilt:x,birds:w}=d,T=i.u.uTrails.value;if(v.visible=p<t.pairs&&h>.001,!v.visible){T[p*2].w=T[p*2+1].w=0;return}let A=1+.75*d.impulse-.481*s;d.impulse*=Yt(-.73*u),d.phase+=u*A*(.223+.041*Q(p*16.5+c*.63)),d.play+=u*n*(1.097+.156*Q(c*.72)+.771*d.impulse),d.play>He&&(d.play-=bt),t.duckMode!=="circle"&&(d.play*=Yt(-2.444*u));let P=d.phase,b=Qn(-y*Q(P),_*ge(P))-x,S=b+d.play,L=g+y*ge(P)*ge(x)-_*Q(P)*Q(x),N=m+_*Q(P)*ge(x)+y*ge(P)*Q(x),E=.19+.036*Q(.71*c+p)+.122*n,D=1-n;for(let F=0;F<2;F++){let B=F===0?1:-1,z=ge(S)*E+D*.101*Q(b),O=-Q(S)*E+D*.101*ge(b),X=L+B*z,V=N+B*O,W=c+.119*p+2.423*F+p*3.145,$=oe(rt(.957,.566,s),1,ge(.965*W+.576*Q(W*.571))),re=S+(F?0:He*n)+.142*Q(2.361*W)+.076*Q(1.272*W),Se=(e.west?.353:.372)*(F?.918:1);w[F](X,V,re,W,$,Se,h,-B*.196+.278*Q(1.588*W)),T[p*2+F].set(X,V,re,h*(.945-.343*s+.145*d.impulse))}})}function l(){r.forEach((c,u)=>{c.phase=u*2.141+1.1,c.play=c.impulse=0})}return{pairs:r,update:a,visit:o,reset:l}}var xi=ce(16382189),pd=ce(12568525),us=ce(2369331);function Rx(i,e){let t=i.joint(),n=i.joint();t.draw(e),ct(e,C(),.072,.074,.187,xi,14,8),ct(e,C(0,.012,.106),.052,.061,.103,Hs,10,6);for(let o of go){let a=C(o*.024,-.061,-.234),l=C(o*.032,-.052,-.476);at(e,C(o*.036,-.038,-.054),a,.013,us,6,.007),at(e,a,l,.006,us,6,.004),ct(e,a,.01,.009,.012,us,6,4);for(let c=-1;c<=1;c++)at(e,l,te(l,c*.012,-.014,-.072+Math.abs(c)*.015),.003,Rr,4,.001);for(let c=0;c<5;c++)Yn(e,C(o*.03,.012,-.085),C(o*c*.016,.016-c*.009,-.249+c*.013),.023,C(0,1,0),c<3?xi:pd)}n.draw(e);let s=[C(0,0,0),C(0,.003,.087),C(0,.021,.162),C(0,.025,.301)];ut(e,s,[.04,.025,.021,.019],[Hs,xi,us,us],9),ut(e,s.map(o=>te(o,0,.014)),[.023,.016,.012,.009],xi,7),ct(e,C(0,.026,.304),.031,.034,.052,us,12,8),ct(e,C(0,.052,.309),.025,.014,.038,ce(13446168),10,6),at(e,C(0,.025,.329),C(0,.011,.459),.016,ce(8679497),7,.0015);for(let o of go)ct(e,C(o*.028,.036,.316),.004,.004,.004,mo,6,4),ut(e,[C(o*.008,.038,.179),C(o*.014,.045,.254),C(o*.024,.043,.297)],[.011,.012,.005],xi,6);let r=go.map(o=>{let a=i.joint(),l=i.joint(),c=C(0,1,0);a.draw(e);let u=C(o*.309,.009,.026);ut(e,[C(),C(o*.148,.015,-.006),u],[.051,.037,.018],xi,8);for(let f=0;f<=9;f++){let h=f/9,d=C(o*.3*h,.019,.023*h),p=C(o*(.063+.238*h),-.018,-.216+.042*ge(He*h));Yn(e,d,p,.034,c,f<6?us:Te(us,1.21),.24),Yn(e,te(d,0,.01,.022),Ze(d,p,.636),.034,c,f%2?Hs:xi,.37)}l.draw(e),ut(e,[C(),C(o*.138,-.016,-.014),C(o*.237,-.026,-.049)],[.021,.018,.008],xi,7);for(let f=0;f<=10;f++){let h=f/10,d=C(o*.203*h,.007,-.029*h),p=C(o*(.018+.381*Q(h*1.56)),-.041-.036*h,-.259+.171*h*h-.021*Q(h*He));Yn(e,d,p,.034-.014*h,c,f%2?pd:xi,.21),Yn(e,te(d,0,.004,.013),Ze(d,p,.694),.03-.009*h,c,xi,.44)}return(f,h,d,p)=>{let v=.19+d*(.724*Q(h)-.056),g=a.at(f,C(o*.043,.012,.077),o*.093,.06,v*o,1,p);l.at(g,u,o*(.071+.146*d*ge(h)),.031,o*(-.264+d*.427*Q(h-1.126)),1,p)}});return(o,a,l,c,u,f)=>{let h=t.at(null,o,a,.037+.072*c*ge(l),.077*Q(l*.148),u,f);n.at(h,C(0,.012,.138),.042*Q(l*.171),-.061-.066*c*ge(l),0,1,f);for(let d of r)d(h,l,c,f)}}function gd(i,e,t){let n=e.group("鹤过云汀",39100),s=Array.from({length:7},()=>Rx(e,n)),r=e.mount(n),o=1,a=7,l=0,c=0,u=14.5,f=wc(t,"cranes",u,(d,p)=>{o=p||Math.random()<.5?1:-1,a=p||d?7:5+Math.floor(Math.random()*3);let v=i.eye.position;l=d?0:Qn(v.x,v.z),c=p?0:Math.random()*.43-.25});function h(d,p,v){f.update(p,v>5.78);let g=f.age;if(r.visible=g>=0&&v>4,!r.visible)return;let m=g/u,y=f.opacity*oe(0,.1,m)*oe(1,.91,m),_=(m*37.6-16.46)*o;for(let x=0;x<s.length;x++){let w=x%2?1:-1,T=Math.ceil(x/2),A=_-o*(T*1.422+.121*Q(g*1.782+x*1.92))+o*(x%2?.329:0),P=-.293+w*T*1.159+.933*Q(.147*A)+.166*Q(x*19.3+g*.743),b=g*(7.421+x*.116)+x*12.175+Q(x*4.69+g*.81),S=oe(-.57,.24,Q(.974*g-x*.51)+.33*ge(.72*g)),L=5.63+c+.164*Q(A*.284+x*.184)-P*.112-.146*T-.064*S*Q(b-.38),N=C(A*ge(l)+P*Q(l),L,-A*Q(l)+P*ge(l));s[x](N,l+o*He*.5-.137*ge(A*.147)*o,b,S,1.117+.15*ge(x*36.71),x<a?y:0)}}return{event:f,mesh:r,update:h}}var eu=(kt-Bt)/4,tu=.077,Px=19.9,Ix=10.07;function Lx(i,e){let s=(1-.0815*e)/.813;return i<.163?e*i+.5*(s-e)*i*i/.163:i>1-.211?1-.5*s*(1-i)*(1-i)/.211:s*i-.5*.163*(s-e)}function vd(i,e,t){let n=bc(i,!0,"断桥 · 相会"),s=Vs(i,n,0,.826),r=Vs(i,n,1,.779),o=Vs(i,n,2,.874),a=Vs(i,n,5,.885),l=[s,o,r],c=1,u=1,f=wc(t,"meeting",Px,(p,v)=>{c=p||Math.random()<.587?1:-1,u=p?1:.961+Math.random()*.072});function h(p,v,g){f.update(v*u,g>4.93);let m=f.age;if(n.visible=m>=0&&g>4,!n.visible)return;let y=f.opacity*oe(18.95,15.92,m),_=i.eye.matrixWorld.elements[0]>=0?1:-1,x=_*c,w=oe(9.755,9.931,m),T=C(tu,Qt(tu)+.012+.003*Q(p*2.46),.017),A=[10.047,10.297,10.536,10.788,11.049,11.369,11.787],P=0;for(;P<A.length-1&&m>=A[P];)P++;let b=oe(A[P]-.128,A[P],m);a.show(T,x,e.hug[P],e.hug[P+1],b,w*y);for(let S=0;S<3;S++){let L=l[S],N=L===r,E=L===o?-c:c,D=E===1?Bt:kt,F=D+E*eu,B=E===1?6.524:5.746,z=N?.783:0,O=Math.max(0,m-z),X=Math.min(1,O/B)*eu,V=Ix-B,W=Ue((O-B)/V),$=tu-E*(N?.843:.166),re=Math.abs($-F),Se=re*Lx(W,eu/B*V/re),Ae=oe(.733,1,W),J=D+E*(X+Se),ee=X/.422+Se/.782,se=bt*ee+S*.672,xe=rt(N?-.331:.131,N?-.288:.017,Ae)+.011*ge(se)*(1-Ae),ue=O>=B&&W<.877,Fe=ue?.031:.012,Xe=Qt(J)+.007+(1-Ae)*Fe*(.45-.476*ge(2*se)),k=y*oe(.021,.942,O)*(N?1:1-w),Qe=C(J,Xe,xe),Le=L.role,Pe=Mc((ue?e.run:e.walk)[Le],ee*4+S*.413);if(N&&O>9.647){let be=m-10.504,ze=.5-.486*ge(6.54*(be-1.052))+.024*Q(m*2);be<.475?Pe=[e.smile[0],e.smile[1],oe(.106,.36,be)]:be<1.046?Pe=[e.smile[1],e.smile[2],oe(.571,.837,be)]:Pe=[e.smile[2],e.smile[3],ze],Qe.y+=.005*Ue(be-1)*Q(13.08*be)}L.show(Qe,_*E,...Pe,k,ue?.952:1,ue?1:0)}}function d(p){if(f.age<0)return null;let v=f.age,g=oe(.3,6.95,v),m=oe(6.2,11.82,v),y=oe(15.8,19.6,v),_=rt(.972,.66,g)-.916*m,x=19.223-7.3*g-8.46*m+4.6*y,w=Ue(.686/Math.min(.686,.816*p),1,1.91),T=rt(w,Math.min(w,1.081),m);return{focus:C(_,1.227+.262*g+.509*m-.239*y,-.079*m),r:x*T,yaw:(.116+.268*m-.12*y)*c,pitch:.337-.09*g-.156*m+.089*y}}return{event:f,cast:l,mesh:n,update:h,shot:d,embrace:a}}var vn=(i,e)=>C(i,vt(i,e)+.009,e),xd=[C(-.398,2.476,-2.082),C(.174,2.476,-2.245)],iu=[[-1.796,2.632],[-1.164,2.724]],nu=vn(1.673,1.04),Dx=i=>{let e=i===0?1:-1,t=C(.134,2.476,-1.922),n=[nu,vn(2.274,.574),vn(2.373,.147)];for(let a=di.length-1;a>=0;a--){let[l,c,u,f,h]=di[a];n.push(C(l-.102*e*Q(h),f+.013,c+.102*e*ge(h)))}n.push(C(.436,2.476,-1.959),C(.297,2.476,-1.963),t);let s=i?[xd[i]]:[C(-.123,2.476,-1.932),C(-.32,2.476,-1.94),xd[i]],r=[nu,vn(.483,1.127),vn(-.38,1.289),vn(-.749,1.746),vn(-1.422,2.142)],o=[nu,vn(1.846,1.355),vn(2.673,1.638),vn(3.59,1.574)];return{tea:[...n,...s],shore:[...r,vn(...iu[i])],flowers:[...r,vn(-2.183-.313*i,2.509)],pool:[...o,vn(3.31,2.076),vn(3.585,2.543),vn(3.914,3.078+.241*i)],shade:[...o,vn(3.962+.19*i,1.131-.091*i)]}};function Nx(i,e,t){let n=i[e],s=i[t],r=0;for(;n[r+1]&&n[r+1]===s[r+1];)r++;return[...n.slice(r).reverse(),...s.slice(r+1)]}var vo=i=>Qn(Q(i),ge(i));function yd(i,e,t,n){let s=it(Math.random()*2147483647|0),r=Vs(i,t,n+3,n?.671:.633),o=Dx(n),a=Object.keys(o),l,c,u,f,h,d,p,v,g,m,y,_,x,w,T=C(),A=0,P=0,b,S=-1,L=-1,N=0;function E(){return l==="tea"?n?-He*.5+.27:He*.5+.29:l==="shore"?Qn((n?-1.74:-1.19)-iu[n][0],6.95-iu[n][1]):l==="flowers"?-1.956:l==="pool"?1.264:.532}function D(W,$=!1){c=l,m=0,x=c==="tea"?s(9,18):s(5.389,13.589),$&&W==="wander"&&(x=n?s(2.329,4.391):s(5.86,9.119)),f=c==="tea"?"tea":c==="flowers"?"bow":s.pick(n?["gaze","watch","bow","watch"]:["pray","gaze","pray","bow"]),W==="watch"&&(f=n?"watch":"gaze"),u=null,y=s(0,4.272),_=s(2.95,5.05),w=0}function F(W){l=W==="tea"?"tea":W==="watch"?"shore":n?"tea":"shore",D(W,!0),T.copy(o[l].at(-1)),P=l==="tea"?1:0,g=E(),v=A=0,S=L=-1}function B(W){let $=a.filter(re=>re!==c&&(re==="tea"||re!==W.destination));l=c!=="tea"&&s()<.416?"tea":s.pick($),u=Nx(o,c,l),d=s(.416,.611),h=p=0,m=0,f="walk"}function z(W,$){if(!u)return 0;if(w>0)return w-=W,0;let re=u[h],Se=u[h+1],Ae=Math.abs(re.y-Se.y)>.084&&re.y>.65,J=Se.distanceTo(re),ee=d*(Ae?.769:1),se=Qn(Se.x-re.x,Se.z-re.z),xe=vo(se-g),ue=Math.min(J-p,W*ee*(.213+.787*ge(xe*.5)**2));p+=ue,v+=bt*ue/(Ae?.498:.361);let Fe=p/J;return T.lerpVectors(re,Se,Fe),re.y<.664&&Se.y<.664?T.y=vt(T.x,T.z)+.009:Ae&&(T.y=rt(re.y,Se.y,oe(.198,.821,Fe))),p>=J-1e-5&&(p=0,h++,h===u.length-1?D($):T.y<.67&&s()<.153&&(w=s(.658,2.88))),ue}function O(W,$,re,Se,Ae){u||(m+=$,re==="wander"&&m>x?B(Se):m>x&&D(re)),P=Ue(P+$*(f==="tea"?1.05:-1.374));let J=oe(0,1,P),ee=P>0?0:z($,re);$>0&&(A+=(+(ee>1e-5)-A)*(1-Yt(-7.89*$)));let se=W+(n?84.021:1.953),xe=E();if(u){let Xe=u[h+1];xe=Qn(Xe.x-T.x,Xe.z-T.z)}g+=vo(xe-g)*(1-Yt(-$*(u?7.683:3.861)));let ue=oe(.053,.874,ge(m*(bt/_)+y))*J,Fe=f==="pray"?oe(.342,.963,m)*(1-oe(1.766,2.21,m)):0;b={at:T,yaw:g,cycle:v,t:se,walk:A,sit:J,sip:ue,pray:Fe,opacity:Ae}}function X(W,$){if($&&u){let ze=T.clone().addScaledVector(W,$);T.y<.664?ze.y=vt(ze.x,ze.z)+.009:T.y<2.38&&(ze.y=Math.max(ze.y,vt(ze.x,ze.z)+.005)),b.at=ze}let{at:re,yaw:Se,cycle:Ae,t:J,walk:ee,sit:se,sip:xe,pray:ue,opacity:Fe}=b,Xe=i.eye.matrixWorld.elements,Qe=Q(Se)*Xe[0]+ge(Se)*Xe[2]<0?-1:1,Le=Xe[0]>=0?1:-1,Pe=.004*Q(J*1.941),be=se<=.43&&!(ee>.106&&u)&&f!=="bow"&&f!=="pray";if(be||(S=-1),se>.43){let ze=e.sip[n],pe=xe>.464?1:0,ke=pe?oe(.507,.935,xe):oe(.034,.411,xe);r.show(re,(n?-1:1)*Le,ze[pe],ze[pe+1],ke,Fe*oe(.43,.875,se),n?.564:.556)}else if(ee>.106&&u){let ze=e.walk[n];r.show(re,Qe,...Mc(ze,Ae*4/bt),Fe,1,.249)}else if(be){let ze=i.eye.position,pe=Qn(ze.x-re.x,ze.z-re.z),ke=vo(Se-pe),et=bt/8,Ke=(Math.round(ke/et)+8)%8,U=performance.now();S<0?L=S=Ke:Math.abs(vo(ke-S*et))>.539*et&&(L=S,S=Ke,N=U);let M=e.watch[n],R=oe(0,112,U-N);R===1&&(L=S),r.show(re,1,M[L],M[S],R,Fe*(1-oe(0,.43,se)),1+Pe)}else{let ze=f==="bow"?oe(-.551,-.32,Q(J*1.227)):f==="pray"?ue:0,pe=e.rest[n+3];r.show(re,Qe,pe,e.bow[n],ze,Fe*(1-oe(0,.43,se)),1+Pe)}}function V(){if(!u)return C();let W=u[h+1].clone().sub(u[h]);return W.y=0,W.normalize()}return{actor:r,place:F,update:O,draw:X,direction:V,get walking(){return!!u},get destination(){return l},get stance(){return f},get at(){return T}}}function _d(i,e,t){let n=bc(i,!1,"松风 · 一僧一道"),s=[yd(i,e,n,0),yd(i,e,n,1)],r=t.monkMode,o=0,a=null;function l(){r=t.monkMode,o=0,a=null;for(let h of s)h.place(r)}function c(h){(h==="monks"&&t.monks||h==="monkMode"&&o===0)&&l()}function u(h,d,p){let v=t.monks&&p>4.519,g=r!==t.monkMode;if(o=Ue(o+d*(v&&!g?1.591:-2.694)),g&&!o&&l(),n.visible=o>0&&p>4.18,!n.visible)return;let m=oe(0,1,o);for(let A=0;A<2;A++)s[A].update(h,d,r,s[1-A],m);let[y,_]=s,x=y.at.clone().sub(_.at);x.y=0;let w=x.length(),T=C();if(w<.546&&(y.walking||_.walking)){let A=y.at.y>2.392?.212:.245;if(!a){let E=y.direction().sub(_.direction());E.lengthSq()<.01&&(E=y.direction()),a=C(E.z,0,-E.x).normalize(),a.dot(x)<0&&a.negate()}let P=Qn(a.x,a.z),b=Qn(x.x,x.z),S=y.walking&&_.walking?oe(.513,.167,w)*oe(.025,.196,A-Math.abs(x.dot(a))):0,L=P+vo(b-P)*(1-S),N=Math.max(w,A);T.set(N*Q(L),0,N*ge(L)).sub(x)}else a=null;y.draw(T,_.walking?.5:1),_.draw(T,y.walking?-.5:-1)}function f(h){l();for(let d=0;d<h*50;d++)u(d*.02,.02,8)}return l(),{mesh:n,guests:s,update:u,change:c,reset:l,preview:f}}function bd(i,e,t,n){let s=ud(i,e),r=od(i,e,t),o=md(i,s,t),a=e?vd(i,n,t):gd(i,s,t),l=e?null:_d(i,n,t),c=0;function u(){let f=i.u.uTime.value,h=i.u.uGrow.value,d=Math.min(.121,Math.max(0,f-c));c=f,r.update(f,h),o.update(f,d,h),a?.update(f,d,h),l?.update(f,d,h),s.commit()}return{boats:r,ducks:o,walkers:l,cameo:a,update:u,visit:o.visit,change(f){a.event.change(f),l?.change(f)},sail:r.sail,reset(){r.reset(),o.reset(),a.event.reset(),l?.reset()},cue(){a?.event.start()}}}var un=i=>document.querySelector(i);function Md(i,e,t,n){let s=un("#controls"),r=un("#mix"),o=un("#mixButton"),a=un("#dusk"),l=un("#still"),c=un(".dock"),u=un("#places"),f=un("#director"),h=un("#settings"),d=bf(h,{...t,activity:S,dismiss:()=>{A(!1),S()}}),p=!1,v,g=!1,m=!1,y=!1,_=!1,x,w=!1,T=!1;function A(z){d.picker.close(),y=z==="settings",m=z===!0,o.setAttribute("aria-expanded",String(m)),f.setAttribute("aria-expanded",String(y)),r.inert=!m,h.inert=!y,s.classList.toggle("mixing",m),s.classList.toggle("editing",y),y&&d(p)}function P(){A(y?!1:"settings"),S()}function b(){clearTimeout(v),!(g||_&&s.contains(document.activeElement))&&(d.picker.open&&d.picker.close(),s.contains(document.activeElement)&&document.activeElement.blur(),s.classList.remove("show"),A(!1))}function S(){s.hidden=!1,s.classList.add("show"),clearTimeout(v),v=setTimeout(b,d.picker.open?14e3:y?8190:m?4850:n?3270:2860)}function L(){T||(T=!0,S())}function N(){o.hidden||(A(!m),m&&e.activate(),S())}function E(){if(!document.fullscreenEnabled)return;(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>S())}function D(z,O){p!==z&&A(!1),p=z,d(p);let X=p?["晴天","雨天","雪天"]:["白天","黄昏","夜晚"],V=X[(O+1)%3],W=p?"湖心亭":"西湖断桥";a.dataset.hour=(p?["sunny","rain","snow"]:["day","dusk","night"])[O],a.setAttribute("aria-label",X[O]+"，切换到"+V),a.title="切换到"+V+"  ·  N",u.querySelector("span").textContent=W,u.title="切换到"+W+"  ·  B",u.setAttribute("aria-label","切换到"+W),s.dataset.scene=p?"duanqiao":"ting"}function F(z){u.setAttribute("aria-busy",String(z)),S()}function B(z){l.setAttribute("aria-pressed",String(!z)),l.setAttribute("aria-label",z?"暂停动画":"继续动画")}document.addEventListener("fullscreenchange",()=>{un("#full").setAttribute("aria-pressed",String(!!document.fullscreenElement)),un("#full").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),un("#fullLine").hidden=un("#full").hidden=!document.fullscreenEnabled;for(let[z,O]of[["#director",P],["#places",t.swap],["#startView",t.home],["#renew",t.restart],["#still",t.stop],["#full",E],["#mixButton",N]])un(z).addEventListener("click",()=>O());a.addEventListener("pointerdown",z=>{z.button!==0||p||(w=!1,clearTimeout(x),x=setTimeout(()=>{w=!0,t.sunset()},558))});for(let z of["pointerleave","pointercancel","pointerup"])a.addEventListener(z,()=>clearTimeout(x));a.addEventListener("click",z=>{(!w||z.detail===0)&&t.toggle(),w=!1}),s.addEventListener("pointermove",z=>{if(!z.buttons&&z.pointerType==="mouse"){let O=c.getBoundingClientRect();c.style.setProperty("--gleam",Math.round(100*(z.clientX-O.x)/O.width)+"%")}S()}),s.addEventListener("pointerdown",()=>{g=!0,_=!1,S()}),s.addEventListener("click",z=>{let O=z.target.closest("button");O&&!h.contains(O)&&![f,o,un("#speaker"),un("#voice"),un("#balance")].includes(O)&&(A(!1),e.activate()),O&&z.detail>0&&O.getAttribute("aria-expanded")!=="true"&&O.blur(),S()}),s.addEventListener("focusin",S),s.addEventListener("focusout",()=>{_&&S()}),s.addEventListener("input",S),h.addEventListener("scroll",S,{passive:!0});for(let z of["pointerup","pointercancel"])window.addEventListener(z,()=>{g&&(g=!1,S())});return i.addEventListener("pointerdown",z=>{_=!1,A(!1),S(),z.pointerType==="mouse"&&e.activate()}),i.addEventListener("pointerup",()=>e.activate()),i.addEventListener("pointermove",z=>{z.buttons&&s.classList.contains("show")&&b()}),window.addEventListener("blur",()=>{_=!1,g=!1,clearTimeout(x),b()}),addEventListener("keydown",z=>{if(!(z.altKey||z.ctrlKey||z.metaKey)){if(z.key==="Tab"){_=!0,S();return}if(z.key==="Escape"&&s.classList.contains("show")){if(z.preventDefault(),m||y){let O=y?f:o;A(!1),_&&O.focus(),S()}else _=!1,b(),i.focus({preventScroll:!0});return}if(!z.repeat){switch(z.key.toLowerCase()){case"g":P(),_&&y&&h.querySelector(".choice").focus();return;case"r":t.restart();break;case"n":t.toggle();break;case"b":t.swap();break;case"1":t.swap(!1);break;case"2":t.swap(!0);break;case"d":if(p)return;t.sunset();break;case"s":t.photograph();return;case"m":e.toggle(),S();return;case"v":N(),m&&_&&r.querySelector("input").focus();return;case"f":E();break;case" ":if(z.target.tagName==="BUTTON")return;z.preventDefault(),t.stop();break;default:return}e.activate(),S()}}}),{reveal:S,prompt:L,condition:D,speed:B,pending:F,refresh:()=>d(p)}}var Sd={url:"./assets/ae153b716baff134.bin",start:1303569,end:1751166,size:3788631};var wd={url:"./assets/ae153b716baff134.bin",start:3370266,end:3788631,size:3788631};var Td={url:"./assets/ae153b716baff134.bin",start:0,end:502029,size:3788631};var Ad={url:"./assets/ae153b716baff134.bin",start:502029,end:881082,size:3788631};var Ed={url:"./assets/ae153b716baff134.bin",start:1073700,end:1303569,size:3788631};var Cd={url:"./assets/ae153b716baff134.bin",start:881082,end:906831,size:3788631};var Rd={url:"./assets/ae153b716baff134.bin",start:1751166,end:2237355,size:3788631};var Pd={url:"./assets/ae153b716baff134.bin",start:2693520,end:2961981,size:3788631};var Id={url:"./assets/ae153b716baff134.bin",start:2237355,end:2693520,size:3788631};var Ld={url:"./assets/ae153b716baff134.bin",start:2961981,end:3370266,size:3788631};var Dd={url:"./assets/ae153b716baff134.bin",start:906831,end:1073700,size:3788631};var Nd={lake:27.4,wind:29.3,birds:35.3,crickets:26.5,hush:13.8,rain:29.8,snow:16.2,scull:32,willow:28.6,eaves:11.34};var Ud={lake:Sd,wind:wd,birds:Td,crickets:Ad,hush:Ed,rain:Rd,snow:Pd,drop:Cd,scull:Id,willow:Ld,eaves:Dd},Ac={master:.61,lake:.68,wind:.51,life:.51,hush:.17},Bd="yunting.lake.mix.1",Fd="yunting.duanqiao.mix.1",zd=["lake","life","hush","wind"],su=.24,ru=window.AudioContext||window.webkitAudioContext,Bn=i=>i**1.45;function Od(i=Bd){let e={...Ac,muted:!1};try{let t=JSON.parse(localStorage.getItem(i));if(t){for(let n in Ac)Number.isFinite(t[n])&&(e[n]=Ue(t[n]));e.muted=!!t.muted}}catch{}return e}function Fx(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function kd(){let i=Od(),e={},t=[{...i},Od(Fd)],n=[...document.querySelectorAll("[data-sound]")],s=document.querySelector("#speaker"),r=document.querySelector("#voice"),o=document.querySelector("#lifeName"),a=new Set,l=!1,c,u,f,h=!1,d,p=!1,v=1,g=0,m=0,y=0,_=0,x=0,w=-1,T=-1;function A(){for(let X of zd)t[+p][X]=i[X];try{localStorage.setItem(Bd,JSON.stringify({...t[0],muted:i.muted,master:i.master})),localStorage.setItem(Fd,JSON.stringify(t[1]))}catch{}}function P(){for(let V of n){let W=i[V.dataset.sound]*100;V.value=String(Math.round(W)),V.style.setProperty("--fill",W+"%"),V.setAttribute("aria-valuetext",Math.round(W)+"%")}let X=l&&i.master>.001;for(let V of[s,r])V.setAttribute("aria-pressed",String(X)),V.setAttribute("aria-label",X?"静音":"开启环境音"),V.dataset.volume=X?i.master>.57?"high":"low":"off"}function b(X,V,W){c&&X.setTargetAtTime(V,c.currentTime,W)}function S(X=.22){if(!h)return;let V=oe(.325,.811,y),W={scull:p?v*Bn(i.lake)*(.714+.146*_)*(1-.71*g-.49*m):0,willow:p?Bn(i.wind)*(.924-.473*g-.66*m):0,eaves:p?Bn(i.life)*g*.796:0,lake:(p?1-.383*v:1)*Bn(i.lake)*(.837+.144*_)*(1-.437*g-.508*m),wind:(p?.146:1)*Bn(i.wind)*(.858-.106*_)*(1-.387*g-.478*m),birds:Bn(i.life)*Math.sqrt(1-V)*Ue(1-g-m),rain:Bn(i.life)*g*1.133,snow:Bn(i.life)*m*1.119,crickets:Bn(i.life)*Math.sqrt(V)*.836,hush:Bn(i.hush)*.761};for(let $ in W){let re=e[$];b(re.gain.gain,W[$],X),re.pan&&$!=="hush"&&b(re.pan.pan,x*({wind:-.068,lake:.221,birds:-.319,crickets:.152,rain:-.034,snow:.086,willow:-.209,scull:.28,eaves:-.177}[$]??0),.24)}}function L(){if(!u)return;clearTimeout(d);let X=l&&!document.hidden&&i.master>0;X&&c.state!=="running"&&c.resume().catch(()=>{}),b(u.gain,X?Bn(i.master):0,X?.294:.052),X||(d=setTimeout(()=>{(!l||document.hidden||i.master<=0)&&c.suspend().catch(()=>{})},443))}async function N(){let X=await Promise.all(Object.keys(Ud).map(async W=>{let $=Ud[W],re=typeof $=="string"?Fx($):await yc($),Se=await c.decodeAudioData(re);return[W,Se]})),V=c.currentTime+.05;for(let[W,$]of X){if(W==="drop"){e.drop=$;continue}let re=c.createBufferSource();re.buffer=$,re.loop=!0,re.loopStart=su,re.loopEnd=su+Nd[W];let Se=c.createGain();Se.gain.value=0;let Ae=c.createStereoPanner?.();re.connect(Se),Ae?Se.connect(Ae).connect(u):Se.connect(u),e[W]={gain:Se,pan:Ae,source:re},re.start(V,su)}h=!0,S(.21),L()}function E(X=!1){if(!(!ru||!X&&i.muted)&&!(l&&c?.state==="running")){X&&(i.muted=!1,i.master<=0&&(i.master=Ac.master),A());try{c||(c=new ru({latencyHint:"playback"}),u=c.createGain(),u.gain.value=0,u.connect(c.destination)),l=!0,c.resume().catch(()=>{}),f?(S(.091),L()):f=N().catch(D),P()}catch(V){D(V)}}}function D(X){console.warn("无法开启环境音",X),l=!1,f=null,P(),s.title="点击重试环境音"}function F(){if(!l||i.master===0){E(!0);return}l=!1,i.muted=!0,P(),L(),A()}function B(X){let V=X.dataset.sound;i[V]=Number(X.value)/100,V==="master"&&i.master===0?(l=!1,i.muted=!0):!l&&i[V]>0&&E(!0),A(),P(),S(.039),u&&b(u.gain,l?Bn(i.master):0,.033),l||L()}function z(X,V,W,$=!1,re=0,Se=0,Ae=1){let J=re>.33&&re>Se?"rain":Se>.33?"snow":X>.567?"night":"day",ee={night:"虫声",day:"鸟鸣",rain:"檐雨",snow:"雪风"}[J];if($!==p||v!==Ae){if($!==p){for(let ue of zd)i[ue]=t[+$][ue];P()}document.querySelector("#mixName").hidden=!$,document.querySelector("#lakeName").textContent=$&&Ae?"摇橹":"湖水",document.querySelector("#windName").textContent=$?"柳风":"林风"}o.textContent!==ee&&(o.textContent=ee,o.parentElement.dataset.sky=J);let se=Ue(1-V/($?23:36)),xe=Math.sin(W);p===$&&v===Ae&&se===_&&X===y&&x===xe&&g===re&&m===Se||p===$&&c?.state==="running"&&c.currentTime-w<.079||(c&&(w=c.currentTime),p=$,v=Ae,_=se,y=X,x=xe,g=re,m=Se,l&&S())}function O(X){if(!h||!l||i.lake<.01||document.hidden||c.currentTime-T<.35||a.size>=3)return;T=c.currentTime;let V=c.createBufferSource(),W=c.createGain();V.buffer=e.drop,V.playbackRate.value=.86+.183*Math.random(),W.gain.value=Bn(i.lake)*.67;let $=c.createStereoPanner?.();V.connect(W),$?($.pan.value=Ue(X,-.75,.75),W.connect($).connect(u)):W.connect(u),a.add(V),V.onended=()=>{a.delete(V),V.disconnect(),W.disconnect(),$?.disconnect()},V.start()}if(ru){s.addEventListener("click",F),r.addEventListener("click",F);for(let X of n)X.addEventListener("input",()=>B(X));document.addEventListener("visibilitychange",L),addEventListener("pageshow",L),document.querySelector("#balance").addEventListener("click",()=>{Object.assign(i,Ac),A(),P(),S(),L()}),P()}else for(let X of[s,document.querySelector("#mixButton"),document.querySelector("#soundLine")])X.hidden=!0;return{toggle:F,activate:E,update:z,splash:O}}function Vd(i){let e=new At("林外浮图",18e3,!1),t=it(583503),n=gi.clone();n.y=0;let s=ce(6370346),r=ce(3555145),o=ce(5857383),a=ce(15255445),l=ce(11774099),c=ce(12881475),u=ce(3090215),f=ce(11171409),h=(y,_=0,x=0)=>le(n,Ie(_,x,y)),d=.3911,p=y=>d+He*y/4,v=(y,_,x,w,T=_)=>Sr(e,h(y),_,x,8,d,w,T);e.bud(n,0,0,hi),v(7.12,2.21,1.866,l,2.08),v(8.96,2.28,.194,l),v(9.138,2.186,.099,l);for(let y=0;y<5;y++){let _=1-y*.063,x=9.226+y*1.194,w=x+.548,T=1.285*_,A=1.662*_,P=2.034*_;e.kind=an,v(x-.14,A,.137,u),v(x,T,.763,a),v(x-.024,A,.043,f),v(w-.048,A,.128,s,A+.133);for(let N=0;N<8;N++){let E=p(N),D=p(N+1),F=(z,O,X)=>Ze(h(z,E,O),h(z,D,O),X);at(e,h(x,E,A*.922),h(w,E,A*.922),.054,s,8,.049),at(e,h(x+.006,E,A),h(x+.221,E,A),.027,s,6),at(e,h(x+.215,E,A),h(x+.215,D,A),.017,f,6);for(let z=0;z<4;z++){let O=(z+.517)/4;at(e,F(x,A,O),F(x+.221,A,O),.011,s,4)}let B=(z,O)=>F(z,T+.01,O);e.kind=cs,e.face(B(x+.044,.181),B(x+.044,.819),B(w-.064,.819),B(w-.064,.181),u),e.kind=an;for(let z of[.181,.339,.5,.661,.819])gt(e,B(x,z),B(w,z),.027,.031,s);gt(e,h(w-.081,E,A*.903),h(w-.081,D,A*.903),.092,.086,f),gt(e,h(w-.062,E,A),h(w+.116,E,P*.99),.092,.072,s)}let b=y===4,S=b?.621:.486,L=b?.108:.935*_;for(let N=0;N<8;N++){let F=function(z,O){let X=z/7,V=O/10,W=2*V-1,$=S*Xt(1-X,1.907)+.038*X+.156*W*W*Xt(X,3),re=L+(P-L)*X;return Ze(h(w+$,E,re),h(w+$,D,re),V)},E=p(N),D=p(N+1);e.kind=ao;for(let z=0;z<10;z++){let O=Te(r,t(.861,1.161));for(let W=0;W<7;W++)e.face(F(W,z),F(W+1,z),F(W+1,z+1),F(W,z+1),O);let X=F(7,z),V=F(7,z+1);e.face(X,V,te(V,0,-.079),te(X,0,-.079),o),e.face(te(X,0,-.079),te(V,0,-.079),h(w-.044,D,A*.713),h(w-.044,E,A*.713),u)}let B=Array.from({length:8},(z,O)=>F(O,0));B.push(te(h(w+.297,E,P+.09),0,.044)),ut(e,B,.037,o,7),e.kind=ei,ct(e,h(w+.117,E,P),.041,.074,.041,c,8,5)}}e.kind=ei,at(e,h(15.119),h(15.806),.096,c,12,.027);for(let y=0;y<6;y++){let _=15.153+y*.069;at(e,h(_),h(_+.044),.181-.016*y,y%2===0?o:c,12,.116-.012*y)}ct(e,h(15.643),.076,.082,.076,c,12,7);let g=new xt({uniforms:{...i.u,uAxis:{value:gi}},side:Rt,vertexShader:`
   uniform vec3 uAxis;
   attribute vec3 aTint;
   attribute vec4 aBud;
   varying vec3 vPos,vN,vAlbedo;
   varying float vKind;
   void main(){
    vPos=position;vN=normal;vAlbedo=aTint;vKind=aBud.w;
    mat4 vp=projectionMatrix*viewMatrix;
    vec4 clip=vp*vec4(position,1.);
    // Architectural vertical correction. The model is plumb in world
    // space. Cancel the lateral convergence of its axis in the tilted lens,
    // preserving perspective across the gallery and its actual depth.
    vec4 anchor=vp*vec4(uAxis,1.);
    vec4 middle=vp*vec4(uAxis.x,position.y,uAxis.z,1.);
    if(anchor.w>1.&&middle.w>1.)
     clip.x+=clip.w*(anchor.x/anchor.w-middle.x/middle.w);
    gl_Position=clip;
   }`,fragmentShader:`
   uniform vec3 uSun;
   uniform vec2 uWeather;
   uniform float uCover,uReflecting;
   varying vec3 vPos,vN,vAlbedo;
   varying float vKind;
   void main(){
    vec3 n=normalize(vN);
    if(dot(n,cameraPosition-vPos)<0.)n=-n;
    int kind=int(vKind+.5);
    float storm=uWeather.x+uWeather.y;
    float depth=distance(cameraPosition,vPos);
    float nl=max(0.,dot(n,uSun));
    vec3 stone=vAlbedo*vAlbedo;
    if(kind==8)stone=mix(stone,vec3(.271,.36,.451),uCover*smoothstep(.35,.93,n.y));
    float sky=.65+.35*n.y;
    float shade=kind==8?1.:.514;
    vec3 col=stone*(vec3(.214,.267,.329)*sky+vec3(1.68,1.42,1.08)*nl*shade*(1.-.88*storm));
    if(kind==9)col+=vec3(.21,.081,.016)*storm;
    vec3 air=mix(vec3(.145,.287,.437),vec3(.221,.286,.357),uWeather.x);
    air=mix(air,vec3(.222,.311,.465),uWeather.y);
    float transmission=exp(-depth*(.00204+.00231*storm));
    col=mix(air,col,transmission);
    gl_FragColor=vec4(col,mix(.994,1.,uReflecting));
   }`}),m=e.finish(g);m.renderOrder=19,m.layers.set(2),i.westWorld.add(m)}var Hd=`attribute vec4 aSeed;
uniform vec2 uWeather,uTexel;
uniform float uTime;
uniform vec3 uLights[4];
varying vec3 vColor;
varying vec2 vLocal;
varying float vAlpha,vBlur;
void main(){
vec4 s=aSeed;
float t=uTime;
float phase=6.2831853*s.x;
float size=s.w*s.w;
vec3 p=s.xyz*vec3(60.,28.,60.);
#ifdef RAIN
vec3 velocity=vec3(1.68+.244*s.y,-(8.91+3.61*s.w),.854+.218*s.w);
p+=velocity*t;
#else
float a=t*(.928+.583*s.x)+phase;
p.x+=.27*t+.388*sin(a)+.238*sin(phase+1.84*a);
p.z+=.133*t+.302*cos(a*.917)+.176*sin(1.56*a);
p.y-=t*(.48+.644*s.w)+.11*sin(a*2.);
#endif
vec3 origin=vec3(cameraPosition.x,max(9.,cameraPosition.y),cameraPosition.z);
p=mod(p-origin,vec3(60.,28.,60.))-vec3(30.,14.,30.)+origin;
vec4 mv=viewMatrix*vec4(p,1.);
float dist=-mv.z;
float depth=max(.15,dist);
float pixel=.5*projectionMatrix[1][1]/(uTexel.y*depth);
float fade=(1.-smoothstep(19.,29.6,length(mv.xyz)))*smoothstep(.32,1.68,dist);
fade*=smoothstep(.0,.087,p.y)*(1.-smoothstep(10.,13.9,abs(p.y-origin.y)));
if(abs(p.x)<1.62&&abs(p.z)<1.203&&p.y<1.58)fade=0.;
if(fade<.002){gl_Position=vec4(-2.,-2.,-2.,1.);return;}
float frost=0.;
for(int i=0;i<4;i++){
vec3 h=p-uLights[i];
frost+=1./(1.+4.97*dot(h,h));
}
vec2 offset;
#ifdef RAIN
vec3 vel=mat3(viewMatrix)*velocity;
vec2 tangent=vel.xy+mv.xy*(vel.z/depth);
float span=clamp(.0111*pixel*length(tangent),2.1,28.);
vec2 axis=tangent/max(.001,length(tangent));
float width=clamp(.451+.0042*pixel,.65,1.96);
offset=axis*(position.y*span)+vec2(-axis.y,axis.x)*(position.x*width);
vColor=vec3(.697,.829,.962)+vec3(1.92,.834,.216)*frost;
vAlpha=uWeather.x*fade*(.179+.227*size)*clamp(pixel*.018,.67,1.);
vBlur=0.;
#else
vBlur=1.-smoothstep(1.67,6.54,depth);
float px=clamp(pixel*(.0101+.029*size),1.38,16.3);
offset=position.xy*px*(1.+.34*vBlur);
vColor=vec3(1.07,1.16,1.26)+vec3(1.886,.794,.154)*frost;
vAlpha=uWeather.y*fade*(.456+.49*s.z)*(.488+.512*smoothstep(1.,3.67,px))*(1.-.59*vBlur);
#endif
vLocal=position.xy;
vec4 clip=projectionMatrix*mv;
clip.xy+=offset*uTexel*2.*clip.w;
gl_Position=clip;
}
`;var Gd={transparent:!0,depthWrite:!1,depthTest:!0,blending:rs,blendSrc:ji,blendDst:Qi,blendSrcAlpha:os,blendDstAlpha:Un},Ox=`
 varying vec3 vColor;
 varying vec2 vLocal;
 varying float vAlpha,vBlur;
 void main(){
  float falloff;
  #ifdef RAIN
   falloff=pow(max(0.,1.-abs(vLocal.x)),1.33)*(1.-smoothstep(.29,1.,abs(vLocal.y)));
  #else
   float r=dot(vLocal,vLocal);
   falloff=(1.-smoothstep(.013,.29+.691*vBlur,r))*(1.-.31*vBlur)
    +(.06+.24*vBlur)*(1.-smoothstep(.03,1.,r));
  #endif
  gl_FragColor=vec4(vColor,vAlpha*falloff);
 }
`;function ou(i,e,t){let n=e?t?14300:25600:t?12200:20300,s=new Ps;s.setAttribute("position",new tn([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let r=it(e?88315:11432),o=new Float32Array(4*n);for(let l=0;l<o.length;l++)o[l]=r();s.setAttribute("aSeed",new ns(o,4)),s.instanceCount=n;let a=new xt({...Gd,side:Rt,forceSinglePass:!0,uniforms:i,defines:e?{RAIN:1}:{},vertexShader:Hd,fragmentShader:Ox});return new qt(s,a)}var Bx=`
 attribute float indexLamp;
 uniform vec3 uLights[4];
 uniform vec2 uWeather,uTexel;
 uniform float uGrow;
 varying float energy;
 void main(){
  vec3 p=uLights[int(indexLamp)];
  vec4 mv=viewMatrix*vec4(p,1.);
  float scale=.5*projectionMatrix[1][1]/uTexel.y;
  float r=clamp(.954*scale/max(.67,-mv.z),14.,335.);
  mv.z+=.154;
  gl_Position=projectionMatrix*mv;
  gl_PointSize=r;
  energy=smoothstep(2.7,3.651,uGrow)*(.544*uWeather.x+.81*uWeather.y);
 }
`,kx=`
 varying float energy;
 void main(){
  vec2 xy=(gl_PointCoord-.5)*2.;
  float f=dot(xy,xy);
  float halo=.062*exp(-f*4.7)+.25*exp(-f*24.5)+.18*exp(-f*103.);
  gl_FragColor=vec4(vec3(1.,.467,.131)*halo*energy,1.);
 }
`;function Vx(i){let e=new jt;return e.setAttribute("position",new en(new Float32Array(12),3)),e.setAttribute("indexLamp",new tn([0,1,2,3],1)),new Pi(e,new xt({...Gd,blendSrc:Un,blendDst:Un,uniforms:i,vertexShader:Bx,fragmentShader:kx}))}var Hx=`
 uniform float uTime,uCover;
 uniform vec2 uTexel;
 uniform vec4 uTouch;
 varying vec3 vColor;
 varying vec2 vLocal;
 varying float vAlpha,vBlur;
 attribute vec4 aSeed;
 void main(){
  float age=uTime-uTouch.w;
  float t=max(0.,age-aSeed.w*.611);
  float angle=aSeed.x*6.283185;
  float phase=angle+t*2.411;
  float radius=(1.-exp(-2.*t))*(.39+1.483*aSeed.z);
  vec3 p=uTouch.xyz;
  p.xz+=vec2(cos(angle),sin(angle))*radius+vec2(.4,.109)*t+sin(phase)*.117;
  p.y+=.143+sin(t*1.866)*.232+t*(.9*aSeed.y-.486)-.242*t*t;
  vec4 view=viewMatrix*vec4(p,1.);
  float d=1./max(.2,-view.z);
  float a=angle+1.462*t;
  vec2 size=position.xy*vec2(.033,.019*max(.138,abs(cos(4.36*t+angle))));
  view.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*size;
  gl_Position=projectionMatrix*view;
  vLocal=position.xy;
  vAlpha=smoothstep(.0,.193,t)*(1.-smoothstep(1.71,3.79,t))*smoothstep(.69,1.201,p.y);
  vColor=mix(mix(vec3(.466,.532,.061),vec3(1.146,.621,.444),aSeed.y),vec3(.982,1.04,1.31),uCover);
  vBlur=.34;
 }
`;function Gx(i){let e=ou(i,!1,!0);return e.geometry.instanceCount=72,e.material.vertexShader=Hx,e}function Wd(i,e){let{u:t,eye:n,westWorld:s}=i,r=ou(t,!0,e),o=ou(t,!1,e),a=Vx(t),l=Gx(t),c=[a,r,o,l],u=["灯晕","烟雨","飞雪","落英"];return n.layers.enable(3),c.forEach((f,h)=>{f.layers.set(3),f.name=u[h],f.frustumCulled=!1,f.renderOrder=50+h,s.add(f)}),function(){let h=t.uWeather.value,d=t.uTouch.value;a.visible=h.x+h.y>.005,r.visible=h.x>.005,o.visible=h.y>.005,l.visible=d.y>1.7&&Math.abs(d.z)>1.24&&t.uTime.value-d.w<4.42}}var Jd=ce(11379607),qd=ce(14734534),Xd=ce(7630691),Wx=ce(7235160),$d=i=>.181+Nt(.746,je(i)*.084),Yd=i=>.836+Nt(1.535,je(i)*.096),Kd=(i,e,t)=>C(i,-.18-e*.07,t);function qx(i,e,t,n,s,r,o,a,l){let c=m=>Math.abs(m)<ks+.135?.006+(ho+.148)*Math.sqrt(1-(m/(ks+.135))**2):-.4,u=_t(0,je(e)),f=_t(0,je(t)),h=Nt(u,f)<1.67?10:3,d,p=[];for(let m=0;m<=h;m++){let y=rt(e,t,m/h),_=_t(r,c(y)),x=Nt(o,Qt(y)-.074);_>x+.015||p.push([y,_,_t(_+.003,x)])}if(p.length<2)return;let v=(e+t)*.5;i.bud(Kd(v,r,n),$d(v)+.234*r,.935,Bi);let g=n+s*l;for(let m=0;m<p.length;m++){let[y,_,x]=p[m],w=m===0||m===p.length-1?.009:0,T=s*(.004+Ye(y*4,o*6)*.009-w),A=[C(y,_,n-.029*s),C(y,_,g+T-s*.009),C(y,_+.011,g+T),C(y,_t(_+.011,x-.011),g+T),C(y,x,g+T-s*.011),C(y,x,n-.029*s)];if(d)for(let P=0;P<5;P++)i.face(d[P],d[P+1],A[P+1],A[P],P===2?a:Te(a,P<2?.78:1.04));else i.face(A[0],A[1],A[4],A[5],Te(a,.75));m===p.length-1&&i.face(A[0],A[1],A[4],A[5],Te(a,.761)),d=A}}function Xx(i,e){let t=o=>Math.abs(o)<=ks+.061?.01+(ho+.067)*Math.sqrt(1-(o/(ks+.061))**2):-.38;for(let o=0;o<310;o++){let a=rt(Bt,kt,o/310),l=rt(Bt,kt,(o+1)/310),c=(a+l)*.5,u=Qt(a)-.068,f=Qt(l)-.068,h=t(a),d=t(l);i.bud(Kd(c,0,0),$d(c),1.02,Bi);for(let p of[-1.088,1.088])i.face(C(a,h,p),C(l,d,p),C(l,f,p),C(a,u,p),Wx);i.face(C(a,u,1.088),C(l,f,1.088),C(l,f,-1.088),C(a,u,-1.088),Xd),i.face(C(a,h,1.088),C(l,d,1.088),C(l,d,-1.088),C(a,h,-1.088),Xd)}for(let o of[-1,1]){let a=-.193;for(let l=0;l<11;l++){let c=e(.146,.219);for(let u of[-1,1]){let f=0;for(;f<(u<0?-Bt:kt);){let h=Nt(f+e(.359,.789),u<0?-Bt:kt),d=1.088*o;if(a<Qt(f*u)+.072){let p=Je(7433566,11840148,e());qx(i,u*(f+.003),u*(h-.003),d,o,a+.004,a+c-.004,p,e(.032,.068))}f=h}}a+=c}}let r=31;for(let o=0;o<r;o++){let a=o*He/r+.0018,l=(o+1)*He/r-.0018,c=o===15,u=(h,d,p)=>C((ks+p)*ge(h),.021+(ho+p)*Q(h),d),f=.283+.546*(1-je(2*o/(r-1)-1));for(let h=0;h<9;h++){let d=h===0||h===8,p=rt(-1.207,1.207,h/9)+.002,v=rt(-1.207,1.207,(h+1)/9)-.002;c&&d&&(h===0?p-=.028:v+=.028);let g=c?.197:e(.144,.161),m=d?Je(12301473,14998734,e()):Je(7895407,11971995,e()),y=(N,E)=>u(N,E,g),_=(N,E)=>u(N,E,0),x=_(a,p),w=_(l,p),T=_(l,v),A=_(a,v),P=y(a,p),b=y(l,p),S=y(l,v),L=y(a,v);if(i.bud(te(Ze(x,A,.5),0,-1.52),f+e.n(.047),.847,d?ki:Bi),i.face(x,w,T,A,Te(m,.82)),i.face(x,A,L,P,m),i.face(w,T,S,b,m),i.face(P,b,S,L,m),d){i.face(x,w,b,P,m),i.face(T,A,L,S,m);for(let N of[-1,1]){if(h===0&&N===1||h===8&&N<0)continue;let E=N<0?p:v;i.face(u(a,E,.021),u(l,E,.021),u(l,E+.008*N,.038),u(a,E+.008*N,.038),Te(m,1.121))}}}}for(let o of[-1,1])for(let a of[-1.161,1.161]){i.bud(C(o*1.564,-.354,a),.23,.836,Bi);for(let l=0;l<3;l++)Ot(i,C(o*1.552,-.136+.14*l,a),l===2?.237:.286,.135,.31,Te(Jd,e(.71,1.061)))}}function Zd(i,e,t,n,s,r,o,a,l=.009){let c=(p,v,g=0)=>C(p,o(p)+g,v),u=(p,v)=>[c(e+p,n+p,v),c(e+p,s-p,v),c(t-p,s-p,v),c(t-p,n+p,v)],f=u(l,0),h=u(0,-l),d=u(0,-r);i.face(...f,a);for(let p=0;p<4;p++){let v=(p+1)%4;i.face(f[p],f[v],h[v],h[p],Te(a,.976)),i.face(h[p],h[v],d[v],d[p],Te(a,.811))}}function Ec(i,e,t,n,s=!0){let r=[-.966,-.634,-.213,.209,.596,.966],o=s?Qt:a=>a<0?.703+.016*Ye(a*.9,3):.685+.011*Ye(a*.478,6);for(let a=0;a<r.length-1;a++){let l=t;for(;l<n-.031;){let c=Nt(n,l+(s?e(.486,1.11):e(.666,1.428))),u=Je(11972003,15196117,e(.13,.991)),f=e(-.006,.006),h=r[a]+e(.001,.005),d=r[a+1]-e(.001,.004);i.bud(C((l+c)/2,s?-.037:.16,(h+d)/2),Yd(l)+e.n(.066),.781,pc),Zd(i,l+.002,c-.002,h,d,.11,p=>o(p)+f,u,.005),l=c}}if(s)for(let a of[-1,1])for(let l=Bt;l<kt-.026;){let c=Nt(kt,l+e(.57,.998));i.bud(C((l+c)*.5,-.123,a*1.06),Yd(l),.796,ki),Zd(i,l+.003,c-.003,a>0?.964:-1.174,a>0?1.174:-.964,.131,u=>o(u)+.035,Je(12169895,14340291,e())),l=c}}function Yx(i,e){let t=(n,s,r)=>{let o=r?1.34:1,a=C(n,Qt(n)+.017,s),l=Te(qd,e(.8,.969));i.bud(a,1.777+.059*je(n)+e.n(.069),.655,ki),Ot(i,te(a,0,.041),.112*o,.061,.118*o,Te(l,.77)),Ot(i,te(a,0,.143),.081*o,.197*o,.083*o,l),Ot(i,te(a,0,.246*o),.095*o,.03,.096*o,Te(l,1.09)),Ot(i,te(a,0,.265*o),.079*o,.018,.081*o,l)};for(let n of[-1,1]){let s=n*Ar,r=[Bt,-4.295,4.271,kt],o=[];for(let a=0;a<3;a++){let l=r[a],c=r[a+1],u=Math.round((c-l)/.612);for(let f=0;f<u;f++)o.push({x:rt(l,c,f/u),lamp:!f&&a>0})}o.push({x:kt,lamp:!1});for(let a=0;a<o.length;a++){let{x:l,lamp:c}=o[a];if(c||t(l,s,a===0||a===o.length-1),a>0){let u=o[a-1].x,f=C(l,Qt(l)+.191,s),h=C(u,Qt(u)+.191,s);i.bud(te(h,0,-.134),1.986+.062*je(l)+e.n(.062),.658,ki),gt(i,f,h,.063,.084,Je(12892331,14142654,e())),gt(i,te(f,0,.042),te(h,0,.042),.07,.016,Te(qd,.91)),gt(i,te(f,0,-.121),te(h,0,-.121),.069,.038,Te(Jd,.93))}}}}function Zx(i,e){let t=ce(2632230),n=ce(6051910),s=ce(8549979);for(let[r,o,a]of Er){let l=C(r,Qt(r)+.022,o),c=(h,d=0,p=0)=>le(l,Ie(d,p,h*a)),u=ce(10656135);i.bud(l,1.931,.59,ki),Ot(i,c(.045),.247,.123,.245,u),Ot(i,c(.092),.221,.033,.227,Te(u,1.24)),Ot(i,c(.115),.194,.035,.196,u);let f=(h,d,p,v,g,m=12)=>at(i,c(h),c(d),p,g,m,v);i.bud(c(.065),2.131,.849,Jl),f(.119,.153,.105,.096,t),f(.153,.161,.09,.089,s),f(.16,.199,.077,.059,n),f(.195,.304,.052,.037,t),f(.302,.77,.032,.024,t);for(let h=0;h<bt;h+=He*.25)at(i,c(.19,h,.047),c(.313,h,.033),.006,n,5,.0034);for(let h of[.285,.323,.686,.735])f(h,h+.012,.046,.042,n);f(.747,.78,.023,.073,t),f(.78,.808,.071,.078,n,6),i.bud(c(.71),2.707,.583,cs),Sr(i,c(.807),.078,a*.113,6,He/6,ce(15915684),.103),i.kind=Jl;for(let h=0;h<6;h++){let d=h*He/3+He/6;at(i,c(.789,d,.08),c(.933,d,.11),.0093,t,6),at(i,c(.915,d,.141),c(.939,d,.129),.0062,n,5),ct(i,c(.935,d,.133),.008,.01,.008,s,6,3)}f(.915,.93,.128,.144,t,6),f(.926,.936,.145,.138,s,6),f(.935,.978,.14,.032,n,6);for(let h=0;h<6;h++){let d=He/3*h;at(i,c(.934,d,.14),c(.98,d,.032),.0059,t,6)}f(.977,.985,.043,.032,s),ct(i,c(.992),.025,.03,.025,t,11,6),f(1,1.044,.018,.003,s)}}function Jx(i,e,t){for(let n of[-1,1]){for(let s=0;s<286*t;s++){let r=e(Bt,kt),o=Ye(r*.851,n*.338)+.52*Ye(r*.237+2,1.143);if(o<-.223&&e()>.36)continue;let a=Qt(r),l=C(r,a-.04,n*1.149),c=e(.123,.548)*(.74+.39*o),u=e.n(.231),f=d=>te(l,u*d+.036*Q(d*5.677+r),-.012-c*d*d,n*(.047+.079*d+.031*Q(d*5.7))),h=2.844+je(r)*.09+e.n(.397);i.bud(l,h,.967,Sn),ut(i,[l,f(.21),f(.39),f(.72),f(1)],e(.004,.011),ce(4934180),4);for(let d=0;d<14;d++){let p=(d+e())/14,v=f(p),g=Je(3033117,10791491,e(.21,.951));i.bud(v,h+.471+.512*p,.591,Jt),Gt(i,v,C((d%2?-1:1)*e(.032,.099),e(-.096,.026),n*e(.012,.057)),e(.021,.054),g,.226+p*.327,e.n(1.32),!0)}}for(let s=0;s<2150*t;s++){let r=e(Bt,kt),o=n*e(.914,.984),a=e.a(),l=C(r,Qt(r)-.024,o),c=e(.015,.062)+.042*Ye(r*2.914,o*.521);i.bud(l,2.54+je(r)*.069+e.n(.49),.751,An),Gt(i,l,Ie(a,e(.02,.091),c+.021),e(.004,.018),Je(3162913,10594626,e()),.21,e.n(.731),!0)}}}function jd(i=1){let e=new ln("断桥石拱",159e3),t=it(190492);return Xx(e,t),Ec(e,t,Bt,kt),Yx(e,t),Zx(e,t),Jx(e,t,i),e}function Qd(i,e,t,n,s){let r=(t-e)/n,o=e<0,a=(l,c)=>C(l,gn(l,qn(l,Math.sign(c))*c),qn(l,Math.sign(c))*c);for(let l=0;l<=n;l++){let c=e+r*l;for(let u=0;u<=s;u++){let f=2*u/s-1,h=a(c,f),d=a(c,f+.002).sub(a(c,f-.002)).cross(a(c+.023,f).sub(a(c-.023,f))).normalize(),p=.465+.287*Ye(h.x*1.61,h.z*1.43)+.329*Zt(h.x*.488,h.z*.821),v=Je(3029015,9737789,Ue(p));v.lerp(ce(10783598),.787*oe(1.48,1.08,je(h.z))),v.lerp(ce(7957592),oe(.354,.014,h.y));let g=o?.28+.024*(-c-8.5):.316+.019*(c-10),m=i.point(h,d,v,0,0,0,C(c,-.41,h.z),g,.976,br);l*u>0&&i.quad(m-s-2,m-s-1,m,m-1)}}if(!o)for(let l of[-1,1]){let c=f=>qn(f,l)*l,u=it(470+l);for(let f=e;f<t-.003;){let h=Nt(t,f+(f<11.25?.074:u(.47,.883)));i.bud(C((f+h)*.5,-.066,c(f)),.118+.018*f,1.138,Bi);for(let d=0;d<5;d++){i.kind=d===4?ki:Bi;let p=d*.16-.047,v=d===4?.19:.146,g=d===4?Je(12102812,14735302,u()):Je(6052426,10128766,u());gt(i,C(f,p,c(f)),C(h,p,c(h)),v,d===4?.107:.157,g)}f=h}for(let f=11;f<t;f+=.786){let h=l*1.009;i.bud(C(f,.316,h),1.02+.01*f,1.02,ki),gt(i,C(f,.68,h),C(f+.781,.68,h),.121,.071,ce(13221801))}}}function $x(i,e){for(let t=0;t<362;t++){let n=e()<.718?1:-1,s=e(-19.3,Bt-.04),r=n*(qn(s,n)+e(-.743,.155)),o=e(.059,.417),a=gn(s,r)-.106;Ui(i,e,C(s,a,r),o*e(.69,1.34),o*e(.49,1.17),o,e.a(),e.pick([7694675,12495507,10656387,11775648,8616552]),o>.271?5:3,{bank:!0})}for(let[t,n,s,r,o]of[[-9.28,2.36,.397,.322,.44],[-9.738,2.954,.43,.39,.4],[-10.24,3.148,.576,.336,.415],[-10.783,3.513,.476,.39,.548],[-11.963,4.287,.427,.682,.79],[-13.11,4.764,.591,.536,.515],[-12.667,3.76,.598,.452,.292]])Ui(i,e,C(t,gn(t,n)-.053,n),s,r,o,e.a(),e.pick([12367271,10524035,11446681]),12,{bank:!0});for(let t=0;t<i.len;t++){let n=t*18;i.data[n+10]-=656,i.data[n+12]=Math.round(2048*(.29-.038*i.data[n]/512)),i.data[n+13]=7971}}function Kx(i,e,t){let n=Math.floor(14026*t);for(let s=0;s<n;s++){let r=e()<.65?e(-16.3,Bt-.01):e(kt+.31,39.5),o=e()<.566?1:-1,a=qn(r,o),l=o*e(1.063,a),c=gn(r,l);if(c<-.025||je(l)>a-.067)continue;let u=C(r,c-.025,l),f=e(.09,.231)*(.831+.37*Ye(r*4.36,l*4.36)),h=Ue(.5+.34*Ye(r*1.376,l*1.286)+e.n(.341)),d=Je(2640417,10397246,h),p=1.792+.028*je(r)+e.n(.616);i.bud(u,p,.946,An);for(let v=0;v<5;v++){let g=e.a(),m=f*e(.5,1.32),y=Ie(g,e(.026,.089),m),_=Ie(g+He*.5,(v===0?.019:.011)*e(.618,1.512)),x=Ie(g,1,.54),w=le(u,Ie(e.a(),e(0,.086))),T=le(w,y),A=i.point(le(w,_),x,Te(d,.48),0,1,0);i.point(le(w,_,-1),x,Te(d,.64),0,-1,0),i.point(T,x,Te(d,e(.97,1.441)),m*2.9,0,1),i.tri(A,A+1,A+2)}if(s%9===0)for(let v=0;v<8;v++){let g=e.a();i.kind=Jt,Gt(i,u,Ie(g,e(.054,.208),e(.035,.172)),e(.014,.034),Je(2177814,8165690,e()),.385,e.n(.818),!0)}}for(let s=0;s<261*t;s++){let r=s%2===0?e(-15.604,Bt-.11):e(11.44,32.61),o=s%3===1?-1:1,a=o*e(1.24,qn(r,o)-.018),l=C(r,gn(r,a)-.028,a);if(!(l.y<.12))for(let c=0;c<4;c++){let u=c*2.41+e.n(.433),f=le(l,Ie(u,e(.029,.211),e(.117,.35))),h=3.33+e(0,1.651);i.bud(l,h-.56,.647,An),ls(i,l,f,.0048,ce(6520893),.44),i.bud(f,h,.91,fi),Bs(i,e,f,Ie(e.a(),e(.05,1),1).normalize(),e(.022,.042),c===1?3:0,.44)}}}function e0(){let i=new ln("西湖荷叶",8200),e=it(4184),t=[[-8.87,4.81,.923,.534,31],[-9.96,4.91,.47,.59,17],[-3.24,6.05,.569,.51,17],[-4.23,4.237,.29,.39,8],[-8.566,8.3,.34,.39,6],[6.371,1.461,1.512,.28,21],[-4.446,-1.445,1.431,.187,11],[-11.479,-7.781,1.211,.79,37],[17,-3.455,2.09,.432,39],[19.08,3.7,2.23,.44,34],[22.81,4.172,1.47,.522,17],[31.2,3.96,2.46,.511,28],[3.218,-4.767,.56,.717,11],[-6.541,-1.412,.79,.344,18],[1.963,1.806,.36,.32,8]];for(let[n,s,r,o,a]of t){let l=[];for(let c=0;c<a;c++){let u=e.a(),f=Fn(e()),h=C(n+r*ge(u)*f,e(.01,.024),s+o*Q(u)*f),d=e(.048,.141);mc(h.x,h.z)>-.063||l.some(p=>p.distanceTo(h)<d*.915)||(l.push(h),i.bud(te(h,0,-.096),2.16+e(0,1.838),e(1.23,1.881),Mr),wr(i,e,h,d,Je(4411676,9676864,e()),e.n(.094),e.n(.093),!0))}}return i}function jx(i,e){let t=ce(8943971);for(let r of[3.57,4.42])for(let o=33.75;o<=36;o+=.535)i.bud(C(o,-.4,r),1.453,1.34,Bi),Ot(i,C(o,.22,r),.41,.724,.42,Te(t,e(.814,1.14)));for(let r=0;r<12;r++){let o=33.593+r*.224;i.bud(C(o,-.241,3.827),2.12+r*.05,.72,pc),Ot(i,C(o,.603,3.844),.219,.132,1.589,Te(e2,e(.87,1.15)))}let n=ce(5589816),s;for(let r=0;r<=32;r++){let o=r/32,a=C(12.817+23.11*o,.005,5.414+3.79*Q(He*o)-.634*o+.088*Ye(r*.841,1.3)),l=te(a,0,e(.069,.21));i.bud(te(a,0,-.08),2.811+o*.869,.674,an),at(i,te(a,0,-.076),l,.024,n,6,.021),at(i,l,te(l,0,.019),.022,ce(12101256),6),s&&gt(i,s,te(l,0,-.033),.006,.006,ce(11970697)),s=te(l,0,-.033)}}function Qx(i,e,t){let n=[[-11.64,3.523,.438],[-12.309,3.284,.495],[-11.424,3.913,.244],[-10.971,2.466,.338],[-11.849,1.766,.351],[-9.881,1.647,.376],[-13.163,2.329,.427],[-13.637,3.591,.338],[-10.571,-1.829,.521],[-13.291,-2.949,.59],[-14.266,-1.619,.448],[-15.411,1.776,.634],[11.165,1.63,.352],[11.694,2.482,.425],[12.586,1.557,.374],[11.823,-2.281,.358],[13.012,-1.941,.377],[15.314,2.25,.631],[15.952,-1.887,.33]];for(let s=0;s<96;s++){let r=s<51?e(-21,-9.33):e(12.6,46),o=s%2?1:-1;n.push([r,o*e(1.42,qn(r,o)-.354),e(.203,.477)])}for(let[s,r,o]of n){let a=C(s,gn(s,r)-.056,r);if(a.y<.23||je(r)<1.044+o*.681)continue;let l=Je(1848606,6649910,e()),c=1.627+e(.13,1.146)+.014*je(s),u=e(0,10),f=(v,g)=>{let m=ge(v*He*.533),y=Q(v*He*.533),_=Ie(g,y,m),x=1+.112*Ye(_.x*2.44+u,_.z*2.34)+.054*Ye(_.y*4.2+u,_.x*6);return[le(a,Ie(g,y*o*x,(.263+.813*m)*o*x)),_]},h=t>.6?16:12,d=t>.6?8:6;i.bud(a,c,.933,co);for(let v=0;v<=d;v++)for(let g=0;g<=h;g++){let m=bt*g/h,[y,_]=f(v/d,m),x=i.point(y,_,Te(l,.59+.173*e()+.241*_.y),0,0,.8);v*g&&i.quad(x-h-2,x-h-1,x,x-1)}let p=Math.ceil(t*o*694);for(let v=0;v<p;v++){let g=e.a(),m=Fn(e()),[y,_]=f(m,g),x=le(y,_,o*e(.051,.178)),w=Je(1652508,9151035,Ue(.354+.337*_.y+e.n(.361)));for(let T=0;T<3;T++)i.bud(te(y,0,-.086),c+.611+e.n(.157),.852,co),Gt(i,Ze(y,x,.396),Ie(g+T*2.418,e(.031,.081),e(-.019,.081)),e(.012,.027),Te(w,e(.847,1.109)),.21,e.n(1.329),!0)}}}function t0(){let i=new ln("雪中浮索",650),e=it(1893),t=ce(4739163),n=ce(9733240),s;for(let r=0;r<=16;r++){let o=1.138+.937*r,a=2.531-.00154*o*o*o*.352+e.n(.06),l=e(.092,.157),c=C(a,l,o);if(i.bud(C(a,-.11,o),2.42+.04*r,.71,an),at(i,te(c,0,-.19),c,.017,t,6,.014),at(i,c,te(c,0,.027),.019,ce(15003377),6),s){let u=te(Ze(s,c,.5),-.022,-.026,0);ut(i,[s,u,c],.0042,n,4)}s=c}for(let r=0;r<i.len;r++)i.data[18*r+15]+=512;return i}var e2=ce(12169121);function n0(i){let e=new ln("白堤",104e3),t=new ln("堤岸草木",Math.ceil(282e3*i)),n=new ln("叠石",53e3),s=it(204610);return Qd(e,-31.9,Bt-.002,167,94),Qd(e,kt+.002,62.78,209,52),Ec(e,s,-31.9,Bt+.089,!1),Ec(e,s,kt-.009,62.7,!1),jx(e,s),$x(n,s),Kx(t,it(24176),i),Qx(t,it(23789),i),[e,n,t]}var t2=[[1453085,5468973,10531911],[2044443,7768365,12239448],[2439465,5272630,10335308],[1584159,4680237,10399318],[1584674,5798200,11712083]],i0=[[-12.263,2.608,3.518,1.514,0],[-14.926,1.977,2.795,1.243,1],[-15.335,2.276,3.962,1.731,2],[-10.839,2.052,2.123,.939,3],[-9.915,1.469,.723,.466,2],[-10.788,-2.033,3.311,1.224,3],[-12.355,-2.277,3.144,1.538,0],[-14.466,-2.359,3.82,1.589,1],[-16.791,-2.61,4.034,1.628,0],[-16.996,3.822,3.998,1.593,3],[-17.69,-4.54,4.244,2.297,4],[-19.844,2.78,4.479,1.842,2],[-20.721,-2.48,4.23,1.491,1],[-23.477,-3.01,3.76,2.27,3],[-24.888,2.691,3.231,1.754,1],[11.31,-2.198,2.741,1.334,2],[11.495,1.946,2.724,1.535,0],[13.153,2.496,2.907,1.386,1],[13.836,-2.405,3.392,1.234,2],[15.927,-1.888,2.883,1.385,0],[15.866,2.022,3.382,1.203,2],[18.279,2.196,3.801,1.662,1],[18.723,-2.31,3.1,1.328,3],[20.975,2.293,3.276,1.413,4],[21.49,-2.157,3.589,1.318,1]];for(let i=0;i<13;i++){let e=23.304+i*2.878;for(let t of[-1,1])i0.push([e+.385*t,2.163*t+.135*Q(i),3.396+.438*ge(.87*e+2*t),1.47+.148*Q(e*2.7+t),(i+(t+1))%5])}function n2(i,e,t,n,s){let[r,o,a,l,c]=t,u=it(55773+s*717),f=it(2111+s*120),h=r<0&&r>-17||r>10&&r<14,d=r>24||r<-17,p=h?10:d?8:9,v=h?1:d?.639:.883,g=C(r,gn(r,o)-.117,o),m=r>10,y=1.63+.024*je(r)+u(-.16,.39),_=a*u(.0227,.0368),x=u.a(),w=ce(5719858,u(.76,1.21)),T=(E,D=0,F=0)=>le(le(g,Ie(x,a*.124*E,a*E)),Ie(F,D)),A=[g,T(.096,a*.021,x-1.4),T(.186,a*.031,x-1.87),T(.329,a*.021,x-1.127),T(.446,a*.03,x+.211),T(.614,a*.054,x+1.52),T(.793,a*.069,x+1.47)],[P,b,S]=t2[c];function L(E,D,F,B,z,O){i.bud(E[0],B,z,Sn),ut(i,E,D,F,O,{bark:O>=8})}L(A,[1.693,1.21,1.014,.912,.703,.425,.131].map(E=>_*E),w,y,1.177,h?16:9);for(let E=0;E<6;E++){let D=E*2.39+r,F=le(g,Ie(D,_*1.528,.164)),B=le(g,Ie(D+.153,_*u(1.681,3.772)));B.y=gn(B.x,B.z)-.046,L([A[1],F,B],[_*.675,_*.409,.009],w,y,.686,7)}let N=u.a();for(let E=0;E<p;E++){let D=E/(p-1),F=E*2.39996+N,B=u(.334,1.11),z=E<5?3:4,O=Ze(A[z-1],A[z],u(.48,1)),X=l*((1-D*.716)*u(.666,1.097)),V=T((m?.411:.468)+.381*D+u(-.091,.085),X,F),W=le(Ze(O,V,.462),Ie(F+He/2,u.n(.149),a*u(.02,.076))),$=le(Ze(W,V,.531),Ie(F-He/2,u.n(.106),a*u(-.014,.046))),re=y+.697+D*.189+u.n(.14);L([O,W,$,V],[.597,.361,.235,.074].map(Ae=>_*Ae),Te(w,u(.677,1.08)),re,.831,h?8:6);let Se=h?6:d?4:5;for(let Ae=0;Ae<Se;Ae++){let J=F+(Ae===0?0:(Ae%2===0?1:-1)*u(.471,2.42)),ee=Ze($,V,u(-.722,1.023)),se=l*u(.259,.492),xe=le(ee,Ie(J,se,a*u(.048,.157))),ue=le(Ze(ee,xe,.481),Ie(J-.761,u.n(.089),u(-.026,.132))),Fe=re+.578+u.n(.16);L([ee,ue,xe],[_*.213,.011,.0037],Te(w,.818),Fe,.622,5);let Xe=l*u(.227,.387),Qe=((xe.y-g.y)/a-.51)*.812+.229+.112*ge(J)+.128*Ye(xe.x*3.4,xe.z*2.1),Le=Je(P,b,Ue(Qe)),Pe=Je(b,S,Ue(Qe)),be=Math.max(5,Math.round((h?21:d?12:16)*n)),ze=Te(w,.712);for(let pe=0;pe<be;pe++){let ke=pe*2.39996+J,et=(pe+f())/be,Ke=f(-.63,.984),U=Fn(1-Ke*Ke)*Fn(et),M=le(xe,Ie(ke,U*Xe,Ke*Xe*.901)),R=Ze(ue,xe,f(.388,1.012)),G=le(Ze(R,M,.64),Ie(ke+He*.5,f.n(.064),f.n(.073))),K=Fe+.301+f(.08,.58);if(h||!d&&pe%2===1){i.bud(R,K-.082,.639,Sn);let Me=Ie(ke+He*.5,h?.006:.007),Ee=i.point(le(R,Me),Mt,ze,.046);i.point(le(R,Me,-1),Mt,ze,.046),i.point(M,Mt,ze,.288),i.tri(Ee,Ee+1,Ee+2)}let q=h?12:d?10:11,Re=(d?.163:h?m?.092:.074:.119)*f(.738,1.24)*Xt(1/n,.356),ae=.367+.252*Ke+.088*ge(ke)+f.n(.186);for(let Me=0;Me<q;Me++){let Ee=(Me+f(.061,.991))/q,de=Ee<=.58?Ze(R,G,Ee/.58):Ze(G,M,(Ee-.58)/.42),De=2.39*Me+ke+f.n(.381),Ce=Re*f(.56,1.19)*(.83+.3*Ee),ve=Ie(De,Ce,f(-.711,.921)*Ce+.011),fe=Ze(Le,Pe,Ue(ae+.21*Ee+f.n(.231))),Ve=.291+Ee*.525;e.bud(de,K+Ee*.48+f.n(.231),.957+f()*.37,Jt),Gt(e,de,ve,Ce*f(.206,.394),Te(fe,f(.782,1.214)),Ve,f.n(1.207),!0)}if(h&&c===1&&pe%4===0)for(let Me=0;Me<3;Me++){let Ee=le(M,Ie(f.a(),f(.04,.097),f.n(.037)));e.bud(Ee,K+.24,1.181,fi);for(let de=0;de<5;de++)Gt(e,Ee,Ie(de*1.256,f(.027,.044),f.n(.035)),.017,Je(16763576,16774365,f()),.82,f.n(.506),!0)}}}}}function s0(i){let e=new ln("白堤枝干",92e3),t=new ln("堤上绿荫",Math.floor(91e4*i));return i0.forEach((n,s)=>n2(e,t,n,i,s)),[e,t]}var r0=`uniform sampler2D uNoise;
uniform vec3 uSun;
uniform vec2 uWeather;
uniform float uCover,uReflecting;
varying vec3 vPos,vNormal;
varying float vTint;
varying float vSlope;
#ifdef GROVE
varying vec3 vLocal;
#endif
void main(){
if(vPos.y<0.) discard;
vec3 ray=vPos-cameraPosition;
float d=length(ray);
ray/=d;
vec3 n=normalize(vNormal);
#ifndef GROVE
if(n.y<.0)n=-n;
#endif
float rain=uWeather.x,snow=uWeather.y,cloud=rain+snow;
vec2 uv=vPos.xz+vPos.y*vec2(.216,1.186);
vec4 a=texture2D(uNoise,uv*.047);
vec4 b=texture2D(uNoise,uv*.293);
vec4 grain=texture2D(uNoise,(uv+vec2(1.7,.439))*.717,-.69);
#ifdef GROVE
vec4 leaflet=texture2D(uNoise,vPos.xy*.149+vPos.zy*vec2(-.114,.06),-1.66);
float edge=dot(vLocal,vLocal);
float branch=b.g*.322+grain.r*.259+leaflet.a*.287+.214*leaflet.g;
if(edge>branch*1.042+.353||branch<.246)discard;
n=normalize(vNormal-vec3(ray.x,.0,ray.z)*.36+vec3(.0,.268,.0)+.91*(vec3(grain.r,leaflet.r,leaflet.g)-.5));
#endif
float sun=smoothstep(-.437,.887,dot(uSun,n)+.26*(a.r-.5));
float blade=a.g*.339+b.r*.722+.215*grain.g;
float lamp=pow(max(0.,dot(ray,uSun)),9.);
float deep=smoothstep(195.,356.,d);
float hill=smoothstep(.1,14.56,vPos.y);
#ifdef GROVE
float rim=smoothstep(.073,1.123,dot(n,uSun)+.316+.63*(b.g-.5))*smoothstep(-.19,.811,vSlope);
float light=smoothstep(.168,.98,.321*vSlope+.25*sun+.34*blade+.136*grain.g+.116*branch);
vec3 green=mix(vec3(.009,.023,.013),vec3(.091,.139,.032),light*light)*vTint;
float reach=smoothstep(.076,.921,vSlope-.37*dot(n,ray)+.23*(grain.g-.5));
green+=rim*vec3(.253,.271,.103)*(.281+.558*b.g+.124*grain.r)*vTint;
green*=.283+.436*b.g+.561*leaflet.g+.446*leaflet.a;
float tip=smoothstep(.562,.786,.367*blade+.584*branch+.093*grain.g);
green+=vec3(.38,.361,.094)*tip*reach*(.26+.91*rim);
green=mix(green,vec3(.781,.853,.917)*(.41+.509*light+.178*leaflet.g),smoothstep(.19,1.08,uCover*(.703+.294*vSlope+.341*b.g)));
#else
float light=clamp(.276*sun+.318*a.g+.257*b.b+.381*grain.r,.0,1.);
vec3 green=mix(vec3(.009,.022,.021),vec3(.122,.151,.032),light*light);
green*=.223+.888*sun;
green=mix(green,vec3(.382,.51,.56)*(.58+.42*light),.915*uCover);
green=mix(green,vec3(.551,.461,.371),.71*smoothstep(.38,.89,a.g+.123*b.g)*(1.-smoothstep(.081,.29,vPos.y)));
#endif
float bark=smoothstep(.2,.94,b.r+.24*grain.a);
vec3 far=mix(vec3(.017,.059,.092),vec3(.131,.233,.289),(.291+.513*sun)*(.36+.31*a.r+.337*bark));
far+=vec3(.047,.071,.046)*(a.g-.3);
green=mix(green,far,deep*(1.-.361*uCover));
float haze=1.-exp(-(.000852+.000356*deep)*d);
float band=(.378+.267*b.r+.187*grain.b+.31*a.g);
float air=(.69+.311*a.r)*(1.-smoothstep(3.,26.,vPos.y));
haze*=.774+.274*air;
vec3 fog=mix(vec3(.11,.303,.556),vec3(.519,.668,.839),lamp*.288+.312*air);
vec3 col=mix(green,fog,haze);
float veil=deep*(1.-smoothstep(5.,27.,vPos.y))*(.91+.363*band);
col+=vec3(.063,.081,.102)*veil;
col+=vec3(.037,.052,.076)*lamp;
col+=vec3(.019,.033,.042)*deep*band;
if(cloud>.001){
vec3 grey=mix(vec3(.238,.335,.374),vec3(.489,.576,.654),snow);
vec3 forest=mix(green,vec3(dot(green,vec3(.27,.67,.06))),.571);
forest*=mix(vec3(.492,.593,.71),vec3(.893,.996,1.098),snow);
float mist=1.-exp(-(.0038+rain*.00196)*d*(.78+air*.39));
vec3 wet=mix(forest,grey,mist);
if(snow>.0){
float horizontal=dot(normalize(ray.xz),vec2(.632515,.774548));
float front=dot(normalize(ray.xz),vec2(.774548,-.632515));
float light=exp(-5.58*pow(abs(horizontal-.208),2.))*smoothstep(.231,.942,front);
float curtain=.58+.194*a.r+.119*b.r+.21*air;
vec3 iceSky=mix(vec3(.336,.444,.627),vec3(.69,.737,.839),light*(.763+.237*air));
vec3 frosted=mix(green,vec3(dot(green,vec3(.268,.583,.149))),.583);
frosted*=vec3(.532,.621,.844);
float haze=1.-exp(-(.00173+.00211*light)*d*curtain);
frosted=mix(frosted,iceSky,haze);
frosted+=vec3(.109,.118,.139)*deep*(.591+.409*light);
frosted=mix(frosted,iceSky,.14*deep);
wet=mix(wet,frosted,snow);
}
col=mix(col,wet,min(1.,cloud));
}
gl_FragColor=vec4(col,mix(min(.994,d*.01),1.,uReflecting));
}
`;var s2=[[-170,65],[0,72],[216,83],[280,67],[357,72],[413,51],[445,56],[498,40],[553,53],[590,48],[642,32],[674,33],[713,57],[755,72],[837,56],[905,29],[932,27],[988,62],[1046,43],[1077,25],[1092,32],[1136,55],[1188,63],[1309,34],[1331,30],[1381,51],[1458,50],[1510,66],[1607,34],[1640,27],[1697,32],[1860,69]],r2=[[-250,135],[-40,181],[97,179],[172,194],[219,217],[364,244],[449,264],[568,273],[658,318],[770,344],[911,322],[1065,305],[1146,285],[1201,233],[1226,176],[1275,154],[1332,143],[1394,117],[1427,91],[1535,81],[1599,86],[1660,77],[1769,76],[1921,113]];function o0(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=Ue((e-n[0])/(s[0]-n[0]));return rt(n[1],s[1],rt(r,r*r*(3-2*r),.481))}var a0=C(-17.816,0,13.351);function au(i){let e=844+1283*Math.tan(i),t=1-oe(.622,.738,je(i)),n=Q(i),s=ge(i),r=(p,v)=>Ye(n*p+v,s*p+15.826),o=147+59*r(3.7,3)+36*r(9,2),a=rt(o,o0(r2,e),t)+4.84*r(43,7)+1.56*r(102,41),c=7.109+rt(.041+.054*r(5,23)+.023*r(22,33),734e-6*(105.43-o0(s2,e))*s,t)*456+.696*r(53,1.8)+.53*r(260,77)+.228*r(437,15),u=le(wf.clone().multiplyScalar(s),Tf,n),f=1-oe(152,289,a),h=5.147+2.234*r(14,2.7)+.879*r(62,1.243)+.84*f+t*(2.395*(1-oe(151,503,e))+1.98*oe(1467,1658,e));function d(p){let v=p-a,g=a0.x+u.x*p,m=a0.z+u.z*p,y=Zt(g*.041,m*.035,5),_=Zt(g*.013,m*.013,4),x=(h*(.798+.11*ge(p*.095+i*7))+.81*y+2.03*_)*oe(-.68,24,v),w=oe(0,1,1-je((v-96)/78)),T=(7.23+2.724*r(8.36,38)+2.36*_+.771*y)*w,A=(11.63+5.42*r(8.96,31)+1.589*r(38,19)+2.02*_+1.219*y)*oe(49,124,v),P=(15.271+7.546*r(7.76,16.86)+2.21*r(29,44)+1.371*y)*oe(243,369,p)*oe(26,105,v),b=c*oe(358,449+r(6.6,4)*25,p)+y*.677+1.255*_,S=((g-gi.x)/18.2)**2+((m-gi.z)/30.1)**2,L=10.678*Math.exp(-S*.631)+.32*_+.19*y,N=_t(x,T,A,P,b,L)*oe(-1.35,7.64,v)-.156;return C(g,N,m)}return{ground:d,distance:a,promontory:f}}var o2=`
 uniform vec2 uWeather;
 varying vec3 vPos,vNormal;
 varying float vTint;
 varying float vSlope;
 #ifdef GROVE
 varying vec3 vLocal;
 attribute vec4 aAnchor;
 attribute vec3 aShape;
 #endif
 void main(){
  #ifdef GROVE
   vec3 p=position;
   float n=sin(dot(p,vec3(21.42,15.798,33.625))+aShape.y*55.);
   vLocal=p;
   float theta=aShape.y*6.2831853;
   p.xz=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p.xz;
   p.xz+=p.y*vec2(.11,.028)*sin(theta*5.);
   p*=1.+.096*n;
   vNormal=p;
   vSlope=p.y;
   p.y*=aShape.x;
   vPos=aAnchor.xyz+p*aAnchor.w;
   vTint=aShape.z;
  #else
   vPos=position;vNormal=normal;vTint=.0;vSlope=0.;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
 }
`;function c0(i,e){let{westWorld:t,u:n}=i;function s(m,y){let _=new xt({uniforms:n,vertexShader:o2,fragmentShader:r0,side:Rt,defines:y?{GROVE:1}:{}}),x=new qt(m,_);x.frustumCulled=!1,x.name=y?"远岸林丛":"湖山叠翠",x.renderOrder=y?21:20,x.layers.set(2),t.add(x)}let r=[],o=[],a=[],l=Math.ceil(e?924:616),c=e?617:420;for(let m=0;m<c;m++)a.push(-He+(He-.727)*m/c);for(let m=0;m<l;m++)a.push(-.727+1.454*m/l);for(let m=0;m<=c;m++)a.push(.727+(He-.727)*m/c);let u=[-3,0,.8,1.8,3.2,4.4,5.9,8.6,10.3,12.8,15.7,19,22.3,26.7,31.6,38,44.8,53.7,65.4,74],f=e?34:24;for(let m=0;m<a.length;m++){let y=au(a[m]),_=u.map(x=>x+y.distance);for(let x=1;x<=f;x++)_.push(rt(_[u.length-1],488,x/f));for(let x=0;x<_.length;x++){let w=y.ground(_[x]),T=r.length/3,A=_.length;r.push(w.x,w.y,w.z),m&&x&&o.push(T-A-1,T-1,T,T-A-1,T,T-A)}}let h=[[],[]];function d(m){let _=(m<0?31.9:62.78)-9,x=it(m<0?86801:36289),w=(S,L)=>{let N=m<0?L<0?9.47:6.13:3.08,E=.56*Ye(S*.579,L)+1.68*Ye(S*.15,L*7.5),D=(m<0?8.451:6.893)+.222*S+E;return N*(.31+.69*oe(0,5.84,S))+D*oe(3.14,14.2,S)},T=(S,L)=>{let N=w(S,Math.sign(L)),E=L*N,D=(_+S)*m,F=oe(3.4,9.9,S),B=oe(4.3,36,S),z=.82+.33*F+(.86+2.1*B)*Zt(D*.136,E*.141,4)+.29*Ye(D*.86,E*.85),O=1.51+1.59*Zt(D*.043,E*.093),X=.566+F*z+O*B,V=oe(6.78,9.18,S)+.921*oe(1.71,4.525,je(E)),W=.554+.124*F,$=rt(W,X,Ue(V))*oe(.5,4,S),re=(1-je(L))*N;return C(D,-.251+($+.251)*oe(-.04,1.35+.126*B,re),E)},A=e?86:63,P=e?139:96,b=[];for(let S=0;S<=P;S++){let L=211*Xt(S/P,2.232),N=[];for(let E=0;E<=A;E++){let D=T(L,E*2/A-1),F=r.length/3;N.push(F),r.push(D.x,D.y,D.z),S&&E&&o.push(b[E-1],b[E],F,b[E-1],F,F-1)}b=N}for(let S=0;S<(e?1110:748);S++){let L=3.73+Xt(x(),1.756)*126,N=x.n(.989),E=T(L,N);if(je(E.z)<1.686&&L<8.879||E.y<.176)continue;let D=x(.28,1.36)*(1+.721*oe(4,26,L));for(let F=0;F<3;F++){let B=x.a(),z=F===0?0:x(.41,.956)*D,O=D*(F===0?1:x(.418,.865));h[+(e&&L<35)].push([E.x+z*ge(B),E.y+D*x(.21,.86),E.z+z*Q(B),O,x(.773,1.461),x(),x(.56,1.121)])}}}d(-1),d(1);let p=new jt;p.setAttribute("position",new tn(r,3)),p.setIndex(o),p.computeVertexNormals(),s(p,!1);let v=it(274019),g=e?7460:4920;for(let m=0;m<g;m++){let y=m<g*.54?v(-.723,.715):v(-He,He),_=au(y),x=Xt(v(),1.418)*61,w=_.ground(_.distance+x),T=v(.436,1.452)*(1.202+.226*oe(161,380,_.distance))*(e?1:1.17),A=_.distance<228&&x<28&&je(y)<.786,P=v(.813,1.432);for(let b=0;b<(A?4:2);b++){let S=T*(b===0?.93:v(.351,.778)),L=v.a(),N=b===0?0:T*v(.466,1.029);h[+(A&&e&&b<3)].push([w.x+ge(L)*N,w.y+.391*T+v.n(T*.239),w.z+Q(L)*N,S,P*v(.86,1.218),v(),v(.514,1.247)])}}for(let m=0;m<h.length;m++)h[m]=h[m].filter(([y,_,x,w])=>Math.hypot(y-gi.x,x-gi.z)>2.61+w);for(let m=0;m<(e?732:426);m++){let y=-.4904+v.n(.122),_=236+v.n(24),x=au(y).ground(_);if(Math.hypot(x.x-gi.x,x.z-gi.z)<2.571)continue;let w=v(.632,1.685),T=Math.min(11.384+.697*Q(59*y)+v.n(.27),x.y+w*1.4);h[0].push([x.x,T-w,x.z,w,v(.838,1.082),v(),v(.49,.91)])}for(let m=0;m<2;m++){let y=h[m];if(!y.length)continue;let _=new Ps,x=[],w=m?5:3;for(let T=0;T<w;T++){let A=T*He/w,P=(S,L)=>[S*ge(A)+Q(A)*L*.27,L,S*Q(A)-ge(A)*L*.27],b=[P(-1.14,-1.14),P(1.14,-1.14),P(1.14,1.14),P(-1.14,1.14)];x.push(...b[0],...b[1],...b[2],...b[0],...b[2],...b[3])}x.push(-1,.06,-1,1,.22,-1,1,.46,1,-1,.06,-1,1,.46,1,-1,.28,1),_.setAttribute("position",new tn(x,3)),_.setAttribute("aAnchor",new ns(new Float32Array(y.flatMap(T=>T.slice(0,4))),4)),_.setAttribute("aShape",new ns(new Float32Array(y.flatMap(T=>T.slice(4))),3)),_.instanceCount=y.length,s(_,!0)}}async function l0(i,e,t){let n=i.addWest;n(jd(e?.68:1)),await t();for(let o of n0(e?.508:1))n(o);n(e0(),i.padMaterial),await t();for(let o of s0(e?.362:.727))n(o);await t(),c0(i,!e),Vd(i);let s=Wd(i,e),r=n(t0());return{update(){s();let o=oe(.326,.87,i.u.uCover.value);i.u.uMooring.value=o,r.visible=o>.01}}}var lu=i=>document.querySelector(i),fs=lu("#lake"),u0=lu("#notice"),Vi=new URLSearchParams(location.search),h0=matchMedia("(pointer:coarse)").matches,Gs=matchMedia("(prefers-reduced-motion: reduce)").matches,Pr=!1,hs=h0||navigator.hardwareConcurrency<=4,a2=Pr||Vi.has("still")||Gs,Cc=()=>new Promise(i=>requestAnimationFrame(i));function cu(i){u0.hidden=!1,u0.textContent=i,lu("#ripple").hidden=!0}async function c2(){let i=location.hash==="#duanqiao"||Vi.has("bridge")||location.hash!=="#ting"&&!Vi.has("island")&&!Vi.has("night"),e=Bf(fs,null,{mobile:hs,samples:Pr&&Vi.has("samples")?Number(Vi.get("samples")):void 0}),{eye:t,draw:n,add:s,device:r,u:o}=e,a=_f(),l=[];async function c(R){let G=+R;if(l[G])return l[G];let K=rd(R),q;if(await Cc(),R)q=await l0(e,hs,Cc);else{let{map:Re,land:ae,rockery:Me}=af();o.uLand.value=Re,s(ae,e.soilMaterial),s(kf(Me,hs?.48:1)),s(Me),s(lf()),await Cc();for(let Ee of uf(hs?.626:1))s(Ee);await Cc(),s(df(hs?.484:1)),s(gf(hs?.651:1)),s(pf(hs?.741:1)),s(mf()),q=Hf(e)}return l[G]={life:q,cast:bd(e,R,a.get(R),await K),prefs:a.get(R),cycle:0,gifts:Vf(e,R),time:0,flow:0,growth:a2?8:.283,pose:null}}let u=await c(i);e.setScene(i),u.gifts.show();let f=Vi.has("resolution")?Ue(Number(Vi.get("resolution")),.45,2):0,h=0;function d(){h=0;let R=_t(1,innerWidth),G=_t(1,innerHeight),K=f||Nt(devicePixelRatio,Math.sqrt((hs?109e4:173e4)/(R*G)));e.resize(R,G,K)}d(),addEventListener("resize",d);let p=0,v=!Pr,g=[],m=!1,y=!1,_=Number(Vi.has("night")),x=_,w=_,T=1,A=0,P=0,b=0,S=0,L=[0,0,0],N=20,E=kd(),D=0,F=-12,B=1,z=C(0,200,0),O=0,X=0,V=0,W=1;function $(R){B=R,Ke.speed(B)}function re(){$(B?0:1)}function Se(R){O<.001&&o.uAutumnRoot.value.copy(R),X=O,V=1-V,W=0}function Ae(){Ke.condition(i,i?A:x<.25?0:x<.73?1:2)}function J(R){i||(u.cycle=0,$(1),x=R,w=_,T=0,Ae())}function ee(R){i&&(u.cycle=0,$(1),A=R,L=[P,b,S],N=0,Ae())}function se(){i?ee((A+1)%3):J(x<.25?.482:x<.73?1:0)}let xe=()=>1+1.248*P-.668*b;function ue(R){if(u.time+=R*(Gs?.42:1),u.growth=Nt(8,u.growth+R*1.082),u.prefs.interval&&u.growth>=6.42&&(u.cycle+=R,u.cycle>=u.prefs.interval&&se()),i){if(u.flow+=R*xe()*(Gs?.42:1),N<6){N+=R*(Gs?14:1);let G=oe(0,2.24,N);P=rt(L[0],+(A===1),G),b=rt(L[1],+(A===2),G),S=rt(L[2],+(A===2),A===2?oe(.31,5.46,N):oe(0,3.62,N))}return}T<1&&(T=Nt(1,T+R/(Gs?.27:1.012+3.658*Math.abs(x-w))),_=rt(w,x,oe(0,1,T))),W<1&&(W=Nt(1,W+R/(Gs?.214:3.342)),O=rt(X,V,oe(0,1,W)))}function Fe(R,G=1){o.uRings.value[D].set(R.x,R.z,u.time,G),D=(D+1)%o.uRings.value.length}function Xe(R,G){i&&t.position.distanceTo(R)>75||(Fe(R,G),e.school.call(R,t.position.distanceTo(R)),u.cast.visit(R),E.splash(R.clone().project(t).x))}function k(R){if($(1),!i&&u.growth>2.47&&R.y>=2.353&&R.y<4.76&&je(R.x)<1.29&&je(R.z+2.12)<1.33){se();return}if(o.uTouch.value.set(R.x,R.y,R.z,u.time),i){if(u.growth<1.6)return;if(Er.some(([q,Re])=>Mn(q-R.x,Re-R.z)<.201&&R.y>Qt(q)+.185)){se();return}if(R.x>=Bt&&R.x<=kt&&je(R.z)<1.495){u.cast.sail(u.time);return}let K=gn(R.x,R.z);R.y<.32&&K<0?(Xe(R,1.07),u.gifts.plant(R,!0)):je(R.z)<1.24&&R.y<1.3?u.cast.sail(u.time):R.y-K<.89&&S<.48&&u.gifts.plant(R);return}if(u.growth<3.15)return;let G=vt(R.x,R.z);R.y<.125&&G<.045||G<-.025&&R.y<.281?(Xe(R,1.12),u.gifts.plant(R,!0)):R.y>1.815&&R.y-G>.976?Se(R):R.y-G<.864&&u.gifts.plant(R)}function Qe(R,G,K){if(Ke.reveal(),!B||u.time-F<.26||Le.moving)return;let q=K(R,G);!q||q.distanceTo(z)<.612||q.length()>(i?31:14.5)||(z.copy(q),F=u.time,(i?gn(q.x,q.z)<-.03:q.z>4||q.x>8.4||q.x<-9.7)&&Fe(q,.176))}let Le=Wf(fs,e,{touch:k,hover:Qe,water:R=>{$(1),Xe(R,1.26)},activity:()=>Ke.reveal()});Le.select(i);function Pe(){e.school.reset(),o.uTouch.value.w=-100;for(let R of o.uRings.value)R.set(0,0,-100,0);F=-12,z.set(0,200,0)}function be(){u.growth=.127,$(1),Pe(),u.cycle=0,u.cast?.reset(),i||(O=X=V=0,W=1),Le.reset(),u.gifts.clear()}async function ze(R=!i){if(!(y||m||R===i)){y=!0,Ke.pending(!0);try{let G=await c(R);u.pose=Le.save(),e.setScene(R,!Gs&&!Pr),i=R,u=G,Pe(),u.gifts.show(),Ae(),Le.select(i,u.pose),h=0,p=0,u.growth<7.9&&$(1),U()}catch(G){console.error(G),cu("场景没有加载完成，请刷新后再试。")}finally{y=!1,Ke.pending(!1)}}}function pe(){m||(U(),fs.toBlob(R=>{if(!R)return;let G=document.createElement("a");G.href=URL.createObjectURL(R);let K=i?["断桥春晴","断桥烟雨","断桥残雪"][A]:"湖心亭"+(_>.73?"月夜":_>.25?"晚霞":O>.6?"金秋":"晴日");G.download="云汀-"+K+".png",G.click(),setTimeout(()=>URL.revokeObjectURL(G.href),15e3)},"image/png"))}function ke(R,G){if(a.set(i,R,G),R==="interval"&&(u.cycle=0),h=0,(R!=="interval"||G)&&$(1),u.cast?.change(R),!i&&u.prefs.monks&&(R==="monkMode"||R==="monks")){let K=u.prefs.monkMode,q=Math.sqrt(Ue(1.496/t.aspect,1,2.16));K==="tea"?(Le.goTo(C(-.116,2.785,-2.128),6.62/q,.173),Le.goal.yaw=.719+Math.round((Le.state.yaw-.719)/(Math.PI*2))*Math.PI*2):K==="watch"?(Le.goTo(C(-1.588,.376,2.956),6.49/q,.497),Le.goal.yaw=2.554+Math.round((Le.state.yaw-2.554)/(Math.PI*2))*Math.PI*2):R==="monkMode"&&Le.reset()}}function et(){$(1),u.growth<6.03&&(u.growth=6.03),u.cast?.cue(),i?Le.watch(u.cast.cameo.shot):Le.reset()}let Ke=Md(fs,E,{prefs:()=>u.prefs,change:ke,cue:et,home:Le.reset,restart:be,stop:re,toggle:se,photograph:pe,swap:ze,sunset:()=>J(x===.482?0:.482)},h0);Ae();function U(R=0,G=!1){let K=Le.update(R);if(G&&!K&&!B&&!e.fading){if(++h>12)return}else h=0;o.uTime.value=u.time,o.uGrow.value=u.growth,o.uFlow.value=u.flow,o.uNight.value=i?0:_,o.uAutumn.value=i?0:O,o.uWeather.value.set(i?P:0,i?b:0),o.uCover.value=i?S:0,e.school.configure(u.prefs),u.life.update(),u.cast?.update();let q=u.prefs.boats&&u.prefs.boatMode!=="moor"?u.prefs.boatMode==="slow"?.661:1:0;E.update(o.uNight.value,Le.state.r,Le.state.yaw,i,o.uWeather.value.x,o.uWeather.value.y,q),n()}function M(R){let G=p?Nt(.09,_t(0,(R-p)*.001)):0;v&&!m&&!document.hidden&&(B&&ue(G*B),u.growth>4.49&&Ke.prompt(),U(G,!0),Pr&&(g.push(Math.round(R-p)),g.length>200&&g.shift())),p=R,requestAnimationFrame(M)}fs.addEventListener("webglcontextlost",R=>{R.preventDefault(),m=!0,document.body.classList.remove("ready")}),fs.addEventListener("webglcontextrestored",()=>{m=!1,d(),U(),document.body.classList.add("ready")}),document.addEventListener("visibilitychange",()=>{p=0,h=0}),U(),Pr&&(fs.style.transition="none"),document.body.classList.add("ready"),requestAnimationFrame(M)}async function l2(){try{if(!fs.getContext("webgl2",{antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})){cu("请在支持 WebGL 2 的浏览器中打开，并启用硬件加速。");return}await c2()}catch(i){console.error(i),cu("花园暂时无法展开，请刷新页面，或使用支持 WebGL 2 的浏览器。")}}requestAnimationFrame(()=>requestAnimationFrame(l2));})();
