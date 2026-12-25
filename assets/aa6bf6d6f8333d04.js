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
(()=>{var Ou=0,hl=1,Bu=2;var fl=1,ku=2,oi=3,Ei=0,_n=1,Rt=2,Li=0,_s=1,dl=2,pl=3,ml=4,rs=5,Ki=100,Vu=101,Hu=102,Gu=103,Wu=104,os=200,Un=201,qu=202,Xu=203,ji=204,Qi=205,Yu=206,Zu=207,Ju=208,$u=209,Ku=210,ju=211,Qu=212,eh=213,th=214,ha=0,fa=1,da=2,bs=3,pa=4,ma=5,ga=6,va=7,gl=0,nh=1,ih=2,Di=0,sh=1,rh=2,oh=3,ah=4,ch=5,lh=6,uh=7;var vl=300,Is=301,Ls=302,xa=303,ya=304,Kr=306,rr=1e3,Ji=1001,Ho=1002,Tn=1003,hh=1004;var jr=1005;var Kt=1006,_a=1007;var ai=1008;var bn=1009,xl=1010,yl=1011,dr=1012,ba=1013,ci=1014,qn=1015,li=1016,Ma=1017,Sa=1018,pr=1020,_l=35902,bl=35899,Ml=1021,Sl=1022,on=1023,or=1026,mr=1027,Qr=1028,wa=1029,wl=1030,Ta=1031;var Aa=1033,eo=33776,to=33777,no=33778,io=33779,Ea=35840,Ca=35841,Ra=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Na=37808,Ua=37809,Fa=37810,za=37811,Oa=37812,Ba=37813,ka=37814,Va=37815,Ha=37816,Ga=37817,Wa=37818,qa=37819,Xa=37820,Ya=37821,Za=36492,Ja=36494,$a=36495,Ka=36283,ja=36284,Qa=36285,ec=36286;var Fr=2300,Go=2301,Vo=2302,sl=2400,rl=2401,ol=2402;var fh=3200,dh=3201;var ph=0,mh=1,Ni="",In="srgb",Ms="srgb-linear",zr="linear",Pt="srgb";var ys=7680;var al=519,gh=512,vh=513,xh=514,so=515,yh=516,_h=517,bh=518,Mh=519,Wo=35044;var Tl="300 es",Kn=2e3,Or=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,qo=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function _0(i,e){return(i%e+e)%e}function Dc(i,e,t){return(1-t)*i+t*e}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(f!==v||c!==h||l!==d||u!==p){let g=1-a,m=c*h+l*d+u*p+f*v,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),T=Math.atan2(w,m*y);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let x=a*y;if(c=c*g+h*x,l=l*g+d*x,u=u*g+p*x,f=f*g+v*x,g===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=w,l*=w,u*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new j,vu=new jn,lt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*v+a*y+c*w,r[3]=o*g+a*_+c*T,r[6]=o*m+a*x+c*A,r[1]=l*v+u*y+f*w,r[4]=l*g+u*_+f*T,r[7]=l*m+u*x+f*A,r[2]=h*v+d*y+p*w,r[5]=h*g+d*_+p*T,r[8]=h*m+d*x+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new lt;function Al(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Br("canvas");return i.style.display="block",i}var xu={};function ar(i){i in xu||(xu[i]=!0,console.warn(i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var St=b0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=Br("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M0=0,cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,zc=new j,pn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Kt,o=ai,a=on,c=bn,l=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=$i(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=vl;pn.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(d+1)/2,w=(m+1)/2,T=(u+h)/4,A=(f+v)/4,R=(p+g)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=A/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),bo.subVectors(this.max,Lr),Ys.subVectors(e.a,Lr),Zs.subVectors(e.b,Lr),Js.subVectors(e.c,Lr),Hi.subVectors(Zs,Ys),Gi.subVectors(Js,Zs),ms.subVectors(Ys,Js);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-ms.z,ms.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,ms.z,0,-ms.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-ms.y,ms.x,0];return!Oc(t,Ys,Zs,Js,bo)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Ys,Zs,Js,bo))?!1:(Mo.crossVectors(Hi,Gi),t=[Mo.x,Mo.y,Mo.z],Oc(t,Ys,Zs,Js,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new j,new j,new j,new j,new j,new j,new j,new j],Zn=new j,_o=new ri,Ys=new j,Zs=new j,Js=new j,Hi=new j,Gi=new j,ms=new j,Lr=new j,bo=new j,Mo=new j,gs=new j;function Oc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var w0=new ri,Dr=new j,Bc=new j,Ss=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Bc)),this.expandByPoint(Dr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new j,kc=new j,So=new j,Wi=new j,Vc=new j,wo=new j,Hc=new j,lr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(So),a=Wi.dot(this.direction),c=-Wi.dot(So),l=Wi.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kc).addScaledVector(So,h),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){Vc.subVectors(t,e),wo.subVectors(n,e),Hc.crossVectors(Vc,wo);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let c=a*this.direction.dot(wo.crossVectors(Wi,wo));if(c<0)return null;let l=a*this.direction.dot(Vc.cross(Wi));if(l<0||c+l>o)return null;let u=-a*Wi.dot(Hc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,v,g)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,v=l*f;t[0]=h+v*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,A0)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),qi.crossVectors(n,Rn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),qi.crossVectors(n,Rn)),qi.normalize(),To.crossVectors(Rn,qi),s[0]=qi.x,s[4]=To.x,s[8]=Rn.x,s[1]=qi.y,s[5]=To.y,s[9]=Rn.y,s[2]=qi.z,s[6]=To.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],w=n[15],T=s[0],A=s[4],R=s[8],b=s[12],M=s[1],I=s[5],D=s[9],E=s[13],L=s[2],U=s[6],B=s[10],F=s[14],z=s[3],q=s[7],V=s[11],G=s[15];return r[0]=o*T+a*M+c*L+l*z,r[4]=o*A+a*I+c*U+l*q,r[8]=o*R+a*D+c*B+l*V,r[12]=o*b+a*E+c*F+l*G,r[1]=u*T+f*M+h*L+d*z,r[5]=u*A+f*I+h*U+d*q,r[9]=u*R+f*D+h*B+d*V,r[13]=u*b+f*E+h*F+d*G,r[2]=p*T+v*M+g*L+m*z,r[6]=p*A+v*I+g*U+m*q,r[10]=p*R+v*D+g*B+m*V,r[14]=p*b+v*E+g*F+m*G,r[3]=y*T+_*M+x*L+w*z,r[7]=y*A+_*I+x*U+w*q,r[11]=y*R+_*D+x*B+w*V,r[15]=y*b+_*E+x*F+w*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+v*(+t*c*d-t*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+g*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-t*c*f+t*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=f*g*l-v*h*l+v*c*d-a*g*d-f*c*m+a*h*m,_=p*h*l-u*g*l-p*c*d+o*g*d+u*c*m-o*h*m,x=u*v*l-p*f*l+p*a*d-o*v*d-u*a*m+o*f*m,w=p*f*c-u*v*c-p*a*h+o*v*h+u*a*g-o*f*g,T=t*y+n*_+s*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=y*A,e[1]=(v*h*r-f*g*r-v*s*d+n*g*d+f*s*m-n*h*m)*A,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*m+n*c*m)*A,e[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*A,e[4]=_*A,e[5]=(u*g*r-p*h*r+p*s*d-t*g*d-u*s*m+t*h*m)*A,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*A,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(p*f*r-u*v*r-p*n*d+t*v*d+u*n*m-t*f*m)*A,e[10]=(o*v*r-p*a*r+p*n*l-t*v*l-o*n*m+t*a*m)*A,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(u*v*s-p*f*s+p*n*h-t*v*h-u*n*g+t*f*g)*A,e[14]=(p*a*s-o*v*s-p*n*c+t*v*c+o*n*g-t*a*g)*A,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*h+t*a*h)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,v=o*u,g=o*f,m=a*f,y=c*l,_=c*u,x=c*f,w=n.x,T=n.y,A=n.z;return s[0]=(1-(v+m))*w,s[1]=(d+x)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-x)*T,s[5]=(1-(h+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+_)*A,s[9]=(g-y)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,u=1/o,f=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Kn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Or)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===Kn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Or)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new j,Jn=new Ct,T0=new j(0,0,0),A0=new j(1,1,1),qi=new j,To=new j,Rn=new j,bu=new Ct,Mu=new jn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E0=0,Su=new j,Ks=new jn,Mi=new Ct,Ao=new j,Nr=new j,C0=new j,R0=new jn,wu=new j(1,0,0),Tu=new j(0,1,0),Au=new j(0,0,1),Eu={type:"added"},P0={type:"removed"},js={type:"childadded",child:null},Gc={type:"childremoved",child:null},Dn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Wn,n=new jn,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new lt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Nr,Ao,this.up):Mi.lookAt(Ao,Nr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new j(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new j,Si=new j,Wc=new j,wi=new j,Qs=new j,er=new j,Cu=new j,qc=new j,Xc=new j,Yc=new j,Zc=new mt,Jc=new mt,$c=new mt,Zi=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Si.subVectors(n,t),Wc.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Si),c=$n.dot(Wc),l=Si.dot(Si),u=Si.dot(Wc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),Jc.setScalar(0),$c.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Si.subVectors(e,t),$n.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),er.subVectors(r,n),qc.subVectors(e,n);let c=Qs.dot(qc),l=er.dot(qc);if(c<=0&&l<=0)return t.copy(n);Xc.subVectors(e,s);let u=Qs.dot(Xc),f=er.dot(Xc);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Qs,o);Yc.subVectors(e,r);let d=Qs.dot(Yc),p=er.dot(Yc);if(p>=0&&d<=p)return t.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(er,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Cu.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Cu,a);let m=1/(g+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=_0(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return St.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=In){St.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Eo);let n=Dc(Xi.h,Eo.h,t),s=Dc(Xi.s,Eo.s,t),r=Dc(Xi.l,Eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Tt;Tt.NAMES=Th;var I0=0,es=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=_s,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ji,this.blendDst=Qi,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ji&&(n.blendSrc=this.blendSrc),this.blendDst!==Qi&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vr=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=L0();function L0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function D0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function N0(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}var Hr=class{static toHalfFloat(e){return D0(e)}static fromHalfFloat(e){return N0(e)}},$t=new j,Co=new pt,U0=0,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}};var ws=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ts=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},F0=0,Gn=new Ct,jc=new Dn,tr=new j,Pn=new ri,Ur=new ri,rn=new j,jt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Al(e)?Ts:ws)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Pn.min,Ur.min),Pn.expandByPoint(rn),rn.addVectors(Pn.max,Ur.max),Pn.expandByPoint(rn)):(Pn.expandByPoint(Ur.min),Pn.expandByPoint(Ur.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),rn.add(tr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new j,c[R]=new j;let l=new j,u=new j,f=new j,h=new pt,d=new pt,p=new pt,v=new j,g=new j;function m(R,b,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),u.sub(l),f.sub(l),d.sub(h),p.sub(h);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(I),a[R].add(v),a[b].add(v),a[M].add(v),c[R].add(g),c[b].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],I=M.start,D=M.count;for(let E=I,L=I+D;E<L;E+=3)m(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new j,x=new j,w=new j,T=new j;function A(R){w.fromBufferAttribute(s,R),T.copy(w);let b=a[R];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(T,b);let I=x.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,b=y.length;R<b;++R){let M=y[R],I=M.start,D=M.count;for(let E=I,L=I+D;E<L;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,f=new j;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new en(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Ct,vs=new lr,Ro=new Ss,Pu=new j,Po=new j,Io=new j,Lo=new j,Qc=new j,Do=new j,Iu=new j,No=new j,qt=class extends Dn{constructor(e=new jt,t=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Qc.fromBufferAttribute(f,e),o?Do.addScaledVector(Qc,u):Do.addScaledVector(Qc.sub(t),u))}t.add(Do)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ro.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ro,Pu)===null||vs.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){let T=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);s=Uo(this,m,e,n,l,u,f,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Uo(this,o,e,n,l,u,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,w=_;x<w;x+=3){let T=x,A=x+1,R=x+2;s=Uo(this,m,e,n,l,u,f,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,_=g+1,x=g+2;s=Uo(this,o,e,n,l,u,f,y,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function z0(i,e,t,n,s,r,o,a){let c;if(e.side===_n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ei,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(No);return l<t.near||l>t.far?null:{distance:l,point:No.clone(),object:i}}function Uo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Io),i.getVertexPosition(l,Lo);let u=z0(i,e,t,n,Po,Io,Lo,Iu);if(u){let f=new j;Zi.getBarycoord(Iu,Po,Io,Lo,f),s&&(u.uv=Zi.getInterpolatedAttribute(s,a,c,l,f,new pt)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,a,c,l,f,new pt)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,c,l,f,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new j,materialIndex:0};Zi.getNormal(Po,Io,Lo,h.normal),u.face=h,u.barycoord=f}return u}var hr=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(f,2));function p(v,g,m,y,_,x,w,T,A,R,b){let M=x/A,I=w/R,D=x/2,E=w/2,L=T/2,U=A+1,B=R+1,F=0,z=0,q=new j;for(let V=0;V<B;V++){let G=V*I-E;for(let K=0;K<U;K++){let re=K*M-D;q[v]=re*y,q[g]=G*_,q[m]=L,l.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[m]=T>0?1:-1,u.push(q.x,q.y,q.z),f.push(K/A),f.push(1-V/R),F+=1}}for(let V=0;V<R;V++)for(let G=0;G<A;G++){let K=h+G+U*V,re=h+G+U*(V+1),Te=h+(G+1)+U*(V+1),Ie=h+(G+1)+U*V;c.push(K,re,Ie),c.push(re,Te,Ie),z+=6}a.addGroup(d,z,b),d+=z,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function O0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Ah={clone:Ds,merge:mn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new j,Lu=new pt,Du=new pt,dn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Jo=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new dn(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new dn(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new dn(nr,ir,e,t);a.layers=this.layers,this.add(a);let c=new dn(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new dn(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends pn{constructor(e=[],t=Is,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$o=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Li});r.uniforms.tEquirect.value=t;let o=new qt(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=Kt),new Jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},si=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ts=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new j,Xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ri=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Tn,u=Tn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var el=new j,H0=new j,G0=new lt,ni=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(H0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||G0.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Ss,W0=new pt(.5,.5),Fo=new j,Yr=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,m-p,w-y).normalize(),s[1].setComponents(l+o,d+u,m+p,w+y).normalize(),s[2].setComponents(l+a,d+f,m+v,w+_).normalize(),s[3].setComponents(l-a,d-f,m-v,w-_).normalize(),n)s[4].setComponents(c,h,g,x).normalize(),s[5].setComponents(l-c,d-h,m-g,w-x).normalize();else if(s[4].setComponents(l-c,d-h,m-g,w-x).normalize(),t===Kn)s[5].setComponents(l+c,d+h,m+g,w+x).normalize();else if(t===Or)s[5].setComponents(c,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=W0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new Ct,cl=new lr,zo=new Ss,Oo=new j,Pi=class extends Dn{constructor(e=new jt,t=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Nu.copy(s).invert(),cl.copy(e.ray).applyMatrix4(Nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,v=d;p<v;p++){let g=l.getX(p);Oo.fromBufferAttribute(f,g),Uu(Oo,g,c,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,v=d;p<v;p++)Oo.fromBufferAttribute(f,p),Uu(Oo,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uu(i,e,t,n,s,r,o){let a=cl.distanceSqToPoint(i);if(a<t){let c=new j;cl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var As=class extends pn{constructor(e,t,n=ci,s,r,o,a=Tn,c=Tn,l,u=or,f=1){if(u!==or&&u!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var jo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pt:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,s=[],r=[],o=[],a=new j,c=new Ct;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Cl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Bo=new j,tl=new Cl,nl=new Cl,il=new Cl,Es=class extends jo{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new j){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),tl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,v,g),nl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,v,g),il.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),nl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),il.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(tl.calc(c),nl.calc(c),il.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ii=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*h-o;for(let _=0;_<l;_++){let x=_*f-r;p.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,x=y+l*(m+1),w=y+1+l*(m+1),T=y+1+l*m;d.push(_,x,T),d.push(x,w,T)}this.setIndex(d),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rl:r=e,a=2*t-n;break;case ol:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:o=e,c=2*n-t;break;case ol:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+y*o[l+w]+_*o[c+w]+x*o[f+w];return r}},na=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},ia=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&q0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Go;var is=class extends Nn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Fr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="number";var oa=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jr=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Nn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Eh=new ca,la=class{constructor(e){this.manager=e!==void 0?e:Eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ps=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ua=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rl="\\[\\]\\.:\\/",X0=new RegExp("["+Rl+"]","g"),Pl="[^"+Rl+"]",Y0="[^"+Rl.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",Pl),J0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),j0=new RegExp("^"+Z0+J0+$0+K0+"$"),Q0=["material","materials","bones","map"],ll=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(e){let t=j0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=ll;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var Fu=new Ct,$r=class{constructor(e,t,n=0,s=1/0){this.ray=new lr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(e,t=!0,n=[]){return ul(e,this,n,t),n.sort(zu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ul(e[s],this,n,t);return n.sort(zu),n}};function zu(i,e){return i.distance-e.distance}function ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ul(r[o],e,t,!0)}}function Il(i,e,t,n){let s=ep(n);switch(t){case Ml:return i*e;case Qr:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Za:case Ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ep(i){switch(i){case bn:case xl:return{byteLength:1,components:1};case dr:case yl:case li:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case ci:case ba:case qn:return{byteLength:4,components:1};case _l:case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function np(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,S1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,R1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:cp,aomap_fragment:lp,aomap_pars_fragment:up,batching_pars_vertex:hp,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:bp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Tp,common:Ap,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Pp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Np,envmap_fragment:Up,envmap_common_pars_fragment:Fp,envmap_pars_fragment:zp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Jp,envmap_vertex:Bp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:qp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:$p,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:em,lights_physical_pars_fragment:tm,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:cm,map_fragment:lm,map_pars_fragment:um,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:vm,morphtarget_pars_vertex:xm,morphtarget_vertex:ym,normal_fragment_begin:_m,normal_fragment_maps:bm,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Im,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:km,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:qm,specularmap_fragment:Xm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:$m,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:s1,backgroundCube_frag:r1,cube_vert:o1,cube_frag:a1,depth_vert:c1,depth_frag:l1,distanceRGBA_vert:u1,distanceRGBA_frag:h1,equirect_vert:f1,equirect_frag:d1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:v1,meshlambert_vert:x1,meshlambert_frag:y1,meshmatcap_vert:_1,meshmatcap_frag:b1,meshnormal_vert:M1,meshnormal_frag:S1,meshphong_vert:w1,meshphong_frag:T1,meshphysical_vert:A1,meshphysical_frag:E1,meshtoon_vert:C1,meshtoon_frag:R1,points_vert:P1,points_frag:I1,shadow_vert:L1,shadow_frag:D1,sprite_vert:N1,sprite_frag:U1},Oe={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ui={basic:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:mn([Oe.points,Oe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:mn([Oe.common,Oe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:mn([Oe.sprite,Oe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:mn([Oe.lights,Oe.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ui.physical={uniforms:mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var tc={r:0,b:0,g:0},Ns=new Wn,F1=new Ct;function z1(i,e,t,n,s,r,o){let a=new Tt(0),c=r===!0?0:1,l,u,f=null,h=0,d=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,w=p(_);w===null?m(a,c):w&&w.isColor&&(m(w,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){let w=p(x);w&&(w.isCubeTexture||w.mapping===Kr)?(u===void 0&&(u=new qt(new hr(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ns.copy(x.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(Ns)),u.material.toneMapped=St.getTransfer(w.colorSpace)!==Pt,(f!==w||h!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new qt(new Ii(2,2),new vt({name:"BackgroundMaterial",uniforms:Ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=St.getTransfer(w.colorSpace)!==Pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||h!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,h=w.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,x){_.getRGB(tc,El(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:g,dispose:y}}function O1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(M,I,D,E,L){let U=!1,B=f(E,D,I);r!==B&&(r=B,l(r.object)),U=d(M,E,D,L),U&&p(M,E,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(M,I,D,E),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,I,D){let E=D.wireframe===!0,L=n[M.id];L===void 0&&(L={},n[M.id]=L);let U=L[I.id];U===void 0&&(U={},L[I.id]=U);let B=U[E];return B===void 0&&(B=h(c()),U[E]=B),B}function h(M){let I=[],D=[],E=[];for(let L=0;L<t;L++)I[L]=0,D[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:E,object:M,attributes:{},index:null}}function d(M,I,D,E){let L=r.attributes,U=I.attributes,B=0,F=D.getAttributes();for(let z in F)if(F[z].location>=0){let V=L[z],G=U[z];if(G===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),V===void 0||V.attribute!==G||G&&V.data!==G.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function p(M,I,D,E){let L={},U=I.attributes,B=0,F=D.getAttributes();for(let z in F)if(F[z].location>=0){let V=U[z];V===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let G={};G.attribute=V,V&&V.data&&(G.data=V.data),L[z]=G,B++}r.attributes=L,r.attributesNum=B,r.index=E}function v(){let M=r.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){let D=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;D[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),L[M]!==I&&(i.vertexAttribDivisor(M,I),L[M]=I)}function y(){let M=r.newAttributes,I=r.enabledAttributes;for(let D=0,E=I.length;D<E;D++)I[D]!==M[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function _(M,I,D,E,L,U,B){B===!0?i.vertexAttribIPointer(M,I,D,L,U):i.vertexAttribPointer(M,I,D,E,L,U)}function x(M,I,D,E){v();let L=E.attributes,U=D.getAttributes(),B=I.defaultAttributeValues;for(let F in U){let z=U[F];if(z.location>=0){let q=L[F];if(q===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let V=q.normalized,G=q.itemSize,K=e.get(q);if(K===void 0)continue;let re=K.buffer,Te=K.type,Ie=K.bytesPerElement,$=Te===i.INT||Te===i.UNSIGNED_INT||q.gpuType===ba;if(q.isInterleavedBufferAttribute){let ee=q.data,ae=ee.stride,xe=q.offset;if(ee.isInstancedInterleavedBuffer){for(let ge=0;ge<z.locationSize;ge++)m(z.location+ge,ee.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ge=0;ge<z.locationSize;ge++)g(z.location+ge);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ge=0;ge<z.locationSize;ge++)_(z.location+ge,G/z.locationSize,Te,V,ae*Ie,(xe+G/z.locationSize*ge)*Ie,$)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<z.locationSize;ee++)m(z.location+ee,q.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<z.locationSize;ee++)g(z.location+ee);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ee=0;ee<z.locationSize;ee++)_(z.location+ee,G/z.locationSize,Te,V,G*Ie,G/z.locationSize*ee*Ie,$)}}else if(B!==void 0){let V=B[F];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(z.location,V);break;case 3:i.vertexAttrib3fv(z.location,V);break;case 4:i.vertexAttrib4fv(z.location,V);break;default:i.vertexAttrib1fv(z.location,V)}}}}y()}function w(){R();for(let M in n){let I=n[M];for(let D in I){let E=I[D];for(let L in E)u(E[L].object),delete E[L];delete I[D]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let E=I[D];for(let L in E)u(E[L].object),delete E[L];delete I[D]}delete n[M.id]}function A(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let E=D[M.id];for(let L in E)u(E[L].object),delete E[L];delete D[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function B1(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v]*h[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function V1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,_=y*4,x=m.clippingState||null;c.value=x,x=u(p,h,_,d);for(let w=0;w!==_;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=d+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function H1(i){let e=new WeakMap;function t(o,a){return a===xa?o.mapping=Is:a===ya&&(o.mapping=Ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===ya)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $o(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vr=4,Ch=[.125,.215,.35,.446,.526,.582],zs=20,Ll=new Rs,Rh=new Tt,Dl=null,Nl=0,Ul=0,Fl=!1,Fs=(1+Math.sqrt(5))/2,gr=1/Fs,Ph=[new j(-Fs,gr,0),new j(Fs,gr,0),new j(-gr,0,Fs),new j(gr,0,Fs),new j(0,Fs,-gr),new j(0,Fs,gr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],G1=new j,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=G1}=r;Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ul),this._renderer.xr.enabled=Fl,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:li,format:on,colorSpace:Ms,depthBuffer:!1},s=Ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W1(r)),this._blurMaterial=q1(r,e,t)}return s}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,n,s,r){let c=new dn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Rh),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new Vr({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new qt(new hr,v),m=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,m=!0):(v.color.copy(Rh),m=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let w=this._cubeSize;nc(s,x*w,_>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Is||e.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;nc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(s-r-1)%Ph.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new qt(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):zs;g>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zs}`);let m=[],y=0;for(let A=0;A<zs;++A){let R=A/v,b=Math.exp(-R*R/2);m.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=p,h.mipInt.value=_-n;let x=this._sizeLods[s],w=3*x*(s>_-vr?s-_+vr:0),T=4*(this._cubeSize-x);nc(t,w,T,3*x,2*x),c.setRenderTarget(t),c.render(f,Ll)}};function W1(i){let e=[],t=[],n=[],s=i,r=i-vr+1+Ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-vr?c=Ch[o-i+vr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*d),_=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,R=T>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(b,v*p*T),_.set(h,g*p*T);let M=[T,T,T,T,T,T];x.set(M,m*p*T)}let w=new jt;w.setAttribute("position",new en(y,v)),w.setAttribute("uv",new en(_,g)),w.setAttribute("faceIndex",new en(x,m)),e.push(w),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ih(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function q1(i,e,t){let n=new Float32Array(zs),s=new j(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Lh(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Dh(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function X1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===xa||c===ya,u=c===Is||c===Ls;if(l||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new sc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new sc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Y1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Z1(i,e,t,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,p=f.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){let w=y[_+0],T=y[_+1],A=y[_+2];h.push(w,T,T,A,A,w)}}else if(p!==void 0){let y=p.array;v=p.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let w=_+0,T=_+1,A=_+2;h.push(w,T,T,A,A,w)}}else return;let g=new(Al(h)?Ts:ws)(h,1);g.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function J1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(h,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*v[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function $1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*f),A=new kr(T,x,w,f);A.type=qn,A.needsUpdate=!0;let R=_*4;for(let M=0;M<f;M++){let I=g[M],D=m[M],E=y[M],L=x*w*4*M;for(let U=0;U<I.count;U++){let B=U*R;d===!0&&(s.fromBufferAttribute(I,U),T[L+B+0]=s.x,T[L+B+1]=s.y,T[L+B+2]=s.z,T[L+B+3]=0),p===!0&&(s.fromBufferAttribute(D,U),T[L+B+4]=s.x,T[L+B+5]=s.y,T[L+B+6]=s.z,T[L+B+7]=0),v===!0&&(s.fromBufferAttribute(E,U),T[L+B+8]=s.x,T[L+B+9]=s.y,T[L+B+10]=s.z,T[L+B+11]=E.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new pt(x,w)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function j1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var jh=new pn,Nh=new As(1,1),Qh=new kr,ef=new Zo,tf=new Wr,Uh=[],Fh=[],zh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),sn(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),sn(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),sn(t,n)}}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=so,r=Nh):r=jh,t.setTexture2D(e||r,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ef,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||tf,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qh,s)}function xg(i){switch(i){case 5126:return Q1;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}function yg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function bg(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mg(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Sg(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wg(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tg(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Cg(i,e){i.uniform3iv(this.addr,e)}function Rg(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Ig(i,e){i.uniform2uiv(this.addr,e)}function Lg(i,e){i.uniform3uiv(this.addr,e)}function Dg(i,e){i.uniform4uiv(this.addr,e)}function Ng(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jh,r[o])}function Ug(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ef,r[o])}function Fg(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||tf,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qh,r[o])}function Og(i){switch(i){case 5126:return yg;case 35664:return _g;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return zg}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function kh(i,e){i.seq.push(e),i.map[e.id]=e}function Bg(i,e,t){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),o=zl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kh(t,l===void 0?new Ol(a,i,e):new Bl(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new kl(a),kh(t,f)),t=f}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Bg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kg=37297,Vg=0;function Hg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hh=new lt;function Gg(i){St._getMatrix(Hh,St.workingColorSpace,i);let e=`mat3( ${Hh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(e),a)}else return r}function Wg(i,e){let t=Gg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qg(i,e){let t;switch(e){case sh:t="Linear";break;case rh:t="Reinhard";break;case oh:t="Cineon";break;case ah:t="ACESFilmic";break;case lh:t="AgX";break;case uh:t="Neutral";break;case ch:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new j;function Xg(){St.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Zg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function Wh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace($g,jg)}var Kg=new Map;function jg(i,e){let t=ft[e];if(t===void 0){let n=Kg.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Qg,ev)}function ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function nv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function sv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gl:e="ENVMAP_BLENDING_MULTIPLY";break;case nh:e="ENVMAP_BLENDING_MIX";break;case ih:e="ENVMAP_BLENDING_ADD";break}return e}function rv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ov(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=tv(t),l=nv(t),u=iv(t),f=sv(t),h=rv(t),d=Yg(t),p=Zg(r),v=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ft.tonemapping_pars_fragment:"",t.toneMapping!==Di?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Vl(o),o=Wh(o,t),o=qh(o,t),a=Vl(a),a=Wh(a,t),a=qh(a,t),o=Xh(o),a=Xh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,x=y+m+a,w=Vh(s,s.VERTEX_SHADER,_),T=Vh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",E=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(T)||"",U=D.trim(),B=E.trim(),F=L.trim(),z=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,T);else{let V=Gh(s,w,"vertex"),G=Gh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+V+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||F==="")&&(q=!1);q&&(I.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:g},fragmentShader:{log:F,prefix:m}})}s.deleteShader(w),s.deleteShader(T),R=new xr(s,v),b=Jg(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,kg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=T,this}var av=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gl(e),t.set(e,n)),n}},Gl=class{constructor(e){this.id=av++,this.code=e,this.usedTimes=0}};function cv(i,e,t,n,s,r,o){let a=new ur,c=new Hl,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,D,E){let L=D.fog,U=E.geometry,B=b.isMeshStandardMaterial?D.environment:null,F=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),z=F&&F.mapping===Kr?F.image.height:null,q=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=V!==void 0?V.length:0,K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let re,Te,Ie,$;if(q){let Et=ui[q];re=Et.vertexShader,Te=Et.fragmentShader}else re=b.vertexShader,Te=b.fragmentShader,c.update(b),Ie=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let ee=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),xe=E.isInstancedMesh===!0,ge=E.isBatchedMesh===!0,ze=!!b.map,je=!!b.matcap,O=!!F,Qe=!!b.aoMap,De=!!b.lightMap,Ne=!!b.bumpMap,ye=!!b.normalMap,ke=!!b.displacementMap,_e=!!b.emissiveMap,Le=!!b.metalnessMap,Xe=!!b.roughnessMap,nt=b.anisotropy>0,N=b.clearcoat>0,S=b.dispersion>0,k=b.iridescence>0,X=b.sheen>0,ne=b.transmission>0,Z=nt&&!!b.anisotropyMap,Ce=N&&!!b.clearcoatMap,ue=N&&!!b.clearcoatNormalMap,W=N&&!!b.clearcoatRoughnessMap,oe=k&&!!b.iridescenceMap,ce=k&&!!b.iridescenceThicknessMap,be=X&&!!b.sheenColorMap,We=X&&!!b.sheenRoughnessMap,Me=!!b.specularMap,pe=!!b.specularColorMap,Fe=!!b.specularIntensityMap,H=ne&&!!b.transmissionMap,me=ne&&!!b.thicknessMap,we=!!b.gradientMap,Re=!!b.alphaMap,ve=b.alphaTest>0,he=!!b.alphaHash,Ge=!!b.extensions,ht=Di;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ut={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:Te,defines:b.defines,customVertexShaderID:Ie,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ge,batchingColor:ge&&E._colorsTexture!==null,instancing:xe,instancingColor:xe&&E.instanceColor!==null,instancingMorph:xe&&E.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ms,alphaToCoverage:!!b.alphaToCoverage,map:ze,matcap:je,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:z,aoMap:Qe,lightMap:De,bumpMap:Ne,normalMap:ye,displacementMap:h&&ke,emissiveMap:_e,normalMapObjectSpace:ye&&b.normalMapType===mh,normalMapTangentSpace:ye&&b.normalMapType===ph,metalnessMap:Le,roughnessMap:Xe,anisotropy:nt,anisotropyMap:Z,clearcoat:N,clearcoatMap:Ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:W,dispersion:S,iridescence:k,iridescenceMap:oe,iridescenceThicknessMap:ce,sheen:X,sheenColorMap:be,sheenRoughnessMap:We,specularMap:Me,specularColorMap:pe,specularIntensityMap:Fe,transmission:ne,transmissionMap:H,thicknessMap:me,gradientMap:we,opaque:b.transparent===!1&&b.blending===_s&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:ve,alphaHash:he,combine:b.combine,mapUv:ze&&v(b.map.channel),aoMapUv:Qe&&v(b.aoMap.channel),lightMapUv:De&&v(b.lightMap.channel),bumpMapUv:Ne&&v(b.bumpMap.channel),normalMapUv:ye&&v(b.normalMap.channel),displacementMapUv:ke&&v(b.displacementMap.channel),emissiveMapUv:_e&&v(b.emissiveMap.channel),metalnessMapUv:Le&&v(b.metalnessMap.channel),roughnessMapUv:Xe&&v(b.roughnessMap.channel),anisotropyMapUv:Z&&v(b.anisotropyMap.channel),clearcoatMapUv:Ce&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(b.sheenRoughnessMap.channel),specularMapUv:Me&&v(b.specularMap.channel),specularColorMapUv:pe&&v(b.specularColorMap.channel),specularIntensityMapUv:Fe&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:me&&v(b.thicknessMap.channel),alphaMapUv:Re&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ye||nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(ze||Re),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:E.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&St.getTransfer(b.map.colorSpace)===Pt,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&St.getTransfer(b.emissiveMap.colorSpace)===Pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=p[b.type],I;if(M){let D=ui[M];I=Ah.clone(D.uniforms)}else I=b.uniforms;return I}function w(b,M){let I;for(let D=0,E=u.length;D<E;D++){let L=u[D];if(L.cacheKey===M){I=L,++I.usedTimes;break}}return I===void 0&&(I=new ov(i,M,b,r),u.push(I)),I}function T(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function lv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,h,d,p,v,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),e++,m}function a(f,h,d,p,v,g){let m=o(f,h,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(f,h,d,p,v,g){let m=o(f,h,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,h){t.length>1&&t.sort(f||uv),n.length>1&&n.sort(h||Zh),s.length>1&&s.sort(h||Zh)}function u(){for(let f=e,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Tt};break;case"SpotLight":t={position:new j,direction:new j,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pv=0;function mv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gv(i){let e=new fv,t=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new Ct,o=new Ct;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,_=0,x=0,w=0,T=0,A=0;l.sort(mv);for(let b=0,M=l.length;b<M;b++){let I=l[b],D=I.color,E=I.intensity,L=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*E,f+=D.g*E,h+=D.b*E;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],E);A++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,z=t.get(I);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=B,d++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(D).multiplyScalar(E),B.distance=L,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[v]=B;let F=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,F.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=F.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=U,x++}v++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(D).multiplyScalar(E),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=B,g++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let F=I.shadow,z=t.get(I);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=B,p++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(E),B.groundColor.copy(I.groundColor).multiplyScalar(E),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=d,R.pointLength=p,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=A,n.version=pv++)}function c(l,u){let f=0,h=0,d=0,p=0,v=0,g=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function $h(i){let e=new gv(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $h(i),e.set(s,[a])):r>=o.length?(a=new $h(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`;function _v(i,e,t){let n=new Yr,s=new pt,r=new pt,o=new mt,a=new Qo({depthPacking:dh}),c=new ea,l={},u=t.maxTextureSize,f={[Ei]:_n,[_n]:Ei,[Rt]:Rt},h=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:xv,fragmentShader:yv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let m=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Li),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let E=m!==oi&&this.type===oi,L=m===oi&&this.type!==oi;for(let U=0,B=T.length;U<B;U++){let F=T[U],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();if(s.multiply(q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,z.mapSize.y=r.y)),z.map===null||E===!0||L===!0){let G=this.type!==oi?{minFilter:Tn,magFilter:Tn}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,G),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let V=z.getViewportCount();for(let G=0;G<V;G++){let K=z.getViewport(G);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(o),z.updateMatrices(F,G),n=z.getFrustum(),x(A,R,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===oi&&y(z,R),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,I)};function y(T,A){let R=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,d,v,null)}function _(T,A,R,b){let M=null,I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,E=A.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let U=L[E];U===void 0&&(U=M.clone(),L[E]=U,A.addEventListener("dispose",w)),M=U}if(M.visible=A.visible,M.wireframe=A.wireframe,b===oi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=R}return M}function x(T,A,R,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let E=e.update(T),L=T.material;if(Array.isArray(L)){let U=E.groups;for(let B=0,F=U.length;B<F;B++){let z=U[B],q=L[z.materialIndex];if(q&&q.visible){let V=_(T,q,b,M);T.onBeforeShadow(i,T,A,R,E,V,z),i.renderBufferDirect(R,null,E,V,T,z),T.onAfterShadow(i,T,A,R,E,V,z)}}}else if(L.visible){let U=_(T,L,b,M);T.onBeforeShadow(i,T,A,R,E,U,null),i.renderBufferDirect(R,null,E,U,T,null),T.onAfterShadow(i,T,A,R,E,U,null)}}let D=T.children;for(let E=0,L=D.length;E<L;E++)x(D[E],A,R,b,M)}function w(T){T.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var bv={[ha]:fa,[da]:ga,[pa]:va,[bs]:ma,[fa]:ha,[ga]:da,[va]:pa,[ma]:bs};function Mv(i,e){function t(){let H=!1,me=new mt,we=null,Re=new mt(0,0,0,0);return{setMask:function(ve){we!==ve&&!H&&(i.colorMask(ve,ve,ve,ve),we=ve)},setLocked:function(ve){H=ve},setClear:function(ve,he,Ge,ht,Ut){Ut===!0&&(ve*=ht,he*=ht,Ge*=ht),me.set(ve,he,Ge,ht),Re.equals(me)===!1&&(i.clearColor(ve,he,Ge,ht),Re.copy(me))},reset:function(){H=!1,we=null,Re.set(-1,0,0,0)}}}function n(){let H=!1,me=!1,we=null,Re=null,ve=null;return{setReversed:function(he){if(me!==he){let Ge=e.get("EXT_clip_control");he?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),me=he;let ht=ve;ve=null,this.setClear(ht)}},getReversed:function(){return me},setTest:function(he){he?ee(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(he){we!==he&&!H&&(i.depthMask(he),we=he)},setFunc:function(he){if(me&&(he=bv[he]),Re!==he){switch(he){case ha:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=he}},setLocked:function(he){H=he},setClear:function(he){ve!==he&&(me&&(he=1-he),i.clearDepth(he),ve=he)},reset:function(){H=!1,we=null,Re=null,ve=null,me=!1}}}function s(){let H=!1,me=null,we=null,Re=null,ve=null,he=null,Ge=null,ht=null,Ut=null;return{setTest:function(Et){H||(Et?ee(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Et){me!==Et&&!H&&(i.stencilMask(Et),me=Et)},setFunc:function(Et,yi,ti){(we!==Et||Re!==yi||ve!==ti)&&(i.stencilFunc(Et,yi,ti),we=Et,Re=yi,ve=ti)},setOp:function(Et,yi,ti){(he!==Et||Ge!==yi||ht!==ti)&&(i.stencilOp(Et,yi,ti),he=Et,Ge=yi,ht=ti)},setLocked:function(Et){H=Et},setClear:function(Et){Ut!==Et&&(i.clearStencil(Et),Ut=Et)},reset:function(){H=!1,me=null,we=null,Re=null,ve=null,he=null,Ge=null,ht=null,Ut=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,w=null,T=null,A=new Tt(0,0,0),R=0,b=!1,M=null,I=null,D=null,E=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=F>=2);let q=null,V={},G=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),re=new mt().fromArray(G),Te=new mt().fromArray(K);function Ie(H,me,we,Re){let ve=new Uint8Array(4),he=i.createTexture();i.bindTexture(H,he),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<we;Ge++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(me+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return he}let $={};$[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(bs),Ne(!1),ye(hl),ee(i.CULL_FACE),Qe(Li);function ee(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function ae(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function xe(H,me){return f[H]!==me?(i.bindFramebuffer(H,me),f[H]=me,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=me),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ge(H,me){let we=d,Re=!1;if(H){we=h.get(me),we===void 0&&(we=[],h.set(me,we));let ve=H.textures;if(we.length!==ve.length||we[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ge=ve.length;he<Ge;he++)we[he]=i.COLOR_ATTACHMENT0+he;we.length=ve.length,Re=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Re=!0);Re&&i.drawBuffers(we)}function ze(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let je={[Ki]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};je[Gu]=i.MIN,je[Wu]=i.MAX;let O={[os]:i.ZERO,[Un]:i.ONE,[qu]:i.SRC_COLOR,[ji]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Qi]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(H,me,we,Re,ve,he,Ge,ht,Ut,Et){if(H===Li){v===!0&&(ae(i.BLEND),v=!1);return}if(v===!1&&(ee(i.BLEND),v=!0),H!==rs){if(H!==g||Et!==b){if((m!==Ki||x!==Ki)&&(i.blendEquation(i.FUNC_ADD),m=Ki,x=Ki),Et)switch(H){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,w=null,T=null,A.set(0,0,0),R=0,g=H,b=Et}return}ve=ve||me,he=he||we,Ge=Ge||Re,(me!==m||ve!==x)&&(i.blendEquationSeparate(je[me],je[ve]),m=me,x=ve),(we!==y||Re!==_||he!==w||Ge!==T)&&(i.blendFuncSeparate(O[we],O[Re],O[he],O[Ge]),y=we,_=Re,w=he,T=Ge),(ht.equals(A)===!1||Ut!==R)&&(i.blendColor(ht.r,ht.g,ht.b,Ut),A.copy(ht),R=Ut),g=H,b=!1}function De(H,me){H.side===Rt?ae(i.CULL_FACE):ee(i.CULL_FACE);let we=H.side===_n;me&&(we=!we),Ne(we),H.blending===_s&&H.transparent===!1?Qe(Li):Qe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Re=H.stencilWrite;a.setTest(Re),Re&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),_e(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function ye(H){H!==Ou?(ee(i.CULL_FACE),H!==I&&(H===hl?i.cullFace(i.BACK):H===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),I=H}function ke(H){H!==D&&(B&&i.lineWidth(H),D=H)}function _e(H,me,we){H?(ee(i.POLYGON_OFFSET_FILL),(E!==me||L!==we)&&(i.polygonOffset(me,we),E=me,L=we)):ae(i.POLYGON_OFFSET_FILL)}function Le(H){H?ee(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Xe(H){H===void 0&&(H=i.TEXTURE0+U-1),q!==H&&(i.activeTexture(H),q=H)}function nt(H,me,we){we===void 0&&(q===null?we=i.TEXTURE0+U-1:we=q);let Re=V[we];Re===void 0&&(Re={type:void 0,texture:void 0},V[we]=Re),(Re.type!==H||Re.texture!==me)&&(q!==we&&(i.activeTexture(we),q=we),i.bindTexture(H,me||$[H]),Re.type=H,Re.texture=me)}function N(){let H=V[q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(H){re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function We(H){Te.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Te.copy(H))}function Me(H,me){let we=l.get(me);we===void 0&&(we=new WeakMap,l.set(me,we));let Re=we.get(H);Re===void 0&&(Re=i.getUniformBlockIndex(me,H.name),we.set(H,Re))}function pe(H,me){let Re=l.get(me).get(H);c.get(me)!==Re&&(i.uniformBlockBinding(me,Re,H.__bindingPointIndex),c.set(me,Re))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,V={},f={},h=new WeakMap,d=[],p=null,v=!1,g=null,m=null,y=null,_=null,x=null,w=null,T=null,A=new Tt(0,0,0),R=0,b=!1,M=null,I=null,D=null,E=null,L=null,re.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ae,bindFramebuffer:xe,drawBuffers:ge,useProgram:ze,setBlending:Qe,setMaterial:De,setFlipSided:Ne,setCullFace:ye,setLineWidth:ke,setPolygonOffset:_e,setScissorTest:Le,activeTexture:Xe,bindTexture:nt,unbindTexture:N,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:oe,texImage3D:ce,updateUBOMapping:Me,uniformBlockBinding:pe,texStorage2D:ue,texStorage3D:W,texSubImage2D:X,texSubImage3D:ne,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:be,viewport:We,reset:Fe}}function Sv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,S){return d?new OffscreenCanvas(N,S):Br("canvas")}function v(N,S,k){let X=1,ne=nt(N);if((ne.width>k||ne.height>k)&&(X=k/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Z=Math.floor(X*ne.width),Ce=Math.floor(X*ne.height);f===void 0&&(f=p(Z,Ce));let ue=S?p(Z,Ce):f;return ue.width=Z,ue.height=Ce,ue.getContext("2d").drawImage(N,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Ce+")."),ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,S,k,X,ne=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Z=S;if(S===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),S===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let Ce=ne?zr:St.getTransfer(X);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=Ce===Pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(N,S){let k;return N?S===null||S===ci||S===pr?k=i.DEPTH24_STENCIL8:S===qn?k=i.DEPTH32F_STENCIL8:S===dr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ci||S===pr?k=i.DEPTH_COMPONENT24:S===qn?k=i.DEPTH_COMPONENT32F:S===dr&&(k=i.DEPTH_COMPONENT16),k}function w(N,S){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?S.mipmaps.length:1}function T(N){let S=N.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&u.delete(S)}function A(N){let S=N.target;S.removeEventListener("dispose",A),M(S)}function R(N){let S=n.get(N);if(S.__webglInit===void 0)return;let k=N.source,X=h.get(k);if(X){let ne=X[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(N),Object.keys(X).length===0&&h.delete(k)}n.remove(N)}function b(N){let S=n.get(N);i.deleteTexture(S.__webglTexture);let k=N.source,X=h.get(k);delete X[S.__cacheKey],o.memory.textures--}function M(N){let S=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let ne=0;ne<S.__webglFramebuffer[X].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[X][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=N.textures;for(let X=0,ne=k.length;X<ne;X++){let Z=n.get(k[X]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[X])}n.remove(N)}let I=0;function D(){I=0}function E(){let N=I;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),I+=1,N}function L(N){let S=[];return S.push(N.wrapS),S.push(N.wrapT),S.push(N.wrapR||0),S.push(N.magFilter),S.push(N.minFilter),S.push(N.anisotropy),S.push(N.internalFormat),S.push(N.format),S.push(N.type),S.push(N.generateMipmaps),S.push(N.premultiplyAlpha),S.push(N.flipY),S.push(N.unpackAlignment),S.push(N.colorSpace),S.join()}function U(N,S){let k=n.get(N);if(N.isVideoTexture&&Le(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&k.__version!==N.version){let X=N.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,N,S);return}}else N.isExternalTexture&&(k.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function B(N,S){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){$(k,N,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function F(N,S){let k=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){$(k,N,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function z(N,S){let k=n.get(N);if(N.version>0&&k.__version!==N.version){ee(k,N,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let q={[rr]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},V={[Tn]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},G={[gh]:i.NEVER,[Mh]:i.ALWAYS,[vh]:i.LESS,[so]:i.LEQUAL,[xh]:i.EQUAL,[bh]:i.GEQUAL,[yh]:i.GREATER,[_h]:i.NOTEQUAL};function K(N,S){if(S.type===qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kt||S.magFilter===_a||S.magFilter===jr||S.magFilter===ai||S.minFilter===Kt||S.minFilter===_a||S.minFilter===jr||S.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,q[S.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,q[S.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,q[S.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,V[S.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,V[S.minFilter]),S.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,G[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tn||S.minFilter!==jr&&S.minFilter!==ai||S.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(N,S){let k=!1;N.__webglInit===void 0&&(N.__webglInit=!0,S.addEventListener("dispose",T));let X=S.source,ne=h.get(X);ne===void 0&&(ne={},h.set(X,ne));let Z=L(S);if(Z!==N.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[Z].usedTimes++;let Ce=ne[N.__cacheKey];Ce!==void 0&&(ne[N.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(S)),N.__cacheKey=Z,N.__webglTexture=ne[Z].texture}return k}function Te(N,S,k){return Math.floor(Math.floor(N/k)/S)}function Ie(N,S,k,X){let Z=N.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,X,S.data);else{Z.sort((ce,be)=>ce.start-be.start);let Ce=0;for(let ce=1;ce<Z.length;ce++){let be=Z[Ce],We=Z[ce],Me=be.start+be.count,pe=Te(We.start,S.width,4),Fe=Te(be.start,S.width,4);We.start<=Me+1&&pe===Fe&&Te(We.start+We.count-1,S.width,4)===pe?be.count=Math.max(be.count,We.start+We.count-be.start):(++Ce,Z[Ce]=We)}Z.length=Ce+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),W=i.getParameter(i.UNPACK_SKIP_PIXELS),oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ce=0,be=Z.length;ce<be;ce++){let We=Z[ce],Me=Math.floor(We.start/4),pe=Math.ceil(We.count/4),Fe=Me%S.width,H=Math.floor(Me/S.width),me=pe,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,Fe,H,me,we,k,X,S.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,W),i.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function $(N,S,k){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);let ne=re(N,S),Z=S.source;t.bindTexture(X,N.__webglTexture,i.TEXTURE0+k);let Ce=n.get(Z);if(Z.version!==Ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ue=St.getPrimaries(St.workingColorSpace),W=S.colorSpace===Ni?null:St.getPrimaries(S.colorSpace),oe=S.colorSpace===Ni||ue===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ce=v(S.image,!1,s.maxTextureSize);ce=Xe(S,ce);let be=r.convert(S.format,S.colorSpace),We=r.convert(S.type),Me=_(S.internalFormat,be,We,S.colorSpace,S.isVideoTexture);K(X,S);let pe,Fe=S.mipmaps,H=S.isVideoTexture!==!0,me=Ce.__version===void 0||ne===!0,we=Z.dataReady,Re=w(S,ce);if(S.isDepthTexture)Me=x(S.format===mr,S.type),me&&(H?t.texStorage2D(i.TEXTURE_2D,1,Me,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Me,ce.width,ce.height,0,be,We,null));else if(S.isDataTexture)if(Fe.length>0){H&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Me,Fe[0].width,Fe[0].height);for(let ve=0,he=Fe.length;ve<he;ve++)pe=Fe[ve],H?we&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,pe.width,pe.height,be,We,pe.data):t.texImage2D(i.TEXTURE_2D,ve,Me,pe.width,pe.height,0,be,We,pe.data);S.generateMipmaps=!1}else H?(me&&t.texStorage2D(i.TEXTURE_2D,Re,Me,ce.width,ce.height),we&&Ie(S,ce,be,We)):t.texImage2D(i.TEXTURE_2D,0,Me,ce.width,ce.height,0,be,We,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Me,Fe[0].width,Fe[0].height,ce.depth);for(let ve=0,he=Fe.length;ve<he;ve++)if(pe=Fe[ve],S.format!==on)if(be!==null)if(H){if(we)if(S.layerUpdates.size>0){let Ge=Il(pe.width,pe.height,S.format,S.type);for(let ht of S.layerUpdates){let Ut=pe.data.subarray(ht*Ge/pe.data.BYTES_PER_ELEMENT,(ht+1)*Ge/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,ht,pe.width,pe.height,1,be,Ut)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,pe.width,pe.height,ce.depth,be,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,Me,pe.width,pe.height,ce.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,pe.width,pe.height,ce.depth,be,We,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,Me,pe.width,pe.height,ce.depth,0,be,We,pe.data)}else{H&&me&&t.texStorage2D(i.TEXTURE_2D,Re,Me,Fe[0].width,Fe[0].height);for(let ve=0,he=Fe.length;ve<he;ve++)pe=Fe[ve],S.format!==on?be!==null?H?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,pe.width,pe.height,be,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,Me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?we&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,pe.width,pe.height,be,We,pe.data):t.texImage2D(i.TEXTURE_2D,ve,Me,pe.width,pe.height,0,be,We,pe.data)}else if(S.isDataArrayTexture)if(H){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Me,ce.width,ce.height,ce.depth),we)if(S.layerUpdates.size>0){let ve=Il(ce.width,ce.height,S.format,S.type);for(let he of S.layerUpdates){let Ge=ce.data.subarray(he*ve/ce.data.BYTES_PER_ELEMENT,(he+1)*ve/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ce.width,ce.height,1,be,We,Ge)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,We,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ce.width,ce.height,ce.depth,0,be,We,ce.data);else if(S.isData3DTexture)H?(me&&t.texStorage3D(i.TEXTURE_3D,Re,Me,ce.width,ce.height,ce.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,We,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ce.width,ce.height,ce.depth,0,be,We,ce.data);else if(S.isFramebufferTexture){if(me)if(H)t.texStorage2D(i.TEXTURE_2D,Re,Me,ce.width,ce.height);else{let ve=ce.width,he=ce.height;for(let Ge=0;Ge<Re;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,Me,ve,he,0,be,We,null),ve>>=1,he>>=1}}else if(Fe.length>0){if(H&&me){let ve=nt(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Re,Me,ve.width,ve.height)}for(let ve=0,he=Fe.length;ve<he;ve++)pe=Fe[ve],H?we&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,be,We,pe):t.texImage2D(i.TEXTURE_2D,ve,Me,be,We,pe);S.generateMipmaps=!1}else if(H){if(me){let ve=nt(ce);t.texStorage2D(i.TEXTURE_2D,Re,Me,ve.width,ve.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,We,ce)}else t.texImage2D(i.TEXTURE_2D,0,Me,be,We,ce);g(S)&&m(X),Ce.__version=Z.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function ee(N,S,k){if(S.image.length!==6)return;let X=re(N,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+k);let Z=n.get(ne);if(ne.version!==Z.__version||X===!0){t.activeTexture(i.TEXTURE0+k);let Ce=St.getPrimaries(St.workingColorSpace),ue=S.colorSpace===Ni?null:St.getPrimaries(S.colorSpace),W=S.colorSpace===Ni||Ce===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let oe=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,be=[];for(let he=0;he<6;he++)!oe&&!ce?be[he]=v(S.image[he],!0,s.maxCubemapSize):be[he]=ce?S.image[he].image:S.image[he],be[he]=Xe(S,be[he]);let We=be[0],Me=r.convert(S.format,S.colorSpace),pe=r.convert(S.type),Fe=_(S.internalFormat,Me,pe,S.colorSpace),H=S.isVideoTexture!==!0,me=Z.__version===void 0||X===!0,we=ne.dataReady,Re=w(S,We);K(i.TEXTURE_CUBE_MAP,S);let ve;if(oe){H&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Fe,We.width,We.height);for(let he=0;he<6;he++){ve=be[he].mipmaps;for(let Ge=0;Ge<ve.length;Ge++){let ht=ve[Ge];S.format!==on?Me!==null?H?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,ht.width,ht.height,Me,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,Fe,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,ht.width,ht.height,Me,pe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,Fe,ht.width,ht.height,0,Me,pe,ht.data)}}}else{if(ve=S.mipmaps,H&&me){ve.length>0&&Re++;let he=nt(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Fe,he.width,he.height)}for(let he=0;he<6;he++)if(ce){H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,be[he].width,be[he].height,Me,pe,be[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Fe,be[he].width,be[he].height,0,Me,pe,be[he].data);for(let Ge=0;Ge<ve.length;Ge++){let Ut=ve[Ge].image[he].image;H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,Ut.width,Ut.height,Me,pe,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,Fe,Ut.width,Ut.height,0,Me,pe,Ut.data)}}else{H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Me,pe,be[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Fe,Me,pe,be[he]);for(let Ge=0;Ge<ve.length;Ge++){let ht=ve[Ge];H?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,Me,pe,ht.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,Fe,Me,pe,ht.image[he])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),Z.__version=ne.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function ae(N,S,k,X,ne,Z){let Ce=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),W=_(k.internalFormat,Ce,ue,k.colorSpace),oe=n.get(S),ce=n.get(k);if(ce.__renderTarget=S,!oe.__hasExternalTextures){let be=Math.max(1,S.width>>Z),We=Math.max(1,S.height>>Z);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,W,be,We,S.depth,0,Ce,ue,null):t.texImage2D(ne,Z,W,be,We,0,Ce,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ne,ce.__webglTexture,0,ke(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ne,ce.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(N,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,N),S.depthBuffer){let X=S.depthTexture,ne=X&&X.isDepthTexture?X.type:null,Z=x(S.stencilBuffer,ne),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=ke(S);_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,Z,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,N)}else{let X=S.textures;for(let ne=0;ne<X.length;ne++){let Z=X[ne],Ce=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),W=_(Z.internalFormat,Ce,ue,Z.colorSpace),oe=ke(S);k&&_e(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,W,S.width,S.height):_e(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,W,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,W,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(N,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let ne=X.__webglTexture,Z=ke(S);if(S.depthTexture.format===or)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===mr)_e(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ze(N){let S=n.get(N),k=N.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==N.depthTexture){let X=N.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=X}if(N.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let X=N.texture.mipmaps;X&&X.length>0?ge(S.__webglFramebuffer[0],N):ge(S.__webglFramebuffer,N)}else if(k){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),xe(S.__webglDepthbuffer[X],N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Z)}}else{let X=N.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),xe(S.__webglDepthbuffer,N,!1);else{let ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(N,S,k){let X=n.get(N);S!==void 0&&ae(X.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ze(N)}function O(N){let S=N.texture,k=n.get(N),X=n.get(S);N.addEventListener("dispose",A);let ne=N.textures,Z=N.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let W=0;W<S.mipmaps.length;W++)k.__webglFramebuffer[ue][W]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ue=0,W=ne.length;ue<W;ue++){let oe=n.get(ne[ue]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let W=ne[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let oe=r.convert(W.format,W.colorSpace),ce=r.convert(W.type),be=_(W.internalFormat,oe,ce,W.colorSpace,N.isXRRenderTarget===!0),We=ke(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,be,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(k.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),K(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)ae(k.__webglFramebuffer[ue][W],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,W);else ae(k.__webglFramebuffer[ue],N,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ue=0,W=ne.length;ue<W;ue++){let oe=ne[ue],ce=n.get(oe),be=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(be=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),K(be,oe),ae(k.__webglFramebuffer,N,oe,i.COLOR_ATTACHMENT0+ue,be,0),g(oe)&&m(be)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),K(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)ae(k.__webglFramebuffer[W],N,S,i.COLOR_ATTACHMENT0,ue,W);else ae(k.__webglFramebuffer,N,S,i.COLOR_ATTACHMENT0,ue,0);g(S)&&m(ue),t.unbindTexture()}N.depthBuffer&&ze(N)}function Qe(N){let S=N.textures;for(let k=0,X=S.length;k<X;k++){let ne=S[k];if(g(ne)){let Z=y(N),Ce=n.get(ne).__webglTexture;t.bindTexture(Z,Ce),m(Z),t.unbindTexture()}}}let De=[],Ne=[];function ye(N){if(N.samples>0){if(_e(N)===!1){let S=N.textures,k=N.width,X=N.height,ne=i.COLOR_BUFFER_BIT,Z=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(N),ue=S.length>1;if(ue)for(let oe=0;oe<S.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let W=N.texture.mipmaps;W&&W.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let oe=0;oe<S.length;oe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[oe]);let ce=n.get(S[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,ne,i.NEAREST),c===!0&&(De.length=0,Ne.length=0,De.push(i.COLOR_ATTACHMENT0+oe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(De.push(Z),Ne.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let oe=0;oe<S.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[oe]);let ce=n.get(S[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let S=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ke(N){return Math.min(s.maxSamples,N.samples)}function _e(N){let S=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(N){let S=o.render.frame;u.get(N)!==S&&(u.set(N,S),N.update())}function Xe(N,S){let k=N.colorSpace,X=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||k!==Ms&&k!==Ni&&(St.getTransfer(k)===Pt?(X!==on||ne!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=z,this.rebindTextures=je,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=_e}function wv(i,e){function t(n,s=Ni){let r,o=St.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xl)return i.BYTE;if(n===yl)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===Sl)return i.RGB;if(n===on)return i.RGBA;if(n===or)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Qr)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===wl)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ca||n===Ra||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Ua||n===Fa||n===za||n===Oa||n===Ba||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===qa||n===Xa||n===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===Ja||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Wl,m={},y=t.getContextAttributes(),_=null,x=null,w=[],T=[],A=new pt,R=null,b=new dn;b.viewport=new mt;let M=new dn;M.viewport=new mt;let I=[b,M],D=new ua,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=w[$];return ee===void 0&&(ee=new fr,w[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=w[$];return ee===void 0&&(ee=new fr,w[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=w[$];return ee===void 0&&(ee=new fr,w[$]=ee),ee.getHandSpace()};function U($){let ee=T.indexOf($.inputSource);if(ee===-1)return;let ae=w[ee];ae!==void 0&&(ae.update($.inputSource,$.frame,l||o),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",F);for(let $=0;$<w.length;$++){let ee=T[$];ee!==null&&(T[$]=null,w[$].disconnect(ee))}E=null,L=null,g.reset();for(let $ in m)delete m[$];e.setRenderTarget(_),d=null,h=null,f=null,s=null,x=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?mr:or,xe=y.stencil?pr:ci);let ze={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Ln(h.textureWidth,h.textureHeight,{format:on,type:bn,depthTexture:new As(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:on,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F($){for(let ee=0;ee<$.removed.length;ee++){let ae=$.removed[ee],xe=T.indexOf(ae);xe>=0&&(T[xe]=null,w[xe].disconnect(ae))}for(let ee=0;ee<$.added.length;ee++){let ae=$.added[ee],xe=T.indexOf(ae);if(xe===-1){for(let ze=0;ze<w.length;ze++)if(ze>=T.length){T.push(ae),xe=ze;break}else if(T[ze]===null){T[ze]=ae,xe=ze;break}if(xe===-1)break}let ge=w[xe];ge&&ge.connect(ae)}}let z=new j,q=new j;function V($,ee,ae){z.setFromMatrixPosition(ee.matrixWorld),q.setFromMatrixPosition(ae.matrixWorld);let xe=z.distanceTo(q),ge=ee.projectionMatrix.elements,ze=ae.projectionMatrix.elements,je=ge[14]/(ge[10]-1),O=ge[14]/(ge[10]+1),Qe=(ge[9]+1)/ge[5],De=(ge[9]-1)/ge[5],Ne=(ge[8]-1)/ge[0],ye=(ze[8]+1)/ze[0],ke=je*Ne,_e=je*ye,Le=xe/(-Ne+ye),Xe=Le*-Ne;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Xe),$.translateZ(Le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ge[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let nt=je+Le,N=O+Le,S=ke-Xe,k=_e+(xe-Xe),X=Qe*O/N*nt,ne=De*O/N*nt;$.projectionMatrix.makePerspective(S,k,X,ne,nt,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function G($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ee=$.near,ae=$.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),D.near=M.near=b.near=ee,D.far=M.far=b.far=ae,(E!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,L=D.far),D.layers.mask=$.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let xe=$.parent,ge=D.cameras;G(D,xe);for(let ze=0;ze<ge.length;ze++)G(ge[ze],xe);ge.length===2?V(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),K($,D,xe)};function K($,ee,ae){ae===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let re=null;function Te($,ee){if(u=ee.getViewerPose(l||o),p=ee,u!==null){let ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let xe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,xe=!0);for(let O=0;O<ae.length;O++){let Qe=ae[O],De=null;if(d!==null)De=d.getViewport(Qe);else{let ye=f.getViewSubImage(h,Qe);De=ye.viewport,O===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Ne=I[O];Ne===void 0&&(Ne=new dn,Ne.layers.enable(O),Ne.viewport=new mt,I[O]=Ne),Ne.matrix.fromArray(Qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(De.x,De.y,De.width,De.height),O===0&&(D.matrix.copy(Ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xe===!0&&D.cameras.push(Ne)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let O=f.getDepthInformation(ae[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let O=0;O<ae.length;O++){let Qe=ae[O].camera;if(Qe){let De=m[Qe];De||(De=new Zr,m[Qe]=De);let Ne=f.getCameraImage(Qe);De.sourceTexture=Ne}}}}for(let ae=0;ae<w.length;ae++){let xe=T[ae],ge=w[ae];xe!==null&&ge!==void 0&&ge.update(xe,ee,l||o)}re&&re($,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let Ie=new Kh;Ie.setAnimationLoop(Te),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}},Us=new Wn,Ev=new Ct;function Cv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,El(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(g.envMap.value=_,Us.copy(x),Us.x*=-1,Us.y*=-1,Us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(Us)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=s[y.id];x===void 0&&(p(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(y,w);let T=e.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function u(y){let _=f();y.__bindingPointIndex=_;let x=i.createBuffer(),w=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,M=R.length;b<M;b++){let I=R[b];if(d(I,T,b,w)===!0){let D=I.__offset,E=Array.isArray(I.value)?I.value:[I.value],L=0;for(let U=0;U<E.length;U++){let B=E[U],F=v(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+L,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,w){let T=y.value,A=_+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(y){let _=y.uniforms,x=0,w=16;for(let A=0,R=_.length;A<R;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,I=b.length;M<I;M++){let D=b[M],E=Array.isArray(D.value)?D.value:[D.value];for(let L=0,U=E.length;L<U;L++){let B=E[L],F=v(B),z=x%w,q=z%F.boundary,V=z+q;x+=q,V!==0&&w-V<F.storage&&(x+=w-V),D.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=F.storage}}}let T=x%w;return T>0&&(x+=w-T),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var rc=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=In;let T=0,A=0,R=null,b=-1,M=null,I=new mt,D=new mt,E=null,L=new Tt(0),U=0,B=t.width,F=t.height,z=1,q=null,V=null,G=new mt(0,0,B,F),K=new mt(0,0,B,F),re=!1,Te=new Yr,Ie=!1,$=!1,ee=new Ct,ae=new j,xe=new mt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function je(){return R===null?z:1}let O=n;function Qe(P,Y){return t.getContext(P,Y)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let Y="webgl2";if(O=Qe(Y,P),O===null)throw Qe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let De,Ne,ye,ke,_e,Le,Xe,nt,N,S,k,X,ne,Z,Ce,ue,W,oe,ce,be,We,Me,pe,Fe;function H(){De=new Y1(O),De.init(),Me=new wv(O,De),Ne=new k1(O,De,e,Me),ye=new Mv(O,De),Ne.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),ke=new $1(O),_e=new lv,Le=new Sv(O,De,ye,_e,Ne,Me,ke),Xe=new H1(x),nt=new X1(x),N=new np(O),pe=new O1(O,N),S=new Z1(O,N,ke,pe),k=new j1(O,S,N,ke),ce=new K1(O,Ne,Le),ue=new V1(_e),X=new cv(x,Xe,nt,De,Ne,pe,ue),ne=new Cv(x,_e),Z=new hv,Ce=new vv(De),oe=new z1(x,Xe,nt,ye,k,d,c),W=new _v(x,k,Ne),Fe=new Rv(O,ke,Ne,ye),be=new B1(O,De,ke),We=new J1(O,De,ke),ke.programs=X.programs,x.capabilities=Ne,x.extensions=De,x.properties=_e,x.renderLists=Z,x.shadowMap=W,x.state=ye,x.info=ke}H();let me=new ql(x,O);this.xr=me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let P=De.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=De.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(B,F,!1))},this.getSize=function(P){return P.set(B,F)},this.setSize=function(P,Y,ie=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,F=Y,t.width=Math.floor(P*z),t.height=Math.floor(Y*z),ie===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(B*z,F*z).floor()},this.setDrawingBufferSize=function(P,Y,ie){B=P,F=Y,z=ie,t.width=Math.floor(P*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(G)},this.setViewport=function(P,Y,ie,se){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,Y,ie,se),ye.viewport(I.copy(G).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(K)},this.setScissor=function(P,Y,ie,se){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,Y,ie,se),ye.scissor(D.copy(K).multiplyScalar(z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(P){ye.setScissorTest(re=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,ie=!0){let se=0;if(P){let J=!1;if(R!==null){let Ae=R.texture.format;J=Ae===Aa||Ae===Ta||Ae===wa}if(J){let Ae=R.texture.type,Be=Ae===bn||Ae===ci||Ae===dr||Ae===pr||Ae===Ma||Ae===Sa,qe=oe.getClearColor(),He=oe.getClearAlpha(),st=qe.r,ot=qe.g,et=qe.b;Be?(p[0]=st,p[1]=ot,p[2]=et,p[3]=He,O.clearBufferuiv(O.COLOR,0,p)):(v[0]=st,v[1]=ot,v[2]=et,v[3]=He,O.clearBufferiv(O.COLOR,0,v))}else se|=O.COLOR_BUFFER_BIT}Y&&(se|=O.DEPTH_BUFFER_BIT),ie&&(se|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),oe.dispose(),Z.dispose(),Ce.dispose(),_e.dispose(),Xe.dispose(),nt.dispose(),k.dispose(),pe.dispose(),Fe.dispose(),X.dispose(),me.dispose(),me.removeEventListener("sessionstart",ti),me.removeEventListener("sessionend",hu),ds.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=ke.autoReset,Y=W.enabled,ie=W.autoUpdate,se=W.needsUpdate,J=W.type;H(),ke.autoReset=P,W.enabled=Y,W.autoUpdate=ie,W.needsUpdate=se,W.type=J}function ve(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){let Y=P.target;Y.removeEventListener("dispose",he),Ge(Y)}function Ge(P){ht(P),_e.remove(P)}function ht(P){let Y=_e.get(P).programs;Y!==void 0&&(Y.forEach(function(ie){X.releaseProgram(ie)}),P.isShaderMaterial&&X.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ie,se,J,Ae){Y===null&&(Y=ge);let Be=J.isMesh&&J.matrixWorld.determinant()<0,qe=p0(P,Y,ie,se,J);ye.setMaterial(se,Be);let He=ie.index,st=1;if(se.wireframe===!0){if(He=S.getWireframeAttribute(ie),He===void 0)return;st=2}let ot=ie.drawRange,et=ie.attributes.position,xt=ot.start*st,It=(ot.start+ot.count)*st;Ae!==null&&(xt=Math.max(xt,Ae.start*st),It=Math.min(It,(Ae.start+Ae.count)*st)),He!==null?(xt=Math.max(xt,0),It=Math.min(It,He.count)):et!=null&&(xt=Math.max(xt,0),It=Math.min(It,et.count));let Wt=It-xt;if(Wt<0||Wt===1/0)return;pe.setup(J,se,qe,ie,He);let Ft,Dt=be;if(He!==null&&(Ft=N.get(He),Dt=We,Dt.setIndex(Ft)),J.isMesh)se.wireframe===!0?(ye.setLineWidth(se.wireframeLinewidth*je()),Dt.setMode(O.LINES)):Dt.setMode(O.TRIANGLES);else if(J.isLine){let tt=se.linewidth;tt===void 0&&(tt=1),ye.setLineWidth(tt*je()),J.isLineSegments?Dt.setMode(O.LINES):J.isLineLoop?Dt.setMode(O.LINE_LOOP):Dt.setMode(O.LINE_STRIP)}else J.isPoints?Dt.setMode(O.POINTS):J.isSprite&&Dt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))Dt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let tt=J._multiDrawStarts,Vt=J._multiDrawCounts,wt=J._multiDrawCount,En=He?N.get(He).bytesPerElement:1,qs=_e.get(se).currentProgram.getUniforms();for(let Cn=0;Cn<wt;Cn++)qs.setValue(O,"_gl_DrawID",Cn),Dt.render(tt[Cn]/En,Vt[Cn])}else if(J.isInstancedMesh)Dt.renderInstances(xt,Wt,J.count);else if(ie.isInstancedBufferGeometry){let tt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Vt=Math.min(ie.instanceCount,tt);Dt.renderInstances(xt,Wt,Vt)}else Dt.render(xt,Wt)};function Ut(P,Y,ie){P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=_n,P.needsUpdate=!0,yo(P,Y,ie),P.side=Ei,P.needsUpdate=!0,yo(P,Y,ie),P.side=Rt):yo(P,Y,ie)}this.compile=function(P,Y,ie=null){ie===null&&(ie=P),m=Ce.get(ie),m.init(Y),_.push(m),ie.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),P!==ie&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let se=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let qe=Ae[Be];Ut(qe,ie,J),se.add(qe)}else Ut(Ae,ie,J),se.add(Ae)}),m=_.pop(),se},this.compileAsync=function(P,Y,ie=null){let se=this.compile(P,Y,ie);return new Promise(J=>{function Ae(){if(se.forEach(function(Be){_e.get(Be).currentProgram.isReady()&&se.delete(Be)}),se.size===0){J(P);return}setTimeout(Ae,10)}De.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Et=null;function yi(P){Et&&Et(P)}function ti(){ds.stop()}function hu(){ds.start()}let ds=new Kh;ds.setAnimationLoop(yi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(P){Et=P,me.setAnimationLoop(P),P===null?ds.stop():ds.start()},me.addEventListener("sessionstart",ti),me.addEventListener("sessionend",hu),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(Y),Y=me.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,Y,R),m=Ce.get(P,_.length),m.init(Y),_.push(m),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Te.setFromProjectionMatrix(ee,Kn,Y.reversedDepth),$=this.localClippingEnabled,Ie=ue.init(this.clippingPlanes,$),g=Z.get(P,y.length),g.init(),y.push(g),me.enabled===!0&&me.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&Pc(Ae,Y,-1/0,x.sortObjects)}Pc(P,Y,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(q,V),ze=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ze&&oe.addToRenderList(g,P),this.info.render.frame++,Ie===!0&&ue.beginShadows();let ie=m.state.shadowsArray;W.render(ie,P,Y),Ie===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,J=g.transmissive;if(m.setupLights(),Y.isArrayCamera){let Ae=Y.cameras;if(J.length>0)for(let Be=0,qe=Ae.length;Be<qe;Be++){let He=Ae[Be];du(se,J,P,He)}ze&&oe.render(P);for(let Be=0,qe=Ae.length;Be<qe;Be++){let He=Ae[Be];fu(g,P,He,He.viewport)}}else J.length>0&&du(se,J,P,Y),ze&&oe.render(P),fu(g,P,Y);R!==null&&A===0&&(Le.updateMultisampleRenderTarget(R),Le.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,Y),pe.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],Ie===!0&&ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Pc(P,Y,ie,se){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Te.intersectsSprite(P)){se&&xe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);let Be=k.update(P),qe=P.material;qe.visible&&g.push(P,Be,qe,ie,xe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Te.intersectsObject(P))){let Be=k.update(P),qe=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),xe.copy(P.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),xe.copy(Be.boundingSphere.center)),xe.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(qe)){let He=Be.groups;for(let st=0,ot=He.length;st<ot;st++){let et=He[st],xt=qe[et.materialIndex];xt&&xt.visible&&g.push(P,Be,xt,ie,xe.z,et)}}else qe.visible&&g.push(P,Be,qe,ie,xe.z,null)}}let Ae=P.children;for(let Be=0,qe=Ae.length;Be<qe;Be++)Pc(Ae[Be],Y,ie,se)}function fu(P,Y,ie,se){let J=P.opaque,Ae=P.transmissive,Be=P.transparent;m.setupLightsView(ie),Ie===!0&&ue.setGlobalState(x.clippingPlanes,ie),se&&ye.viewport(I.copy(se)),J.length>0&&xo(J,Y,ie),Ae.length>0&&xo(Ae,Y,ie),Be.length>0&&xo(Be,Y,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function du(P,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new Ln(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?li:bn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[se.id],Be=se.viewport||I;Ae.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let qe=x.getRenderTarget(),He=x.getActiveCubeFace(),st=x.getActiveMipmapLevel();x.setRenderTarget(Ae),x.getClearColor(L),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),ze&&oe.render(ie);let ot=x.toneMapping;x.toneMapping=Di;let et=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),Ie===!0&&ue.setGlobalState(x.clippingPlanes,se),xo(P,ie,se),Le.updateMultisampleRenderTarget(Ae),Le.updateRenderTargetMipmap(Ae),De.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let It=0,Wt=Y.length;It<Wt;It++){let Ft=Y[It],Dt=Ft.object,tt=Ft.geometry,Vt=Ft.material,wt=Ft.group;if(Vt.side===Rt&&Dt.layers.test(se.layers)){let En=Vt.side;Vt.side=_n,Vt.needsUpdate=!0,pu(Dt,ie,se,tt,Vt,wt),Vt.side=En,Vt.needsUpdate=!0,xt=!0}}xt===!0&&(Le.updateMultisampleRenderTarget(Ae),Le.updateRenderTargetMipmap(Ae))}x.setRenderTarget(qe,He,st),x.setClearColor(L,U),et!==void 0&&(se.viewport=et),x.toneMapping=ot}function xo(P,Y,ie){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Ae=P.length;J<Ae;J++){let Be=P[J],qe=Be.object,He=Be.geometry,st=Be.group,ot=Be.material;ot.allowOverride===!0&&se!==null&&(ot=se),qe.layers.test(ie.layers)&&pu(qe,Y,ie,He,ot,st)}}function pu(P,Y,ie,se,J,Ae){P.onBeforeRender(x,Y,ie,se,J,Ae),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(x,Y,ie,se,P,Ae),J.transparent===!0&&J.side===Rt&&J.forceSinglePass===!1?(J.side=_n,J.needsUpdate=!0,x.renderBufferDirect(ie,Y,se,J,P,Ae),J.side=Ei,J.needsUpdate=!0,x.renderBufferDirect(ie,Y,se,J,P,Ae),J.side=Rt):x.renderBufferDirect(ie,Y,se,J,P,Ae),P.onAfterRender(x,Y,ie,se,J,Ae)}function yo(P,Y,ie){Y.isScene!==!0&&(Y=ge);let se=_e.get(P),J=m.state.lights,Ae=m.state.shadowsArray,Be=J.state.version,qe=X.getParameters(P,J.state,Ae,Y,ie),He=X.getProgramCacheKey(qe),st=se.programs;se.environment=P.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(P.isMeshStandardMaterial?nt:Xe).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,st===void 0&&(P.addEventListener("dispose",he),st=new Map,se.programs=st);let ot=st.get(He);if(ot!==void 0){if(se.currentProgram===ot&&se.lightsStateVersion===Be)return gu(P,qe),ot}else qe.uniforms=X.getUniforms(P),P.onBeforeCompile(qe,x),ot=X.acquireProgram(qe,He),st.set(He,ot),se.uniforms=qe.uniforms;let et=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(et.clippingPlanes=ue.uniform),gu(P,qe),se.needsLights=g0(P),se.lightsStateVersion=Be,se.needsLights&&(et.ambientLightColor.value=J.state.ambient,et.lightProbe.value=J.state.probe,et.directionalLights.value=J.state.directional,et.directionalLightShadows.value=J.state.directionalShadow,et.spotLights.value=J.state.spot,et.spotLightShadows.value=J.state.spotShadow,et.rectAreaLights.value=J.state.rectArea,et.ltc_1.value=J.state.rectAreaLTC1,et.ltc_2.value=J.state.rectAreaLTC2,et.pointLights.value=J.state.point,et.pointLightShadows.value=J.state.pointShadow,et.hemisphereLights.value=J.state.hemi,et.directionalShadowMap.value=J.state.directionalShadowMap,et.directionalShadowMatrix.value=J.state.directionalShadowMatrix,et.spotShadowMap.value=J.state.spotShadowMap,et.spotLightMatrix.value=J.state.spotLightMatrix,et.spotLightMap.value=J.state.spotLightMap,et.pointShadowMap.value=J.state.pointShadowMap,et.pointShadowMatrix.value=J.state.pointShadowMatrix),se.currentProgram=ot,se.uniformsList=null,ot}function mu(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=xr.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function gu(P,Y){let ie=_e.get(P);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function p0(P,Y,ie,se,J){Y.isScene!==!0&&(Y=ge),Le.resetTextureUnits();let Ae=Y.fog,Be=se.isMeshStandardMaterial?Y.environment:null,qe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ms,He=(se.isMeshStandardMaterial?nt:Xe).get(se.envMap||Be),st=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ot=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),et=!!ie.morphAttributes.position,xt=!!ie.morphAttributes.normal,It=!!ie.morphAttributes.color,Wt=Di;se.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Wt=x.toneMapping);let Ft=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dt=Ft!==void 0?Ft.length:0,tt=_e.get(se),Vt=m.state.lights;if(Ie===!0&&($===!0||P!==M)){let xn=P===M&&se.id===b;ue.setState(se,P,xn)}let wt=!1;se.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Vt.state.version||tt.outputColorSpace!==qe||J.isBatchedMesh&&tt.batching===!1||!J.isBatchedMesh&&tt.batching===!0||J.isBatchedMesh&&tt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&tt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&tt.instancing===!1||!J.isInstancedMesh&&tt.instancing===!0||J.isSkinnedMesh&&tt.skinning===!1||!J.isSkinnedMesh&&tt.skinning===!0||J.isInstancedMesh&&tt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&tt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&tt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&tt.instancingMorph===!1&&J.morphTexture!==null||tt.envMap!==He||se.fog===!0&&tt.fog!==Ae||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==ue.numPlanes||tt.numIntersection!==ue.numIntersection)||tt.vertexAlphas!==st||tt.vertexTangents!==ot||tt.morphTargets!==et||tt.morphNormals!==xt||tt.morphColors!==It||tt.toneMapping!==Wt||tt.morphTargetsCount!==Dt)&&(wt=!0):(wt=!0,tt.__version=se.version);let En=tt.currentProgram;wt===!0&&(En=yo(se,Y,J));let qs=!1,Cn=!1,Ir=!1,Ht=En.getUniforms(),Vn=tt.uniforms;if(ye.useProgram(En.program)&&(qs=!0,Cn=!0,Ir=!0),se.id!==b&&(b=se.id,Cn=!0),qs||M!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ht.setValue(O,"projectionMatrix",P.projectionMatrix),Ht.setValue(O,"viewMatrix",P.matrixWorldInverse);let wn=Ht.map.cameraPosition;wn!==void 0&&wn.setValue(O,ae.setFromMatrixPosition(P.matrixWorld)),Ne.logarithmicDepthBuffer&&Ht.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ht.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Cn=!0,Ir=!0)}if(J.isSkinnedMesh){Ht.setOptional(O,J,"bindMatrix"),Ht.setOptional(O,J,"bindMatrixInverse");let xn=J.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ht.setValue(O,"boneTexture",xn.boneTexture,Le))}J.isBatchedMesh&&(Ht.setOptional(O,J,"batchingTexture"),Ht.setValue(O,"batchingTexture",J._matricesTexture,Le),Ht.setOptional(O,J,"batchingIdTexture"),Ht.setValue(O,"batchingIdTexture",J._indirectTexture,Le),Ht.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Ht.setValue(O,"batchingColorTexture",J._colorsTexture,Le));let Hn=ie.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ce.update(J,ie,En),(Cn||tt.receiveShadow!==J.receiveShadow)&&(tt.receiveShadow=J.receiveShadow,Ht.setValue(O,"receiveShadow",J.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Vn.envMap.value=He,Vn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Vn.envMapIntensity.value=Y.environmentIntensity),Cn&&(Ht.setValue(O,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&m0(Vn,Ir),Ae&&se.fog===!0&&ne.refreshFogUniforms(Vn,Ae),ne.refreshMaterialUniforms(Vn,se,z,F,m.state.transmissionRenderTarget[P.id]),xr.upload(O,mu(tt),Vn,Le)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(xr.upload(O,mu(tt),Vn,Le),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ht.setValue(O,"center",J.center),Ht.setValue(O,"modelViewMatrix",J.modelViewMatrix),Ht.setValue(O,"normalMatrix",J.normalMatrix),Ht.setValue(O,"modelMatrix",J.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let xn=se.uniformsGroups;for(let wn=0,Ic=xn.length;wn<Ic;wn++){let ps=xn[wn];Fe.update(ps,En),Fe.bind(ps,En)}}return En}function m0(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function g0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,Y,ie){let se=_e.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=Y,_e.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ie,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let ie=_e.get(P);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0};let v0=O.createFramebuffer();this.setRenderTarget=function(P,Y=0,ie=0){R=P,T=Y,A=ie;let se=!0,J=null,Ae=!1,Be=!1;if(P){let He=_e.get(P);if(He.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(O.FRAMEBUFFER,null),se=!1;else if(He.__webglFramebuffer===void 0)Le.setupRenderTarget(P);else if(He.__hasExternalTextures)Le.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let et=P.depthTexture;if(He.__boundDepthTexture!==et){if(et!==null&&_e.has(et)&&(P.width!==et.image.width||P.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(P)}}let st=P.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Be=!0);let ot=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ot[Y])?J=ot[Y][ie]:J=ot[Y],Ae=!0):P.samples>0&&Le.useMultisampledRTT(P)===!1?J=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(ot)?J=ot[ie]:J=ot,I.copy(P.viewport),D.copy(P.scissor),E=P.scissorTest}else I.copy(G).multiplyScalar(z).floor(),D.copy(K).multiplyScalar(z).floor(),E=re;if(ie!==0&&(J=v0),ye.bindFramebuffer(O.FRAMEBUFFER,J)&&se&&ye.drawBuffers(P,J),ye.viewport(I),ye.scissor(D),ye.setScissorTest(E),Ae){let He=_e.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,ie)}else if(Be){let He=Y;for(let st=0;st<P.textures.length;st++){let ot=_e.get(P.textures[st]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+st,ot.__webglTexture,ie,He)}}else if(P!==null&&ie!==0){let He=_e.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,He.__webglTexture,ie)}b=-1},this.readRenderTargetPixels=function(P,Y,ie,se,J,Ae,Be,qe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He){ye.bindFramebuffer(O.FRAMEBUFFER,He);try{let st=P.textures[qe],ot=st.format,et=st.type;if(!Ne.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-se&&ie>=0&&ie<=P.height-J&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+qe),O.readPixels(Y,ie,se,J,Me.convert(ot),Me.convert(et),Ae))}finally{let st=R!==null?_e.get(R).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ie,se,J,Ae,Be,qe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He)if(Y>=0&&Y<=P.width-se&&ie>=0&&ie<=P.height-J){ye.bindFramebuffer(O.FRAMEBUFFER,He);let st=P.textures[qe],ot=st.format,et=st.type;if(!Ne.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+qe),O.readPixels(Y,ie,se,J,Me.convert(ot),Me.convert(et),0);let It=R!==null?_e.get(R).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,It);let Wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await wh(O,Wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.deleteBuffer(xt),O.deleteSync(Wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,ie=0){let se=Math.pow(2,-ie),J=Math.floor(P.image.width*se),Ae=Math.floor(P.image.height*se),Be=Y!==null?Y.x:0,qe=Y!==null?Y.y:0;Le.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,ie,0,0,Be,qe,J,Ae),ye.unbindTexture()};let x0=O.createFramebuffer(),y0=O.createFramebuffer();this.copyTextureToTexture=function(P,Y,ie=null,se=null,J=0,Ae=null){Ae===null&&(J!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=J,J=0):Ae=0);let Be,qe,He,st,ot,et,xt,It,Wt,Ft=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(ie!==null)Be=ie.max.x-ie.min.x,qe=ie.max.y-ie.min.y,He=ie.isBox3?ie.max.z-ie.min.z:1,st=ie.min.x,ot=ie.min.y,et=ie.isBox3?ie.min.z:0;else{let Hn=Math.pow(2,-J);Be=Math.floor(Ft.width*Hn),qe=Math.floor(Ft.height*Hn),P.isDataArrayTexture?He=Ft.depth:P.isData3DTexture?He=Math.floor(Ft.depth*Hn):He=1,st=0,ot=0,et=0}se!==null?(xt=se.x,It=se.y,Wt=se.z):(xt=0,It=0,Wt=0);let Dt=Me.convert(Y.format),tt=Me.convert(Y.type),Vt;Y.isData3DTexture?(Le.setTexture3D(Y,0),Vt=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Le.setTexture2DArray(Y,0),Vt=O.TEXTURE_2D_ARRAY):(Le.setTexture2D(Y,0),Vt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let wt=O.getParameter(O.UNPACK_ROW_LENGTH),En=O.getParameter(O.UNPACK_IMAGE_HEIGHT),qs=O.getParameter(O.UNPACK_SKIP_PIXELS),Cn=O.getParameter(O.UNPACK_SKIP_ROWS),Ir=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ft.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,st),O.pixelStorei(O.UNPACK_SKIP_ROWS,ot),O.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let Ht=P.isDataArrayTexture||P.isData3DTexture,Vn=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let Hn=_e.get(P),xn=_e.get(Y),wn=_e.get(Hn.__renderTarget),Ic=_e.get(xn.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,wn.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let ps=0;ps<He;ps++)Ht&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,J,et+ps),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.get(Y).__webglTexture,Ae,Wt+ps)),O.blitFramebuffer(st,ot,Be,qe,xt,It,Be,qe,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||_e.has(P)){let Hn=_e.get(P),xn=_e.get(Y);ye.bindFramebuffer(O.READ_FRAMEBUFFER,x0),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,y0);for(let wn=0;wn<He;wn++)Ht?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Hn.__webglTexture,J,et+wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Hn.__webglTexture,J),Vn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,Ae,Wt+wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,Ae),J!==0?O.blitFramebuffer(st,ot,Be,qe,xt,It,Be,qe,O.COLOR_BUFFER_BIT,O.NEAREST):Vn?O.copyTexSubImage3D(Vt,Ae,xt,It,Wt+wn,st,ot,Be,qe):O.copyTexSubImage2D(Vt,Ae,xt,It,st,ot,Be,qe);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vn?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Vt,Ae,xt,It,Wt,Be,qe,He,Dt,tt,Ft.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Vt,Ae,xt,It,Wt,Be,qe,He,Dt,Ft.data):O.texSubImage3D(Vt,Ae,xt,It,Wt,Be,qe,He,Dt,tt,Ft):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ae,xt,It,Be,qe,Dt,tt,Ft.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ae,xt,It,Ft.width,Ft.height,Dt,Ft.data):O.texSubImage2D(O.TEXTURE_2D,Ae,xt,It,Be,qe,Dt,tt,Ft);O.pixelStorei(O.UNPACK_ROW_LENGTH,wt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,En),O.pixelStorei(O.UNPACK_SKIP_PIXELS,qs),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ir),Ae===0&&Y.generateMipmaps&&O.generateMipmap(Vt),ye.unbindTexture()},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&Le.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Le.setTextureCube(P,0):P.isData3DTexture?Le.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Le.setTexture2DArray(P,0):Le.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,ye.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Ve=Math.PI,_t=2*Ve,{sin:Q,cos:Se,floor:ac,sqrt:Fn,abs:Ke,min:Nt,max:yt,pow:Xt,exp:Yt,atan2:Qn,hypot:Mn}=Math,Ue=(i,e=0,t=1)=>i<e?e:i>t?t:i,rt=(i,e,t)=>i+(e-i)*t;function le(i,e,t){let n=Ue((t-i)/(e-i));return n*n*(3-2*n)}var C=(i=0,e=0,t=0)=>new j(i,e,t),Pe=(i,e=1,t=0)=>C(Se(i)*e,t,Q(i)*e),bt=C(0,1,0),te=(i,e=0,t=0,n=0)=>C(i.x+e,i.y+t,i.z+n),de=(i,e,t=1)=>i.clone().addScaledVector(e,t),Ze=(i,e,t)=>i.clone().lerp(e,t),fe=(i,e=1)=>C(i>>16&255,i>>8&255,i&255).multiplyScalar(e/255),Ee=(i,e)=>i.clone().multiplyScalar(e),Je=(i,e,t)=>Ze(fe(i),fe(e),t);function it(i=235745){let e=(t=0,n=1)=>{let s=i=i+1831565813|0;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),t+(n-t)*((s^s>>>14)>>>0)/4294967296};return e.pick=t=>t[ac(e()*t.length)],e.n=(t=1)=>e(-t,t),e.a=()=>e()*_t,e}var _r=new Float32Array(256*256),Pv=it(26958);for(let i=0;i<_r.length;i++)_r[i]=Pv.n();function Ye(i,e,t=255){let n=ac(i),s=ac(e),r=n&t,o=n+1&t,a=(s&t)<<8,c=(s+1&t)<<8,l=i-n,u=e-s;return l*=l*(3-2*l),u*=u*(3-2*u),rt(rt(_r[a+r],_r[a+o],l),rt(_r[c+r],_r[c+o],l),u)}function zn(i,e,t){let n=ac(t),s=t-n;return s*=s*(3-2*s),rt(Ye(i+n*73,e+n*97),Ye(i+n*73+73,e+n*97+97),s)}function Zt(i,e,t=5){let n=.59,s=0;for(let r=0;r<t;r++){s+=Ye(i,e)*n;let o=i*1.64-e*1.27;e=i*1.27+e*1.64,i=o,n*=.51}return s}function nf(i,e){let t=new Ri(i,e,e,on);return t.magFilter=Kt,t.minFilter=ai,t.generateMipmaps=!0,t.wrapS=t.wrapT=rr,t.needsUpdate=!0,t}function sf(){let e=new Uint8Array(1048576),t=it(37492);for(let n=0;n<512;n++)for(let s=0;s<512;s++){let r=s/512,o=n/512,a=(n*512+s)*4,c=0,l=0,u=.56;for(let f=4;f<=256;f*=2){let h=Ye(r*f+5,o*f+17,f-1);c+=h*u,l+=Math.abs(h)*.145,u*=.57,f===16&&(e[a+1]=(h*.5+.5)*255)}e[a]=Ue(.5+c*.67)*255,e[a+2]=Ue(l)*255,e[a+3]=t()*256}return nf(e,512)}function rf(){let e=new Uint8Array(1048576),t=new Float32Array(512*512),n=new Float32Array(512*512);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=r/512,a=s/512,c=s*512+r,l=Ye(o*8,a*8,7),u=Ye(o*16+2,a*16+11,15);t[c]=Ye(o*16+l*.42,a*16+u*.19,15)+.32*Ye(o*32+u,a*32+l,31)+.095*Ye(o*64,a*64,63),n[c]=Ye(o*32+u*.46,a*32+l*2,31)+.48*Ye(o*64,a*64+u+l,63)+.24*Ye(o*128,a*128+l,127)+.075*Ye(o*256,a*256,255)}for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=(s*512+r)*4,a=s*512+(r+512-1)%512,c=s*512+(r+1)%512,l=(s+512-1)%512*512+r,u=(s+1)%512*512+r;e[o]=Ue(.5+(t[c]-t[a])*2.35)*255,e[o+1]=Ue(.5+(t[u]-t[l])*2.35)*255,e[o+2]=Ue(.5+(n[c]-n[a])*1.24)*255,e[o+3]=Ue(.5+(n[u]-n[l])*1.24)*255}return nf(e,512)}var Mr=0,hi=1,Sn=2,Jt=3,An=4,fi=5,Sr=6,an=7,ao=8,cs=9,ei=10,co=11;var oo=18,At=class{constructor(e,t=2048,n=!0,s=2048){this.precision=s,this.name=e,this.compact=n,this.data=n?new Int16Array(t*oo):new Float32Array(t*oo),this.elements=new Uint32Array(t*4),this.len=0,this.ni=0,this.anchor=bt,this.start=0,this.span=0,this.kind=0}bud(e,t,n,s=this.kind){return this.anchor=e,this.start=t,this.span=n,this.kind=s,this}point(e,t,n,s=0,r=0,o=0,a=this.anchor,c=this.start,l=this.span,u=this.kind){let f=this.len++,h=f*oo,d=this.data;if(h===d.length&&(this.data=new d.constructor(d.length*2),this.data.set(d),d=this.data),this.compact){let p=Math.round;d[h]=p(e.x*this.precision),d[h+1]=p(e.y*this.precision),d[h+2]=p(e.z*this.precision),d[h+3]=p(t.x*16384),d[h+4]=p(t.y*16384),d[h+5]=p(t.z*16384),d[h+6]=p(n.x*8192),d[h+7]=p(n.y*8192),d[h+8]=p(n.z*8192),d[h+9]=p(a.x*this.precision),d[h+10]=p(a.y*this.precision),d[h+11]=p(a.z*this.precision),d[h+12]=p(c*2048),d[h+13]=p(l*8192),d[h+14]=p(s*8192),d[h+15]=u,d[h+16]=p(r*2048),d[h+17]=p(o*(u===hi?256:2048))}else d[h]=e.x,d[h+1]=e.y,d[h+2]=e.z,d[h+3]=t.x,d[h+4]=t.y,d[h+5]=t.z,d[h+6]=n.x,d[h+7]=n.y,d[h+8]=n.z,d[h+9]=a.x,d[h+10]=a.y,d[h+11]=a.z,d[h+12]=c,d[h+13]=l,d[h+14]=s,d[h+15]=u,d[h+16]=r,d[h+17]=o;return f}tri(e,t,n){let s=this.elements,r=this.ni;r+3>s.length&&(this.elements=new Uint32Array(s.length*2),this.elements.set(s),s=this.elements),s[r]=e,s[r+1]=t,s[r+2]=n,this.ni=r+3}quad(e,t,n,s){this.tri(e,t,s),this.tri(t,n,s)}face(e,t,n,s,r,o=0){let a=t.clone().sub(e).cross(n.clone().sub(e)).normalize(),c=this.point(e,a,r,o,0,0);this.point(t,a,r,o,1,0),this.point(n,a,r,o,1,1),s?(this.point(s,a,r,o,0,1),this.quad(c,c+1,c+2,c+3)):this.tri(c,c+1,c+2)}finish(e){let t=new jt,n=new qr(this.data.slice(0,this.len*oo),oo),s=0;for(let[a,c]of[["position",3],["normal",3],["aTint",3],["aRoot",3],["aBud",4],["aUV",2]])t.setAttribute(a,new Xr(n,c,s)),s+=c;let r=this.len>65535?Ts:ws;t.setIndex(new r(this.elements.subarray(0,this.ni),1)),this.data=this.elements=null;let o=new qt(t,e);return o.name=this.name,o.frustumCulled=!1,o}};function br(i){let e=(Math.abs(i.y)<.98?bt:C(0,0,1)).clone().cross(i).normalize();return[e,i.clone().cross(e).normalize()]}function ut(i,e,t,n,s=8,r={}){let o=e.length,a=null;for(let c=0;c<o;c++){let l=e[c],u=c/(o-1),f=typeof t=="number"?t:t[c],h=e[Nt(c+1,o-1)].clone().sub(e[yt(0,c-1)]).normalize(),d=a?a.addScaledVector(h,-h.dot(a)).normalize():br(h)[0],p=h.clone().cross(d).normalize();a=d;let v=i.len,g=Array.isArray(n)?n[c]:n,m=r.flex?r.flex(u):0;for(let y=0;y<s;y++){let _=y*_t/s+(r.turn||0),x=d.clone().multiplyScalar(Se(_)).addScaledVector(p,Q(_)),w=r.bark?.98+.06*Q(5*_+3*u)+.043*Q(8*_+2*u)+.06*Q(3*_+5*u)+.034*Q(12*_+2.5*u):1,T=de(l,x,f*w);if(i.point(T,x,r.bark?Ee(g,.96+.06*Q(5*_+3*u)+.04*Se(9*_)):g,m,y/s,u,r.root?.(c,u),r.time?.(c,u)),c>0){let A=v+y,R=v+(y+1)%s;i.quad(A-s,R-s,R,A)}}}if(r.cap)for(let c of[0,o-1]){let l=e[c],u=l.clone().sub(e[c?c-1:1]).normalize(),f=br(u)[0],h=u.clone().cross(f),d=typeof t=="number"?t:t[c],p=i.len;for(let v=0;v<s;v++){let g=v*_t/s+(r.turn||0);i.point(l.clone().addScaledVector(f,Se(g)*d).addScaledVector(h,Q(g)*d),u,Array.isArray(n)?n[c]:n),v>1&&i.tri(p,p+v-1,p+v)}}}function at(i,e,t,n,s,r=10,o=n,a=!0){ut(i,[e,t],[n,o],s,r,{cap:a})}function gt(i,e,t,n,s,r,o=bt){let a=t.clone().sub(e).normalize(),c=a.clone().cross(o);c.lengthSq()<1e-6&&c.set(1,0,0),c.setLength(n*.5);let l=c.clone().cross(a).setLength(s*.5),u=d=>[de(de(d,c),l),de(de(d,c,-1),l),de(de(d,c,-1),l,-1),de(de(d,c),l,-1)],f=u(e),h=u(t);for(let d=0;d<4;d++){let p=(d+1)%4;i.face(f[d],h[d],h[p],f[p],r)}i.face(...f,r),i.face(h[3],h[2],h[1],h[0],r)}function Ot(i,e,t,n,s,r,o=0){let a=Pe(o,t*.5);gt(i,de(e,a,-1),de(e,a),s,n,r)}function ct(i,e,t,n,s,r,o=10,a=6,c=0){for(let l=0;l<=a;l++){let u=(l/a-.5)*Math.PI,f=i.len;for(let h=0;h<o;h++){let d=Pe(h*_t/o,Se(u),Q(u)),p=C(d.x/t,d.y/n,d.z/s).normalize();if(i.point(te(e,d.x*t,d.y*n,d.z*s),p,r,c,h/o,l/a),l>0){let v=f+h,g=f+(h+1)%o;i.quad(v-o,v,g,g-o)}}}}function wr(i,e,t,n,s,r,o,a=t){let c=[],l=[];for(let u=0;u<s;u++)c.push(de(e,Pe(r+_t*u/s,t))),l.push(de(te(e,0,n),Pe(r+_t*u/s,a)));for(let u=0;u<s;u++){let f=(u+1)%s;i.face(c[u],l[u],l[f],c[f],o),i.face(e,c[u],c[f],null,o),i.face(te(e,0,n),l[f],l[u],null,o)}}var zi=C(-.035,2.46,-2.12),of=[[-.5,-1.48,7.69,3.91],[-6.57,-.44,2.86,2.21],[-7.91,.46,1.35,1.08],[-5.26,1.39,2.62,3.17],[-4.78,3.62,1.43,1.01],[-2.03,.72,4.29,2.4],[.82,1.28,4.2,2.04],[4.38,.03,3.88,2.8],[5.63,2.38,1.89,1.93],[4.41,3.85,1.94,1.31],[3.12,4.78,1.45,.65],[2.2,4.87,.83,.46],[5.26,3.34,1.28,1.35],[4.85,-2.24,1.62,1.44]],Iv=[[[2.34,-.02,.33],[2.31,.54,.32],[1.67,.93,.27],[1.84,1.35,.29],[2.66,1.64,.28],[3.58,1.57,.26],[4.1,1.16,.19]],[[-3.21,2.9,.12],[-2.3,2.45,.18],[-1.45,2.13,.19],[-.74,1.74,.21],[-.38,1.29,.22],[.46,1.13,.24],[1.56,1.13,.24]],[[3.61,1.58,.24],[3.3,2.14,.19],[3.59,2.6,.19],[3.9,3.08,.12],[3.72,3.32,.1]]];function af(i,e,t){let n=9;for(let s of t)for(let r=1;r<s.length;r++){let[o,a,c]=s[r-1],[l,u,f]=s[r],h=l-o,d=u-a,p=Ue(((i-o)*h+(e-a)*d)/(h*h+d*d)),v=i-o-p*h,g=e-a-p*d;n=Nt(n,Fn(v*v+g*g)-rt(c,f,p))}return n}var Os=(i,e)=>Yt(-i*i-e*e);function Fi(i,e){let t=-20;for(let n=0;n<of.length;n++){let s=of[n],r=(i-s[0])/s[2],o=(e-s[1])/s[3],a=(1-Fn(r*r+o*o))*Nt(s[2],s[3]),c=yt(.37-Ke(a-t),0);t=yt(t,a)+c*c*.676}return t+.23*Zt(i*1.84,e*1.84,4)+.096*Ye(i*.67+10,e*.67)}var di=[];for(let i=0;i<=13;i++){let e=i/13,t=e*1.105+.18,n=.62+2.47*(Q(t)-Q(.18)),s=-2.14+2.84*(Se(.18)-Se(t));di.push([n,s,.314+.043*Se(e*5),2.44-i*.133,t])}var Lv=[di],lo=(i,e)=>Os((i+1.38)/1.71,(e-3.08)/.836),cc=(i,e)=>af(i,e,Lv);function pi(i,e){return Nt(af(i,e,Iv),.521-lo(i,e),cc(i,e)-.05,Mn(i+.02,e+2.12)-.74)}function Mt(i,e,t=Fi(i,e)){if(t<-.65)return-.42;let n=lo(i,e),s=Zt(i*1.13+9,e*1.13),r=le(-.38,.88,t),o=.41+.16*s+.087*Ye(i*.73,e*.73)+.082*Ye(i*3.7,e*3.7)+.021*Ye(i*9,e*9);if(o+=1.97*Yt(-Xt(((i+.19)/2.34)**2+((e+2.39)/2.37)**2,1.38)),o+=.34*Os((i+2.92)/1.8,(e+1.73)/1.5),o+=.61*Os((i+6.83)/1.38,(e+1.4)/1.51),o+=.36*Os((i-4.62)/1.86,(e+1.34)/1.38),o+=.22*Os((i+4.97)/1.9,(e-2.22)/1.36)+.23*Os((i-5.48)/1.3,(e-2.18)/1.58),o+=.17*Os((i+2.18)/2.21,(e-.82)/.84),o=rt(o,.07+.08*(3-e)+s*.064,le(.14,.93,n)),e>3.4&&i>1.25&&(o*=.88),i>0&&i<3.9&&e>-3&&e<1){let u=50,f=0;for(let h=0;h<di.length-1;h++){let[d,p,v,g]=di[h],[m,y]=di[h+1],_=m-d,x=y-p,w=Ue(((i-d)*_+(e-p)*x)/(_*_+x*x)),T=(i-d-w*_)**2+(e-p-w*x)**2;T<u&&(u=T,f=g-.133*w-.13)}o=rt(f,o,le(.18,.95,Fn(u)))}o=rt(2.303+s*.031,o,le(.55,1.24,Mn(i+.035,e+2.12)));let a=Nt(2.376,rt(-.236,o,r)+.028*s),c=le(1.8,2.836,e)*le(1.76,.77,Ke(i+1.439+.162*s)),l=(3.153-e)*.152+.026*s+.014*Ye(i*4.3,e*4.3);return rt(a,l,c)}var Oi=(i,e)=>.2+.087*Mn(i,e+1.5)+.09*Zt(i,e,3),Yl=[];function mi(i,e,t,n=1){for(let s=0;s<Yl.length;s++){let{p:r,rx:o,ry:a,rz:c,s:l,c:u}=Yl[s];if(Ke(r.x-i)>o+c||Ke(r.z-t)>o+c||r.y+a<e)continue;let f=((i-r.x)*u-(t-r.z)*l)/o,h=((i-r.x)*l+(t-r.z)*u)/c;if(f*f+h*h+(yt(0,e-r.y)/a)**2<n)return!0}return!1}function Ui(i,e,t,n,s,r,o=0,a=11904922,c=10,l={}){let u=e(0,80),f=Se(o),h=Q(o),d=yt(n,s,r),p=c,v=l.flat||!1;d>.24&&!l.bank&&!l.stair&&Yl.push({p:t,rx:n,ry:s,rz:r,s:h,c:f});let g=[];for(let M=0;M<(v?9:15);M++){let I=Pe(e.a(),1,e.n(1.35)).normalize();I.multiplyScalar(1/e(v?1.21:1.025,1.38)),g.push(I)}let m=v&&d>.72&&!l.stair,y=m?e(4.45,6.75):e(v?6.6:3.2,v?11:5.35),_=v?e.n(.048):e.n(.24),x=v?e.n(.06):e.n(.235),w=l.bank?0:Oi(t.x,t.z)+(l.stair?.88:0),T=l.bank?t:te(t,0,-s-.65);i.bud(T,l.start??w,l.bank?0:l.stair?.52:1.07,l.kind??hi);let A=fe(a,e(.92,1.06)),R=(m?.142:v?.047:.161)*(l.rugged||1);function b(M){let I=Xt(Xt(Ke(M.x),y)+Xt(Ke(M.y),y)+Xt(Ke(M.z),y),1/y);for(let re=0;re<g.length;re++)I=yt(I,g[re].dot(M));let D=M.x/I,E=M.y/I,L=M.z/I,U=D+u,B=L-u,F=E+D*_-L*.11,z=zn(U*1.68,F*1.82,B*1.68)+.5*zn(U*4.03,F*5.83,B*4.03)+.238*zn(U*11.7,F*16.2,B*11.7)+.13*zn(U*26,F*33,B*26),q=Q(13.7*(F+.064*z)+u),V=1+R*(z-.62*Ke(zn(U*3,F*3.8,B*3))+.143*q+.16*zn(U*8.73,F*14.2,B*8.73)),G=(D*V+x*E+R*.33*zn(D*5+u,F*4.8,L*5))*n,K=(L*V+R*.39*zn(U*6,F*4.64,B*6))*r;return te(t,G*f+K*h,(E*rt(V,1,m?.38:0)+_*D+R*.37*zn(U*6,F*5,B*6))*s,K*f-G*h)}for(let M=0;M<3;M++)for(let I of[-1,1]){let D=i.len,E=[],L=p+1;for(let U=0;U<=p;U++)for(let B=0;B<=p;B++){let F=B*2/p-1,z=U*2/p-1;E.push(b(M===0?C(I,F,z):M===1?C(z,I,F):C(F,z,I)))}for(let U=0;U<=p;U++)for(let B=0;B<=p;B++){let F=B+U*L,z=E[F],q=E[F+(B<p?1:0)].clone().sub(E[F-(B>0?1:0)]),V=E[F+(U<p?L:0)].clone().sub(E[F-(U>0?L:0)]),G=q.cross(V).normalize().multiplyScalar(I),K=(z.y-t.y)/s;if(i.point(z,G,Ee(A,.94+.041*K+.087*zn(z.x*3+u,z.y*5,z.z*3)),0,K,u),B>0&&U>0){let re=D+F;I>0?i.quad(re-L-1,re-L,re,re-1):i.quad(re-L-1,re-1,re,re-L)}}}}function Dv(i){let e=it(95274),t=[[-.18,1.95,-2.18,.97,.455,.91,.21,12040632,21,1],[-.8,1.51,-1.84,.69,.89,.74,-.21,9604741,20],[-.4,1.57,-1.46,.65,.78,.72,.43,8684932,19],[.52,1.61,-1.56,.62,.71,.71,.35,12367274,19],[.19,1.3,-1.1,.58,.78,.6,-.8,11116171,16],[.75,.81,-.55,.43,.48,.39,.25,11710891,14],[.51,.52,-.32,.32,.46,.27,-.3,10589575,11],[-1.63,1.27,-1.95,.64,.73,.64,.73,7698804,16],[-2.25,1.12,-2.31,.67,.52,.65,-.3,10328974,13],[.35,1.86,-2.87,.62,.55,.64,.46,13616564,15],[.82,1.58,-2.78,.55,.75,.56,-.3,12039333,12],[1.67,.89,-2.61,.61,.66,.65,.55,11050378,16],[1.18,1.46,-1.28,.41,.47,.4,.32,10852233,13],[-.1,.69,-3.97,.82,.98,.8,.2,8552057,16],[-1.49,.43,-4.21,.91,.87,.97,.1,10657687,15],[3.05,.86,-1.57,.72,.39,.62,.12,11970201,14],[3.54,.54,-1,.88,.48,.53,.2,12365470,16],[4.27,.51,-.39,.65,.45,.46,.12,11769731,15],[4.54,.38,.07,.44,.31,.42,.6,10057060,14],[5.04,.54,.69,.44,.29,.41,.4,13020818,12,1],[6.47,.38,2.16,.62,.53,.61,.55,11046262,17],[6.72,.32,2.7,.49,.39,.44,.22,11836554,15],[7.93,.28,.39,.49,.61,.64,.2,9926237,17],[8.13,.19,.94,.29,.5,.39,.32,10585197,12],[7.66,.28,-.21,.69,.53,.6,-.44,11244155,13],[7.1,.26,-1.43,.57,.66,.57,-.58,9276023,13],[5.85,.26,-2.55,.53,.81,.51,.2,11249042,13],[3.99,.225,4.576,.533,.274,.45,-.42,9077882,13],[4.52,.115,4.83,.329,.164,.33,.12,9602167,12],[.89,.374,2.261,1.197,.486,.75,.16,13018256,32,1],[1.35,.162,2.633,.64,.375,.472,.101,9595480,21],[.42,.34,2.29,.64,.42,.6,.24,11043689,15],[-3.95,.722,.974,1.31,.471,.718,.166,12166814,31,1],[-3.16,.831,1.065,.879,.478,.711,-.274,14136217,22,1],[-2.682,.492,1.831,.519,.351,.469,.621,13738112,19],[-4.51,.626,.534,.786,.536,.58,-.22,10391426,14],[-6.98,.74,-1.65,1.01,.99,.87,-.06,9013122,20],[-7.095,1.484,-2.048,.46,.691,.588,.51,10658203,15],[-7.38,1.19,-1.82,.55,.52,.46,.37,10987421,15],[-7.52,.41,-1.02,.61,1.01,.63,.3,7630435,16],[-8.34,.18,-.34,.58,.65,.61,.47,7959915,15],[-8.83,.16,.3,.32,.43,.32,.6,8221542,12],[-5.07,.15,4.1,.34,.36,.46,.2,9931135,14],[-4.67,.14,4.36,.32,.38,.36,-.3,12691605,14],[-4.16,.24,4.04,.36,.43,.33,.5,12824220,14],[-4.41,.321,3.89,.389,.395,.37,.3,11969944,13],[-5.217,.14,3.79,.539,.273,.46,.47,9995893,14]];for(let[n,s,r,o,a,c,l,u,f,h]of t)Ui(i,e,C(n,s,r),o,a,c,l,u,f,{flat:h});for(let n=0;n<di.length;n++){let[s,r,o,a,c]=di[n];Ui(i,e,C(s,a-.088,r),.159+e(0,.023),.083,o+e(-.016,.057),-c+e.n(.046),e.pick([13946038,14733757,13943989,13878707]),9,{flat:!0,stair:!0,start:1.48-.045*n})}for(let n=0;n<1360;n++){let s=e(-9.7,8.65),r=e(-5.7,5.72),o=Fi(s,r);if(o<-.21||o>.65)continue;let a=Mt(s,r,o),c=e(.032,.176)*(lo(s,r)>.08?.32:1);Ui(i,e,C(s,a-.25*c,r),c*e(.75,1.74),c*e(.5,1.38),c*e(.6,1.16),e.a(),e.pick([8549733,12231308,9798773,7431766,8747624]),c>.115?4:2)}for(let n=0;n<1e3;n++){let s=e(-4.75,4.45),r=e(-2.2,3.4);if(pi(s,r)>.205||cc(s,r)<.026)continue;let a=Mt(s,r),c=e(.009,.064)*e(.5,1)*(1-.481*lo(s,r));Ui(i,e,C(s,a,r),c*e(.86,1.57),c*e(.3,.82),c,e.a(),e.pick([12101001,8745050,8353372,13614235]),2,{flat:!0,start:1.11})}}function cf(){let i=new At("汀岸",74e3),e=343,t=213,n=20/e,s=12/t,r=e+3,o=new Float64Array(r*(t+3)),a=new Float64Array(o.length);for(let h=-1;h<=t+1;h++){let d=h*s-6;for(let p=-1;p<=e+1;p++){let v=p*n-10,g=(h+1)*r+p+1;a[g]=Fi(v,d),o[g]=Mt(v,d,a[g])}}for(let h=0;h<=t;h++)for(let d=0;d<=e;d++){let p=d*n-10,v=h*s-6,g=(h+1)*r+d+1,m=a[g],y=o[g],_=C(p,y,v),x=Zt(p*1.83,v*1.83),w=Zt(p*5,v*5,3),T=pi(p,v),A=le(.17,-.11,T+w*.21+x*.146),R=le(.21,-.02,y),b=Je(3685404,7697976,.46+x*.7+w*.4);b.lerp(Je(6771263,11244151,.46+x),R),b.lerp(Je(8413259,15255978,.51+x*.45+w*.37+lo(p,v)*.25),A);let M=C(o[g-1]-o[g+1],n*2,o[g-r]-o[g+r]).normalize(),I=i.point(_,M,b,0,A,m,C(p,-.45,v),Oi(p,v)-.37,1.41,Mr);d>0&&h>0&&m>-.54&&i.quad(I-e-2,I-1,I,I-e-1)}let c=new At("山骨与石阶",143e3);Dv(c);let l=256,u=new Uint8Array(l*l*4);for(let h=0;h<l;h++)for(let d=0;d<l;d++){let p=24*((d+.5)/l-.5),v=24*((h+.5)/l-.5),g=Fi(p,v),m=(h*l+d)*4;u[m]=Ue(g/12+.5)*255,u[m+1]=Ue((Mt(p,v,g)+.6)/3.5)*255,u[m+2]=Ue(Zt(p*2,v*2)*.7+.5)*255,u[m+3]=255}let f=new Ri(u,l,l,on);return f.minFilter=f.magFilter=Kt,f.needsUpdate=!0,{land:i,rockery:c,map:f}}var uo=-.062,lc=_t/6,cn=(i,e,t)=>de(zi,Pe(uo+lc*i,e,t)),lf=te(zi,0,.75),Zl=[],uc=[];function uf(){let i=new At("六角攒尖亭",53e3),e=it(2345),t=fe(14272696),n=fe(11380636),s=fe(10042667),r=fe(6498329),o=fe(12142635),a=fe(4595479),c=fe(12161881),l=fe(8807228),u=fe(3686730),f=fe(4541781),h=te(zi,0,-.19),d=(E,L,U,B,F=L)=>wr(i,te(zi,0,E),L,U,6,uo,B,F);i.bud(h,1.61,.65,hi),d(-.185,.698,.121,n,.665),d(-.064,.68,.034,fe(9799285)),d(-.033,.689,.04,t),d(.007,.612,.007,fe(14995385));for(let E=0;E<6;E++)gt(i,cn(E,.62,.013),cn(E+1,.62,.013),.012,.004,n),gt(i,cn(E,0,.011),cn(E,.612,.011),.004,.006,n);for(let E=0;E<6;E++){let L=V=>cn(E,.519,V),U=L(0),B=(V,G,K,re,Te,Ie=14)=>at(i,L(V),L(V+G),K,Te,Ie,re);i.bud(U,1.93+E*.027,.59,hi),B(.011,.033,.071,.07,n,8),B(.044,.021,.061,.054,t,12),B(.065,.023,.053,.055,n,12),i.bud(U,2.08+E*.028,.82,an),B(.086,.899,.045,.038,Ee(s,e(.94,1.085)),16),B(.087,.041,.046,.046,a,16),B(.121,.006,.046,.046,c,16),B(.887,.076,.043,.043,r),B(.877,.01,.0435,.0435,l),i.bud(L(.71),2.6+E*.019,.66,an);let F=L(.776),z=cn(E+1,.519,.776),q=Ze(F,z,.5);gt(i,F,z,.043,.027,r),gt(i,te(F,0,.024),te(z,0,.024),.045,.011,o);for(let V of[.138,.332,.5,.668,.862]){let G=de(te(Ze(F,z,V),0,.123),Pe(uo+lc*(E+.5),.045));i.kind=ei,ct(i,G,.007,.007,.007,c,7,4),i.kind=an}gt(i,te(F,0,.12),te(z,0,.12),.087,.069,s),gt(i,te(F,0,.083),te(z,0,.083),.056,.012,c);for(let V=0;V<=8;V++){let G=Ze(F,z,.105+V*.099);if(gt(i,te(G,0,.026),te(G,0,.089),.009,.012,V%2?r:o),V<8){let K=Ze(F,z,.105+(V+1)*.099);gt(i,te(G,0,V%2?.036:.071),te(K,0,V%2?.071:.036),.008,.008,c)}}for(let V of[0,1]){let G=V?z:F,K=V?F:z;gt(i,te(G,0,-.178),Ze(G,K,.279),.028,.029,s),gt(i,te(G,0,-.114),Ze(G,K,.23),.021,.015,r);let re=Ze(G,K,.162);ct(i,te(re,0,-.053),.019,.021,.019,l,8,4)}for(let V=0;V<3;V++){let G=.916+V*.036;Ot(i,cn(E,.517+V*.025,G),.105+V*.062,.039,.088+V*.046,V%2?r:o,uo+E*lc),gt(i,cn(E,.486,G),cn(E,.692+V*.067,G+.022),.043,.034,V%2?o:s)}if(gt(i,cn(E,.53,.887),cn(E,.83,1.034),.04,.051,r),E===3||E===4||E===5){i.bud(U,2.35,.74,an);for(let V of[.105,.134,.245])gt(i,cn(E,.519,V),cn(E+1,.519,V),V===.134?.097:.035,V===.134?.029:.022,V===.245?o:r);for(let V of[.21,.5,.79]){let G=Ze(cn(E,.519,.024),cn(E+1,.519,.024),V);gt(i,G,te(G,0,.219),.018,.018,s)}}}i.bud(te(zi,0,.85),2.77,.65,an),d(.912,.603,.044,r),d(.957,.71,.047,s,.76),d(1.003,.788,.036,a);function p(E,L,U,B=0){let F=Ke(U*2-1),z=1.128*L*(1+.014*F**5),q=1.098+.816*Xt(yt(0,1-L),2.63)+.237*Xt(F,2.55)*Xt(L,2.92)+.028*Xt(L,6)+B;return Ze(cn(E,z,q),cn(E+1,z,q),U)}let v=12,g=15;for(let E=0;E<6;E++){let L=te(zi,0,1.14),U=2.918+E*.023;i.bud(L,U,.97,an);for(let V=0;V<v;V++){let G=(V+.5)/v,K=.5/v,re=null;for(let Te=0;Te<=5;Te++){let Ie=.355+.637*Te/5,$=p(E,Ie,G,-.084);if(re){gt(i,re,$,.028,.037,Te===5?s:r);let ee=Ie-.637/5;i.face(p(E,ee,G-K,-.06),p(E,Ie,G-K,-.06),p(E,Ie,G+K,-.06),p(E,ee,G+K,-.06),a)}re=$}gt(i,p(E,1,G-K,-.041),p(E,1,G+K,-.041),.04,.066,r),gt(i,p(E,1.016,G-K,-.064),p(E,1.016,G+K,-.064),.013,.014,c)}i.bud(L,U+.028,.991,ao);for(let V=0;V<v;V++){let G=V/v,K=(V+1)/v,re=Ee(u,e(.87,1.079));for(let ae=0;ae<g;ae++){let xe=.047+.953*ae/g,ge=.047+.953*(ae+1)/g,ze=p(E,xe,G),je=p(E,ge,G,.003),O=p(E,xe,K),Qe=p(E,ge,K,.003);i.face(ze,O,Qe,je,Ee(re,e(.94,1.066))),i.face(je,Qe,te(Qe,0,-.008),te(je,0,-.008),Ee(re,.63))}let Te=(G+K)*.5;if(V>0){let ae=[],xe=[];for(let je=0;je<=16;je++){let O=.079+.94*je/16;ae.push(p(E,O,G,.013)),xe.push(.005+.016*O)}ut(i,ae,xe,Ee(f,e(.96,1.12)),8,{cap:!0});let ge=ae[ae.length-1],ze=ge.clone().sub(ae[ae.length-2]).normalize();at(i,ge,de(ge,ze,.006),.024,Ee(f,1.36),9),at(i,de(ge,ze,.006),de(ge,ze,.01),.014,Ee(u,.82),9)}let Ie=p(E,1.006,G),$=p(E,1.006,K),ee=p(E,1.014,Te,-.032);i.face(Ie,$,ee,null,u)}let B=[],F=[];for(let V=0;V<=22;V++){let G=.065+.983*V/22;B.push(p(E,G,0,.039+.041*G**8)),F.push(.041+.014*Q(G*Ve)-.02*G**6)}let z=B[B.length-1];B.push(de(z,Pe(uo+lc*E,.033,.064))),F.push(.004),ut(i,B,F,fe(4344400),10,{cap:!0}),ut(i,B.map(V=>te(V,0,-.046)),F.map(V=>V*.88),u,8);for(let V of[.82,.888,.956]){let G=p(E,V,0,.102+.037*V**8);ct(i,G,.024,.032,.023,Ee(f,1.1),8,4),at(i,G,te(G,0,.061),.018,f,7,.008)}i.bud(p(E,.88,0,-.064),3.62+E*.021,.65,ei);let q=p(E,.904,0,-.084);at(i,q,te(q,0,-.099),.004,a,5),at(i,te(q,0,-.087),te(q,0,-.133),.012,l,7,.027),ct(i,te(q,0,-.145),.009,.015,.009,c,6,3)}let m=E=>te(zi,0,E);i.bud(m(1.66),3.32,.76,ao);for(let[E,L,U,B]of[[1.707,1.805,.135,.069],[1.798,1.834,.068,.099],[1.835,1.889,.094,.041],[1.875,2.061,.032,.027],[2.07,2.139,.023,.005]])at(i,m(E),m(L),U,f,18,B);ct(i,m(1.945),.063,.081,.063,fe(6910329),16,10),ct(i,m(2.046),.034,.039,.034,l,14,7);for(let E of[.61,3.61]){let L=cn(E,.438,.652);Zl.push(L),i.bud(te(L,0,.18),3.21,.77,ei),at(i,te(L,0,.148),te(L,0,.055),.004,a,5);for(let U of[-1,1])at(i,te(L,0,.065*U),te(L,0,.087*U),.036,c,10,.028);i.kind=cs,ct(i,L,.043,.071,.043,fe(16754007),12,7),i.kind=ei;for(let U=0;U<8;U++){let B=[];for(let F=0;F<=9;F++){let z=F*Ve/9;B.push(de(L,Pe(U*Ve/4,.0434*Q(z),Se(z)*.071)))}ut(i,B,.00118,l,3)}ct(i,te(L,0,-.093),.011,.009,.011,c,7,4),i.kind=an,at(i,te(L,0,-.073),te(L,0,-.157),.005,s,6,.009)}let y=E=>te(zi,-.092,E,-.056),_=-.244,x=(E,L,U)=>de(de(y(L),Pe(_,E)),Pe(_+Ve*.5,U)),w=fe(8535581),T=fe(10773302),A=fe(4598048),R=fe(10141871),b=fe(14871257),M=fe(12089383);i.bud(y(.016),2.935,.819,an);for(let E of[-.14,.14])for(let L of[-.071,.071]){let U=x(E,.023,L);Ot(i,te(U,0,.061),.016,.127,.017,w,_),Ot(i,U,.024,.018,.021,T,_)}Ot(i,y(.125),.318,.026,.179,w,_),Ot(i,y(.146),.371,.019,.211,T,_),Ot(i,y(.157),.354,.006,.193,w,_),Ot(i,x(-.039,.165,0),.214,.009,.127,A,_),i.bud(y(.157),3.516,.581,ei);function I(E,L,U){let B=F=>x(E,.171+F,L);for(let F=0;F<U.length-1;F++){let[z,q,V]=U[F],[G,K]=U[F+1];at(i,B(z),B(G),q,V,12,K,!1)}}I(-.063,-.007,[[0,.023,R],[.006,.03,R],[.023,.041,R],[.038,.039,R],[.051,.029,b],[.055,.031,R],[.061,.024,R],[.065,.003,R]]),ct(i,x(-.063,.241,-.007),.007,.007,.007,b,8,6),ut(i,[x(-.039,.193,-.006),x(-.016,.193,-.006),x(-.002,.217,-.006),x(.012,.224,-.006)],[.014,.011,.008,.007],R,9),uc.push(x(.012,.224,-.006));let D=[];for(let E=0;E<=12;E++){let L=E/12*Ve;D.push(x(-.091-.035*Q(L),.199+.019*Se(L),-.008))}ut(i,D,.0049,R,7);for(let[E,L]of[[.037,.03],[.103,-.027]]){let U=E>.074?-.01:0;at(i,x(E,.17+U,L),x(E,.174+U,L),.031,b,14),at(i,x(E,.173+U,L),x(E,.196+U,L),.013,b,14,.024),at(i,x(E,.196+U,L),x(E,.197+U,L),.0202,M,14),uc.push(x(E,.197+U,L))}return i}var Nv=6705733,Uv=[[3426593,7571521,11188828],[1781786,5269033,11253831],[1520159,5269556,11184716],[2375196,8690488,12499031],[1519902,3954982,9086533],[4014104,8618025,13940306]];function Gt(i,e,t,n,s,r,o=0,a=!1){let c=C(-t.z,0,t.x).normalize().applyAxisAngle(t.clone().normalize(),o).multiplyScalar(n),l=c.clone().cross(t).normalize(),u=de(e,t,.48),f=de(e,t,1),h=de(u,c),d=de(u,c,-1),p=i.point(e,l,Ee(s,.6),r*.78,0,0),v=de(l,c,.26/n).normalize(),g=de(l,c,-.35/n).normalize();if(i.point(h,v,s,r,-1,.5),i.point(d,g,Ee(s,.91),r,1,.5),i.point(f,l,Ee(s,1.13),r*1.12,0,1),a){i.quad(p,p+1,p+3,p+2);return}i.point(de(u,l,n*.24),l,Ee(s,1.1),r,0,.5),i.tri(p,p+1,p+4),i.tri(p+1,p+3,p+4),i.tri(p+4,p+3,p+2),i.tri(p+4,p+2,p)}function hf(i=1){let e=new At("虬枝",93e3),t=new At("树冠",Math.ceil(496e3*i)),n=it(67320),s=it(55654),r=it(11354);function o(y,_,x,w,T,A={}){let R=new Es(y),b=_>.044,M=A.segments||(b?yt(16,y.length*(_>.108?8:4)):y.length+1),I=[],D=[],E=y[0],L=A.col||fe(Nv,n(.69,1.1)),U=n.a();for(let F=0;F<=M;F++){let z=F/M,q=R.getPoint(z),V=x+(_-x)*Xt(1-z,.92),G=b?Q(z*Ve)*_*.112:0;q.addScaledVector(C(Ye(z*12,U),Ye(z*15,U+6),Ye(z*14,U-6)),G),I.push(q),D.push(V*(1+.058*Q(23*z+U)+.04*Se(13*z+U)))}let B=b&&_>.025;if(e.bud(E,w,T*(B?.46:1),Sn),ut(e,I,D,L,A.sides||(b?_>.107?25:11:5),{bark:b,flex:A.flex,root:B?F=>I[F]:void 0,time:B?(F,z)=>w+.54*T*z:void 0}),_>.115)for(let F=0;F<6;F++){let z=n(0,.39),q=n(.22,.59),V=[],G=[];for(let K=0;K<13;K++){let re=K/12,Te=z+q*re,Ie=rt(_,x,Te),$=R.getPoint(Te),ee=R.getTangent(Te),ae=C(1,0,0).cross(ee).normalize().applyAxisAngle(ee,F*1.024+Te*.95+.22*Q(Te*9+U));V.push(de($,ae,Ie*.874)),G.push(Ie*(.041+.16*Q(Ve*re)))}ut(e,V,G,Ee(L,n(.74,1.19)),6,{root:K=>V[K],time:(K,re)=>w+(.54*(z+q*re)+.038)*T})}return y[y.length-1]}function a(y,_,x){for(let w=0;w<9;w++){let T=w*2.4+_,A=_*n(1.87,3.7),R=de(y,Pe(T,A)),b=de(y,Pe(T+.22,A*.45));R.y=Mt(R.x,R.z)-.04,b.y=yt(Mt(b.x,b.z),y.y+.076),o([te(y,0,.19),b,R],_*.47,.008,x,.77,{segments:7})}}function c(y,_,x,w,T,A,R=!1,b=1,M=.62){let I=Uv[T],D=fe(R?5326386:5130536,n(.75,1.12)),E=_.y-y.y,L=te(Ze(y,_,.52),n.n(x*.23),n.n(x*.27)-.055,n.n(x*.18));o([y,L,_],Nt(x*.117,.026+.037*y.distanceTo(_)),.005,A,.47,{col:D,segments:5});let U=n.a(),B=Math.round(w*b);for(let F=0;F<B;F++){let z=F*2.39996+U,q=x*Fn((F+.45)/B)*n(.74,1.27),V=de(_,Pe(z,q,x*(n(-.24,.55)*M+.12)-q*.205)),G=Ze(L,_,n(.24,.99)),K=te(Ze(G,V,.53),n.n(.082),n.n(.11),n.n(.08)),re=A+.415+n(0,.26);e.bud(G,re,.33,Sn),ut(e,[G,K,V],[.012,.007,.002],D,4,{flex:ae=>.28*ae});let Te=V.x>4.2&&V.y>1.59&&V.z>.613;if((Te||R||T===3)&&r()<i*(Te?.79:.497)){let ae=r(.214,Te?.628:.409),xe=ae*(Te?r(.13,1.076):r(-.067,.615)),ge=z+r.n(.591),ze=de(V,Pe(ge,ae*.49,.056)),je=de(V,Pe(ge+.147,ae*.817,-xe*.298)),O=de(V,Pe(ge+.319,ae,-xe)),Qe=[V,ze,je,O];e.bud(V,re+.253,.503,Sn),ut(e,Qe,[.005,.004,.003,.001],D,3,{flex:Ne=>.237+.65*Ne});let De=Te?7:5;for(let Ne=0;Ne<3;Ne++)for(let ye=0;ye<De;ye++){let ke=(Ne+ye/De)/3,_e=Ze(Qe[Ne],Qe[Ne+1],ye/De),Le=ge+r.n(.23)+(ye%2?-1:1)*r(.72,1.462),Xe=r(.048,.12),nt=Pe(Le,Xe,r(-.043,.032)-(Te?.042:.008)),N=Je(I[0],I[2],r(.287,.864));t.bud(_e,re+.496+ke*.431,.781,Jt),Gt(t,_e,nt,Xe*r(.112,.206),N,.391+.52*ke,r.n(1.09),!0)}}let Ie=Math.round(n(4.5,7.5)*i),$=n(.73,1.145)*(R?.93+.13*Ue((V.y-3.74)/1.02):1),ee=Ue(x*1.67,.63,1.19);for(let ae=0;ae<Ie;ae++){let xe=z+ae*2.4+s.n(.49),ge=Ze(K,V,s(.37,1)),ze=ee*s(.161,.349),je=Pe(xe,ze*s(.42,1.03),ze*s(-.425,1.125)*M*1.46),O=de(ge,je),Qe=re+.25+s(0,.32),De=s(.84,1.12)*$;e.bud(ge,Qe,.38,Sn);let Ne=Pe(xe+Ve/2,.0046),ye=e.point(de(ge,Ne),bt,D,.25);e.point(de(ge,Ne,-1),bt,D,.25),e.point(O,bt,D,.54),e.tri(ye,ye+1,ye+2);let ke=R?13:10,_e=s(.79,1.18)*ee*(R?.84:Te?.788:.849)*yt(1,1.2-i*.18);for(let Le=0;Le<ke;Le++){let Xe=(Le+s(.2,.89))/ke,nt=de(ge,je,Xe),N=xe+(Le%2?-1:1)*s(.62,1.48)+.24*Q(Le),S=_e*s(.066,.145)*(1.19-Xe*.31),k=Pe(N,S*s(.7,1.12),S*s(-.5,.85)),X=Ue(.2+.53*Xe+s.n(.31)+je.y/ze*.12),ne=X<.72?Je(I[0],I[1],X/.72):Je(I[1],I[2],(X-.72)*2.8),Z=Qe+.19+.227*Xe+s(0,.452)+.19*Ye(nt.x*1.7,nt.z*1.7);t.bud(nt,Z,s(.57,.94),Jt),Gt(t,nt,k,S*s(.146,.273),Ee(ne,De),.4+Xe*.43,s.n(1.25),!R&&Le%3!==0)}}}}let l=C(-1.19,1.59,-2.6);a(l,.284,1.22);let u=o([l,C(-1.31,2.13,-2.67),C(-1.05,2.57,-2.73),C(-1.108,2.945,-2.63),C(-1.287,3.21,-2.55),C(-1.54,3.4,-2.5)],.244,.134,1.33,1.27),f=o([u,C(-1.84,3.58,-2.48),C(-2.21,3.72,-2.35),C(-2.94,3.67,-2.15),C(-3.51,3.61,-2.04),C(-3.937,3.39,-1.994)],.161,.027,2.51,.95),h=o([u,C(-1.43,3.91,-2.69),C(-1.66,4.28,-2.8),C(-1.85,4.65,-2.83),C(-1.72,4.962,-2.93)],.125,.035,2.538,1.07),d=o([C(-1.089,2.82,-2.695),C(-1.36,3.29,-3.03),C(-1.84,3.57,-3.2),C(-2.14,4.05,-3.45),C(-2.44,4.48,-3.49)],.119,.036,2.39,1.01);o([C(-1.2,3.04,-2.589),C(-1.51,3.38,-2.345),C(-1.73,3.48,-2.37),C(-2.15,3.78,-2.27),C(-2.438,3.98,-2.21)],.07,.024,2.48,.97),o([C(-2.202,3.722,-2.351),C(-2.603,3.87,-2.371),C(-3.07,4.01,-2.46),C(-3.38,4.11,-2.437)],.083,.021,2.94,.67),o([C(-1.517,4.052,-2.73),C(-1.06,4.29,-2.565),C(-.79,4.32,-2.48),C(-.55,4.54,-2.36)],.067,.02,2.982,.69),o([C(-1.068,2.692,-2.61),C(-1.51,2.9,-2.58),C(-1.714,3.374,-2.25),C(-1.98,3.588,-2.155)],.091,.022,2.32,.84);let p=[[h,[-1.8,5.403,-2.95],.642,15],[h,[-2.3,5.17,-3.2],.614,14],[h,[-1.25,5.21,-2.774],.533,10],[d,[-2.731,4.87,-3.51],.64,12],[[-1.834,4.64,-2.83],[-2.195,4.762,-2.15],.648,16],[[-1.707,4.439,-2.87],[-1.546,4.841,-2.04],.519,9],[[-1.081,4.284,-2.562],[-.787,4.912,-2.66],.671,13],[[-.631,4.429,-2.449],[-.365,4.673,-2.44],.493,10],[[-1.435,3.91,-2.69],[-.817,4.127,-3.16],.575,11],[d,[-2.651,4.48,-3.07],.686,15],[[-3.263,4.08,-2.446],[-3.183,4.175,-2.6],.7,12],[[-2.499,3.779,-2.383],[-2.85,3.899,-1.997],.632,12],[[-2.538,3.74,-2.28],[-2.32,4.137,-1.749],.608,11],[[-3.033,3.678,-2.1],[-3.5,3.778,-1.764],.665,12],[[-3.63,3.56,-2.013],[-4.016,3.7,-2.158],.558,11],[f,[-4.137,3.35,-1.97],.411,8],[[-2.145,3.71,-2.36],[-2.777,3.468,-2.002],.426,6],[d,[-1.97,4.122,-3.68],.649,11],[[-1.36,3.29,-3.03],[-1.158,3.739,-3.64],.628,11]];for(let[y,_,x,w]of p)c(Array.isArray(y)?C(...y):y,C(..._),x,w,0,3.457+n(0,.289),!0);function v(y,_,x,w,T,A,R,b=1){let M=C(y,Mt(y,_)-.08,_),I=Oi(y,_)+1.064,D=te(M,-T*.14,x*.255,.033),E=te(M,T*.24,x*.47,-.082),L=te(M,T*.59,x*.632,-.141),U=te(M,T*.88,x*.76,-.078);o([M,D,E,L,U],x*.023,.011,I,1.024),a(M,x*.031,I);for(let B=0;B<R;B++){let F=B/R,z=B*2.39996,q=w*Fn(F),V=F<.185?U:F<.54?L:F<.81?E:D,G=de(te(M,T*(1-F*.74),x*(.938-.438*F+n.n(.069)),-.14),Pe(z,q*n(.81,1.13))),K=te(Ze(V,G,.51),n.n(.139*w),n.n(.12*w),n.n(.15*w));o([V,K,Ze(K,G,.61)],x*n(.004,.011),.011,I+.961,.6),c(Ze(K,G,.49),G,w*n(.319,.547),10,A,I+1.436+n(.07,.32),!1,b,.966)}}v(5.49,2.17,3.087,1.566,.878,2,16,.627),v(-5.63,1.024,2.88,1.076,.663,1,10,.547),v(2.941,-1.98,1.984,1.074,-.27,3,13,.782),v(-3.576,-2.481,1.448,.92,.398,4,9,.86),v(-1.916,-4.29,1.72,1.12,-.426,2,8,.84),v(4.96,-2.23,1.348,.918,.27,2,8,.79);function g(y,_,x,w,T,A=5,R=Mt(y,_)){let b=C(y,R-.071,_);for(let M=0;M<A;M++){let I=M*2.411+y,D=x*n(.17,.62),E=de(b,Pe(I,D,w*n(.54,1.041)));c(b,E,x*n(.45,.73),n(4.4,7.35),T,1.34+Oi(y,_)+n(0,.432),!1,.916,.96)}}let m=[[-7.954,.29,.97,.94,4,7],[-8.715,.648,.655,.58,1,5],[-6.169,-.827,.976,.87,2,7],[-5.955,-.116,.67,.7,5,4],[-4.156,-2.619,.783,.78,4,5],[-3.06,-1.557,1.074,1,4,8],[-2.233,-1.696,.82,1.091,1,6],[-1.813,-1.032,.809,.81,4,6],[-.388,-.761,.592,.567,4,5],[.222,-.176,.428,.338,1,4],[1.462,-2.221,.583,.76,3,5],[1.81,-2.624,.879,.722,3,6],[3.45,-1.461,.832,.73,3,6],[4.181,-2.166,.71,.698,2,6],[6.104,-.36,.839,.855,1,6],[7.219,.51,.875,.788,3,6],[5.91,1.374,.518,.356,4,4],[5.115,1.37,.6,.5,2,4],[-1.997,-3.643,.773,.72,2,5],[-5.797,-2.456,.8,.632,2,4],[2.144,-3.665,.744,.94,3,5],[-4.917,-3.05,.687,.8,5,5],[-7.743,1.338,.681,.769,4,4]];for(let y of m)g(...y);return g(2.813,-1.614,.721,.74,3,6),g(3.428,-1.268,.61,.643,3,5),g(-2.937,-.859,.63,.457,4,5),g(6.812,1.077,.699,.459,1,4),c(C(-1.46,3.79,-2.65),C(-1.659,4.018,-2.21),.356,8,0,3.511,!0),c(C(-2.012,3.65,-2.421),C(-2.855,3.714,-2.947),.411,7,2,3.771,!0),c(C(-.61,4.479,-2.42),C(-.455,4.562,-2.438),.24,4,2,3.77),c(C(-1.045,2.835,-2.684),C(-1.695,3.244,-2.994),.345,9,4,3.438),[e,t]}var hc=fe(6911801),ff=[[-7.24,1.246,.67,29,0],[-6.55,1.617,.61,18,0],[-6.1,2.94,.47,11,2],[-4.78,2.166,.49,17,0],[-2.404,1.25,.42,18,3],[-1.518,.927,.473,32,0],[-.938,1.616,.43,19,1],[-1.973,1.705,.37,17,2],[-1.106,.14,.754,14,0],[.769,.24,.369,16,2],[1.35,-.592,.516,12,0],[2.815,-.713,.712,29,1],[3.135,.356,.413,24,3],[4.358,-1.712,.672,13,1],[4.48,3.274,.642,54,0],[4.921,2.88,.567,19,1],[4.81,4.161,.39,19,2],[4.35,4.2,.47,15,0],[5.41,3.574,.369,13,1],[6.163,3.395,.428,11,0],[7.621,.87,.5,21,1],[-4.681,-.54,.445,18,2],[-6.241,-2.401,.68,22,0],[-2.364,-3.926,.764,33,0],[3.208,-3.269,.512,23,2],[5.463,-1.568,.74,24,0],[-8.318,.02,.583,11,1],[-.6,-4.264,.54,28,1],[1.148,-3.833,.41,19,0],[2.318,4.69,.512,11,3]],df=ff.map(([i,e])=>C(i,Mt(i,e)+.27,e));function Fv(i,e,t,n,s,r,o,a,c,l,u){let f=Se(t),h=Q(t),d=r*n,p=Q(t+u)*s,v=-Se(t+u)*s,g=C(e.x+d*f+n*.094,e.y+n*(1-.29*r),e.z+d*h),m=C(e.x+d*f*.31+n*.043,e.y+n*.503,e.z+d*h*.31),y=C(Se(t+u),.28,-v/s*.18+Q(t+u)),_=Ee(o,.51),x=Ee(o,1.12),w=i.point(te(e,-p,0,-v),y,_,0,-1,0,a,c);i.point(te(e,p,0,v),y,_,0,1,0,a,c),y.y+=.35,i.point(te(m,-p*.68,0,-v*.68),y,o,l*.29,-1,.55,a,c),i.point(te(m,p*.68,0,v*.68),y,o,l*.29,1,.55,a,c),y.y+=.31,i.point(g,y,x,l,0,1,a,c),i.quad(w,w+1,w+3,w+2),i.tri(w+2,w+3,w+4)}function pf(i=1){let e=it(38047),t=new At("风里的草坡",Math.ceil(595e3*i)),n=it(8133),s=Math.ceil(25100*i);for(let r=0;r<s;r++){let o=e(-9.52,8.46),a=e(-5.5,5.49),c=Fi(o,a);if(c<-.037)continue;let l=Mt(o,a,c);if(l<-.035||mi(o,l+.033,a,.884))continue;let u=pi(o,a),f=Zt(o*2.11,a*2.11,3);if(u+e.n(.079)+.089*f<.038)continue;let h=Ue(.48+.67*Ye(o*.714,a*.74)+.22*Ye(o*3.18,a*3.09)),d=l>.36?0:1-le(.035,.36,l),p=le(.05,.31,u+e.n(.067)),v=le(.54,.13,c),g=e(.79,1.22)*(.202+.102*v+.058*d-.061*h+.106*f)*rt(.49,1,p),m=Je(3757867,7115077,Ue(.27+h*.52+f*.57));m.lerp(fe(11052616),le(.452,.873,f+.318*h));let y=1/Math.sqrt(i),_=1.113+Oi(o,a)+e(0,.806)+.53*f,x=e(5.76,11.87),w=C(o,l-.034,a);t.bud(w,_,e(.72,1.274),An);for(let T=0;T<x;T++){let A=e.a(),R=yt(g,.095)*e(.58,1.59),b=e(.226,1.129),M=de(w,Pe(A,e(.002,.068))),I=e(.009,.017)*y,D=n()<.062?Je(9011501,13546081,e()):Ee(m,e(.75,1.417));Fv(t,M,A,R,I,b,D,w,_+e(0,.29),R*2.044+.082,e.n(1.017))}}return t}function ls(i,e,t,n,s,r=1){let o=t.clone().sub(e),a=C(-o.z,0,o.x);a.lengthSq()<1e-5&&a.set(1,0,0),a.setLength(n);let c=i.point(de(e,a),bt,s,0,0,0);i.point(de(e,a,-1),bt,s,0,0,0),i.point(de(t,a,-.61),bt,Ee(s,1.23),r,0,1),i.point(de(t,a,.61),bt,Ee(s,1.23),r,0,1),i.quad(c,c+1,c+2,c+3),a.cross(o).setLength(n*.78),i.point(de(e,a),bt,s,0,0,0),i.point(de(e,a,-1),bt,s,0,0,0),i.point(de(t,a,-.61),bt,s,r,0,1),i.point(de(t,a,.61),bt,s,r,0,1),i.quad(c+4,c+5,c+6,c+7)}function Bs(i,e,t,n,s,r,o=0,a=!1){let[c,l]=br(n),u=[[16767384,16776957,16756518,8],[14755927,16749497,16758060,7],[16348943,16765510,16488448,7],[13064323,16761821,16751914,6],[16760704,16777204,16756516,10],[15446909,16758447,15177249,9]],[f,h,d,p]=u[r],v=e.a();for(let g=0;g<(a?3:1);g++)for(let m=0;m<p-g;m++){let y=v+(m+g*.51)*_t/(p-g),_=c.clone().multiplyScalar(Se(y)).addScaledVector(l,Q(y)),x=c.clone().multiplyScalar(-Q(y)).addScaledVector(l,Se(y)),w=s*e(.81,1.167)*(1-g*.191),T=w*(a?.29+g*.473+e.n(.19):e(-.103,.398)),A=de(de(t,_,w*.6),n,T*.32),R=de(de(t,_,w),n,T),b=de(A,n,w*.091),M=n.clone().addScaledVector(_,-T/w).normalize(),I=Ee(fe(h),e(.91,1.147)),D=i.point(t,n,fe(f),o,0,0),E=w*e(.176,.314);i.point(de(A,x,E),M,I,o,-1,.5),i.point(de(A,x,-E),M,I,o,1,.5),i.point(R,M,Ee(I,1.045),o,0,1),i.point(b,M,Ze(fe(f),I,.77),o,0,.54),i.tri(D,D+1,D+4),i.tri(D,D+4,D+2),i.tri(D+1,D+3,D+4),i.tri(D+4,D+3,D+2)}ct(i,de(t,n,s*(a?.235:.11)),s*.244,s*(a?.256:.196),s*.244,fe(d),6,3,o)}function mf(i=1){let e=new At("花信",72e3),t=it(45173);for(let[n,s,r,o,a]of ff){let c=t(3.129,4.138);for(let l=0;l<o*i;l++){let u=t.a(),f=r*t()**.642,h=n+Se(u)*f,d=s+Q(u)*f,p=Mt(h,d);if(p<.015||pi(h,d)<.025||mi(h,p+.173,d,.855))continue;let v=C(h,p-.027,d),g=t(.197,.441),m=g*1.35,y=te(v,t.n(.106),g,t.n(.126)),_=c+f*.52+t.n(.231);e.bud(v,_-.61,.77,An),ls(e,v,y,.0044,hc,m);for(let w=0;w<3;w++){let T=t(.29,.74),A=Ze(v,y,T);Gt(e,A,Pe(u+w*2.35,t(.051,.159),t(.025,.116)),t(.019,.039),Je(2507805,6854466,t()),m*T,.12)}e.bud(y,_+.109,t(.528,.946),fi);let x=C(t.n(.564),t(.56,1.21),t(-.241,.956)).normalize();Bs(e,t,y,x,t(.026,.052)*(a===0?.96:1.16),a,m)}}return e}function Tr(i,e,t,n,s,r,o,a){let c=e.a(),l=a?15:12,u=a?2:1,f=a?e(.146,.511):e(.073,.376),h=C(r,1,o).normalize(),d=i.point(t,h,Ee(s,.59),a?0:.364,0,0),p=e.n(.015);for(let v=1;v<=u;v++){let g=i.len;for(let m=0;m<=l;m++){let y=c+(_t-f)*m/l,_=v/u,x=n*_*(.955+.055*Q(y*4.5)+e.n(.034)),w=Se(y)*x,T=Q(y)*x,A=-(w*r+T*o)+_*_*(n*(a?.048:.198)+n*.067*Q(5*y)+p*.25),R=te(h,-w*.87+e.n(.062),0,-T*.87+e.n(.062)).normalize(),b=te(t,w,A,T);a&&(b.y=yt(b.y,.009));let M=i.point(b,R,Ee(s,e(.84,1.13)*(m%2?1:.932)),a?0:.393,Se(y)*_,Q(y)*_);m>0&&(v===1?i.tri(d,M,M-1):i.quad(M-1-l-1,M-l-1,M,M-1))}}}var zv=[[-3.343,5.77,1.341,.616,29,2],[.129,5.338,.874,.368,17,2],[-2.874,3.69,.872,.37,18,0],[7.53,2.851,.76,.441,31,1],[9.72,-.26,1.1,.572,34,1],[-9.923,-.159,.996,.54,28,0],[-5.137,4.91,.54,.42,9,0],[4.437,5.489,.844,.391,23,0],[3.58,-4.06,1.374,.47,25,2],[-3.387,-4.742,1.17,.38,27,1],[-8.224,2.267,.813,.622,18,0],[-10.284,-1.026,.398,.174,7,0],[1.198,-5.285,1.567,.371,25,1]];function gf(){let i=it(12892),e=new At("水莲",23e3);for(let[t,n,s,r,o,a]of zv){let c=[];for(let l=0;l<o;l++){let u=i.a(),f=i()**.541,h=t+Se(u)*f*s,d=n+Q(u)*f*r,p=i(.052,.131),v=C(h,i(.008,.024),d);Fi(h,d)>.013||c.some(g=>g.distanceTo(v)<p*.916)||(c.push(v),e.bud(te(v,0,-.072),2.66+i(0,1.76),i(.97,1.51),Sr),Tr(e,i,v,p,Je(3754524,9280581,i()),i.n(.077),i.n(.069),!0))}for(let l=0;l<Nt(a,c.length);l++){let u=c[l],f=te(u,i.n(.076),.043,i.n(.069));e.bud(te(f,0,-.109),4.053+i(0,.915),i(.84,1.288),fi),Bs(e,i,f,C(i.n(.231),1,i.n(.247)).normalize(),i(.067,.115),l===1&&i()>.69?5:4,0,!0)}}return e}var Ov=[[-5.754,2.302,.768,32],[-4.938,3.018,.727,21],[-6.875,2.223,.523,13],[-3.09,1.731,.626,12],[-8.93,-.446,.65,18],[5.926,3.37,.527,14],[7.174,2.295,.621,18],[-.858,-4.667,.912,23],[-5.086,-2.535,.635,17],[1.829,-3.21,.523,18],[5.947,-1.556,.66,18],[-2.48,.05,.79,21]];function vf(i=1){let e=new At("岸芷与蕨",84e3),t=it(84272);for(let[n,s,r,o]of Ov)for(let a=0;a<o*i;a++){let c=t.a(),l=r*t()**.624,u=n+Se(c)*l,f=s+Q(c)*l,h=Mt(u,f);if(h<-.126||mi(u,h+.12,f,.789))continue;let d=t(.286,.763)*(1-.179*l/r),p=C(u,h-.032,f),v=de(p,Pe(c,t(.048,.171),d));e.bud(p,1.911+Oi(u,f)+t(0,.819),t(.779,1.207),An),ls(e,p,v,t(.006,.012),Ee(hc,.87),.372),e.kind=Jt,Tr(e,t,v,t(.083,.186),Je(4285473,8955203,t()),t.n(.474),t.n(.479),!1)}for(let n=0;n<925*i;n++){let s=t(-9.187,8.336),r=t(-5.265,5.412),o=Mt(s,r),a=C(s,o-.031,r);if(o<.038||mi(s,o+.11,r,.869)||pi(s,r)<.137)continue;let c=1.626+Oi(s,r)+t(0,.887),l=t(.168,.41);e.bud(a,c,.901,Jt);let u=t()<.58;for(let f=0;f<t(7,13);f++){let h=f*2.316+t.n(.377),d=l*t(.38,1.053),p=Pe(h,t(.085,.251),d);Gt(e,a,p,t(.018,u?.04:.069),Je(2705691,7771186,t()),d*1.711,t.n(.361))}}for(let n=0;n<180*i;n++){let s=t(-8.971,7.754),r=t(-4.345,4.342),o=Mt(s,r);if(o<.061||pi(s,r)<.268||mi(s,o+.12,r,.94))continue;let a=C(s,o-.04,r);for(let c=0;c<5;c++){let l=c*2.332+n,u=t(.197,.423),f=de(a,Pe(l,u,u*t(.51,1.37))),h=te(Ze(a,f,.5),0,u*.436);e.bud(a,t(2.091,3.311),1.147,An),ls(e,a,h,.005,hc,.271),ls(e,h,f,.003,hc,.418),e.kind=Jt;for(let d=0;d<11;d++){let p=.276+d*.0634,v=p<.5?Ze(a,h,2*p):Ze(h,f,2*p-1),g=u*(.29-p*.211);for(let m of[-1,1])Gt(e,v,Pe(l+m*1.025,g,.026),.014,Je(3692074,9615683,p*.798),p*.39,0,!0)}}}return e}function xf(i,e){let t=document.createElement("div");t.className="glass popover",t.hidden=!0;let n=document.createElement("div");n.id="lakeChoices",n.setAttribute("role","listbox"),t.append(n),document.body.append(t);let s=null,r=[],o=-1,a;function c(){if(!s)return;let p=s.anchor.getBoundingClientRect(),v=i.getBoundingClientRect(),g=10,m=t.offsetWidth,y=t.offsetHeight,_=v.right+m+g+11<=innerWidth;t.classList.toggle("overlay",!_);let x=p.top+p.height/2,w=Math.max(g,Math.min(_?v.right+10:p.right+7-m,innerWidth-m-g)),T=_?y/2:r[s.selected].offsetTop+r[s.selected].offsetHeight/2-n.scrollTop,A=!_&&y+g<v.bottom?v.bottom:innerHeight-g,R=Math.max(g,Math.min(x-T,A-y));t.style.left=Math.round(w)+"px",t.style.top=Math.round(R)+"px",t.style.transformOrigin=(_?"0px":Math.round(p.left+p.width/2-w)+"px")+" "+Math.round(x-R)+"px"}function l(p=!1){if(!s)return;let{anchor:v}=s;s=null,o=-1,cancelAnimationFrame(a),v.setAttribute("aria-expanded","false"),v.removeAttribute("aria-activedescendant"),t.hidden=!0,r=[],n.replaceChildren(),p?v.focus({preventScroll:!0}):document.activeElement===v&&v.blur(),e()}function u(p,v){if(!s)return;o>=0&&r[o].classList.remove("marked"),o=(p+r.length)%r.length;let g=r[o];if(v){g.classList.add("marked");let m=g.offsetTop;m<n.scrollTop&&(n.scrollTop=m),m+g.offsetHeight>n.scrollTop+n.clientHeight&&(n.scrollTop=m+g.offsetHeight-n.clientHeight)}s.anchor.setAttribute("aria-activedescendant",g.id),e()}function f(p,v){if(!s)return;let{choose:g,items:m,selected:y}=s;l(v),p!==y&&g(m[p][0])}function h(p,v,g,m,y){if(s?.anchor===p){l(y);return}l();let _=Math.max(0,g.findIndex(([T])=>String(T)===p.dataset.value));s={anchor:p,selected:_,items:g,choose:m},n.setAttribute("aria-label",v),p.setAttribute("aria-expanded","true"),r=g.map(([T,A],R)=>{let b=document.createElement("div");return b.setAttribute("role","option"),b.id="choice-"+R,b.dataset.value=T,b.setAttribute("aria-selected",String(R===_)),b.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3.6 10.5 4.2 4.3L16.6 5"/></svg>',b.append(document.createTextNode(A)),b.addEventListener("click",()=>f(R,!1)),b.addEventListener("pointermove",M=>{M.pointerType==="mouse"&&R!==o&&u(R,!1)}),n.append(b),b}),t.hidden=!1,n.scrollTop=0,u(_,!0),y||r[_].classList.remove("marked"),c();let x=performance.now()+430;function w(){c(),s&&performance.now()<x&&(a=requestAnimationFrame(w))}a=requestAnimationFrame(w)}function d(p,v,g,m){let y=document.createElement("button");return y.type="button",y.className="choice",y.dataset.pref=v,y.setAttribute("role","combobox"),y.setAttribute("aria-label",p),y.setAttribute("aria-haspopup","listbox"),y.setAttribute("aria-expanded","false"),y.setAttribute("aria-controls",n.id),y.innerHTML='<span></span><svg viewBox="0 0 14 18" aria-hidden="true"><path d="m3.3 6.3 3.7-3.6 3.7 3.6M3.3 11.7l3.7 3.6 3.7-3.6"/></svg>',y.addEventListener("click",_=>h(y,p,g,m,_.detail===0)),y.addEventListener("keydown",_=>{!s&&["ArrowDown","ArrowUp","Home","End"].includes(_.key)&&(_.preventDefault(),_.stopPropagation(),h(y,p,g,m,!0),(_.key==="Home"||_.key==="End")&&u(_.key==="Home"?0:g.length-1,!0))}),y}return document.addEventListener("keydown",p=>{if(!(!s||p.metaKey||p.ctrlKey)){if(p.key==="Tab"){l(!0);return}switch(p.stopPropagation(),p.preventDefault(),p.key){case"Escape":l(!0);break;case"Enter":case" ":p.repeat||f(o,!0);break;case"ArrowUp":case"ArrowLeft":u(o-1,!0);break;case"ArrowDown":case"ArrowRight":u(o+1,!0);break;case"Home":u(0,!0);break;case"End":u(r.length-1,!0);break;default:{let v=s.items.findIndex(([,g])=>g.startsWith(p.key));v>=0&&u(v,!0)}}}},!0),document.addEventListener("pointerdown",p=>{!s||t.contains(p.target)||s.anchor.contains(p.target)||(l(),p.target.tagName==="CANVAS"&&(p.preventDefault(),p.stopPropagation()))},!0),n.addEventListener("pointerdown",e),n.addEventListener("pointermove",e),n.addEventListener("scroll",e,{passive:!0}),i.addEventListener("scroll",()=>{if(!s)return;let p=i.getBoundingClientRect(),v=s.anchor.getBoundingClientRect();v.bottom<=p.top||v.top>=p.bottom?l():c()},{passive:!0}),window.addEventListener("resize",c),window.addEventListener("blur",()=>l()),{control:d,close:l,get open(){return!!s}}}var Ar={boats:4,pairs:5,fish:24},fc={boats:1,pairs:2,fish:9,boatMode:"roam",duckMode:"together",fishMode:"follow",interval:0,monks:!1,monkMode:"wander",cranes:"rare",meeting:"rare"},Jl={boatMode:[["roam","巡游"],["slow","缓行"],["moor","停泊"]],duckMode:[["together","相随"],["dive","觅食"],["circle","嬉水"]],fishMode:[["follow","点水聚拢"],["shoal","成群"],["free","自在游"]],monkMode:[["wander","随性漫游"],["tea","亭中品茶"],["watch","临水观景"]],cranes:[["rare","偶尔"],["often","常见"],["off","关闭"]],meeting:[["rare","偶遇"],["often","常见"],["off","关闭"]],interval:[[0,"手动"],[15,"15 秒"],[30,"30 秒"],[60,"1 分钟"],[180,"3 分钟"],[300,"5 分钟"],[900,"15 分钟"]]};function yf(i,e){return i in Ar?Math.max(0,Math.min(Ar[i],Math.round(+e||0))):i==="monks"?e===!0:Jl[i]?.find(([t])=>String(t)===String(e))?.[0]??fc[i]}var _f="yunting.landscapes.2";function bf(){let i;try{i=JSON.parse(localStorage.getItem(_f))}catch{}let e=[!1,!0].map((n,s)=>{let r={...fc,pairs:n?2:1};for(let o in fc)i?.[s]?.[o]!=null&&(r[o]=yf(o,i[s][o]));return r});function t(n,s,r){if(!Object.hasOwn(fc,s))return;let o=e[+n];o[s]=yf(s,r);try{localStorage.setItem(_f,JSON.stringify(e))}catch{}}return{set:t,get:n=>e[+n]}}function Mf(i,e){let t=null,n={boats:"游船",pairs:"鸳鸯",fish:"锦鲤"},s={boats:"艘",pairs:"对",fish:"尾"},r={boatMode:"游船活动",duckMode:"鸳鸯活动",fishMode:"锦鲤活动",monkMode:"一僧一道活动",cranes:"鹤群飞过频率",meeting:"断桥相会频率",interval:"自动轮换间隔"},o=[];function a(g,m="",y=""){let _=document.createElement(g);return _.className=m,_.textContent=y,_}function c(g,m,y,_=""){let x=a("button",_,m);return x.setAttribute("aria-label",g),x.title=g,x.addEventListener("click",y),x}let l=xf(i,e.activity);function u(g){let m=l.control(r[g],g,Jl[g],y=>f(g,y));return o.push(y=>{let _=Jl[g].find(([x])=>x===y[g])[1];m.dataset.value=y[g],m.firstElementChild.textContent=_}),m}function f(g,m){e.change(g,m),h()}function h(){for(let g of o)g(e.prefs())}function d(g,m=""){let y=a("div","setting "+m);return y.append(a("span","settingName",g)),i.append(y),y}function p(g,m){let y=d(n[g]),_=a("div","stepper"),x=c("减少"+n[g],"−",()=>f(g,e.prefs()[g]-1)),w=c("增加"+n[g],"+",()=>f(g,e.prefs()[g]+1)),T=a("output");T.dataset.count=g,T.setAttribute("aria-live","polite"),x.dataset.minus=g,w.dataset.plus=g,_.append(x,T,w);let A=u(m);y.append(_,A),o.push(R=>{T.textContent=R[g]+" "+s[g],x.disabled=R[g]<=0,w.disabled=R[g]>=Ar[g],A.disabled=!R[g]})}function v(g){if(g===t){h();return}l.close(),t=g,i.replaceChildren(),o.length=0;let m=a("header","settingHeader");m.append(a("b","",t?"西湖断桥":"湖心亭"));let y=c("收起设置","×",e.dismiss,"dismiss");if(m.append(y),i.append(m),d(t?"自动轮换天气":"自动轮换时段","timing").append(u("interval")),i.append(a("div","ruler")),p("boats","boatMode"),p("pairs","duckMode"),p("fish","fishMode"),i.append(a("div","ruler")),!t){let w=d("一僧一道","cameo"),T=c("一僧一道","",()=>f("monks",!e.prefs().monks),"switch");T.id="monks",T.setAttribute("role","switch");let A=u("monkMode");w.append(T,A),o.push(R=>{T.setAttribute("aria-checked",String(R.monks)),A.disabled=!R.monks})}let _=d(t?"断桥相会":"仙鹤过境","cameo"),x=c(t?"即刻看相会":"唤来鹤群",t?"看相会":"唤鹤",()=>{e.cue(),e.dismiss()},"playEvent");x.id="encounter",_.append(x,u(t?"meeting":"cranes")),i.scrollTop=0,h()}return v.picker=l,v}var Sf={yaw:-.886,pitch:.2858,r:22,focus:[-1.467,1.476,0]},gi=C(73.113,13.608,-204.433),wf=.68786,Tf=C(.77454789,0,-.63251527),Af=C(.63251527,0,.77454789),dc=C(1.0133,.4563,-.1951).normalize(),Bv=1.145,Bt=-8.46,kt=10.36,ks=1.425,ho=1.283,Bi=12,pc=13,ki=14,$l=15,Er=1.099,Cr=[[-4.295,-Er,1.54],[-4.295,Er,1.41],[4.271,-Er,1.491],[4.271,Er,1.329]],ln=class extends At{constructor(e,t){super(e,t,!0,512)}};function Qt(i){return .676+.934*Yt(-(((i-.21)/(i<.21?3.923:4.516))**2))}var kv=i=>.021+ho*Math.sqrt(yt(0,1-(i/ks)**2));function On(i,e=1){if(i<=Bt){let t=Bt-i;return 1.36+(e>0?4.669:8.11)*(1-Yt(-t*.611))+(.23*Q(.93*i)+.379*Ye(i*.967,e*3.42))*le(0,2,t)}return i>=kt?1.172+le(0,.78,i-kt)*(1.857+.207*e+.151*Ye(i*.36,3.48*e)):Bv}function gn(i,e,t=On(i,Math.sign(e))){let n=t-Ke(e);if(i<Bt)return n<-.3?-.45:-.213+(.683+le(1.087,2.367,Ke(e))*(.116+.437*Zt(i*.713,e*.76)+.182*Ye(i*2.14,e*2.089))+.213)*le(-.22,1.031,n);if(i>kt){if(n<-.15)return-.32;let s=le(1.025,1.527,Ke(e)),r=.15+.234*Ye(i*.84,e*.87)+.048*Zt(i*3,e*3,3);return .615+s*r*le(.11,.586,n)}return n>-.02?Qt(i):-.394}function mc(i,e){return i>-1.428&&i<1.428?Math.max(-Ke(i-1.428),-Ke(i+1.428)):On(i,Math.sign(e))-Ke(e)}function Ef(i,e,t){return Ke(i)<1.23&&Ke(e)<1.198&&t<kv(i)-.13?.07:i<-31.5?1.04+le(-31,-49,i):i>62.7?1.18+le(62.7,79,i):gn(i,e)}var Vv=`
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
`,Hv=`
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
`;function Gv(i,e){let t=fe(16378053),n=fe([14980150,15185210,13343107,14206124,13013375,7565942,16738611,11896646,15189651][e%9]);i.bud(C(),0,0,e);let s=[[.52,.022,.021,.006],[.479,.064,.056,.011],[.411,.09,.074,.008],[.313,.112,.086,.004],[.232,.12,.093,0],[.148,.124,.098,0],[.043,.112,.093,0],[-.073,.094,.076,-.002],[-.169,.066,.063,.002],[-.244,.051,.05,.005],[-.317,.034,.038,.01],[-.4,.025,.033,.009]],r=16;for(let o=0;o<s.length;o++){let[a,c,l,u]=s[o],f=i.len;for(let h=0;h<r;h++){let d=h*_t/r,p=C(Se(d)*c,u+Q(d)*l,a);if(i.point(p,C(Se(d),Q(d),o<2?.36:0).normalize(),t,0,h/r,o/s.length),o){let v=f+h,g=f+(h+1)%r;i.quad(v-r,v,g,g-r)}}}for(let o of[-1,1]){ct(i,C(.073*o,.041,.403),.016,.012,.015,fe(2761754),7,4),ct(i,C(.077*o,.048,.408),.007,.006,.006,fe(15848854),6,3),ut(i,[C(.04*o,-.008,.49),C(.083*o,-.02,.509),C(.108*o,-.036,.456)],[.004,.0025,.001],n,4);let a=null,c=C(0,.002,-.285);for(let l=0;l<=12;l++){let u=l/12,f=C(o*(.204*u-.034*u*u),.016*Q(u*Ve),-.554-.136*u+.028*Q(u*_t));a&&i.face(c,a,f,null,Ee(n,l%2?.91:.75)),a=f}for(let l of[0,.293]){let u=l===0?1:.587,f=C(o*.069,-.019,.214-l),h=null;for(let d=0;d<=10;d++){let p=d/10,v=te(f,u*o*(.108+.119*Q(Ve*p)),-u*(.047+.036*Se(Ve*p)),u*(-.157-.125*Se(Ve*p)));h&&i.face(f,h,v,null,Ee(n,d%2?.864:1.02)),h=v}}}i.face(C(0,.075,.16),C(.006,.14,.072),C(.023,.093,-.23),C(0,.037,-.253),n)}function Cf(i){let e=new ts,t=Array.from({length:Ar.fish},()=>new mt),n=t.map(()=>new mt),s={uSwim:{value:t},uLife:{value:n},uNoise:i.uNoise,uNight:i.uNight,uTime:i.uTime},r=new vt({vertexShader:Vv,fragmentShader:Hv,uniforms:s,side:Rt}),o=new At("锦鲤",9200,!1),a=[0];for(let m=0;m<Ar.fish;m++)Gv(o,m),a.push(o.ni);let c=o.finish(r);e.add(c);let l={time:-100,x:0,z:0,scale:1};function u(m,y){l.time=i.uTime.value,l.x=m.x,l.z=m.z,l.scale=Ue(y/33,.673,1.97)}let f=9,h="follow",d=!0;function p(m){(f!==m.fish||h!==m.fishMode)&&(d=!0,l.time=-100),f=m.fish,h=m.fishMode,c.geometry.setDrawRange(0,a[f])}function v(){if(d=!1,!f)return!1;let m=i.uWest.value>0,y=m?mc:Fi,_=i.uTime.value,x=_-l.time,w=le(3.36,5.12,i.uGrow.value),T=h==="shoal",A=h==="follow",R=m?[[-3.56,5.176,2.18,.879],[2.61,-4.61,3.48,1.26],[3.739,5.226,2.159,1.431],[-6.63,-6.567,1.761,1.056]]:[[-.617,4.69,1.263,.498],[1.47,-6.438,2.17,.529],[-6.128,5.476,1.374,.53],[6.578,4.841,1.742,.574]];for(let b=0;b<f;b++){let q=function(ee){let ae=(_+ee)*z+F,xe=T?Math.sqrt(b)*.225:.104,ge=I+Se(ae)*E+xe*Se(2.4*b+ae*.84),ze=D+L*Q(ae*1.023+.181*Q(ae))+xe*Q(2.4*b+ae*.84),je=-.087-.044*(1+Q(ae*.871+3.425*b));return C(ge,je,ze)},V=function(ee){let ae=U+ee,xe=l.scale,ge=b*2.3999+(b%2?1:-1)*(.546*ae+.39*Q(.941*ae)),ze=(.27+.154*Math.sqrt(b)+1.046*(1-le(-.1,2,ae))+2.18*le(5,8.5,ae))*xe;return C(l.x+Se(ge)*ze,-.093-.081*(1+Q(.992*ae+b)),l.z+Q(ge)*ze*.796)},M=T?0:Math.floor(b/5)%R.length,[I,D,E,L]=R[M],U=x-.108*(b%11),B=(m?.471:.416)*(.793+.348*(.5+.5*Se(1.681*b))),F=T?.029*b:b*2.396,z=T?.348:.26+.159*(.5+.5*Q(b*4.714)),G=A&&b<12&&U>.366&&U<7.65,K=G?V:q,re=K(0),Te=K(.079).sub(re),Ie=Math.atan2(Te.x,Te.z),$=.69+.221*Q(b+_*.66);A&&b<12&&(G?$=le(.365,1.11,U)*(1-le(6.283,7.65,U)):$*=U<1?1-le(0,.366,U):le(7.65,8.561,U)),$*=1-le(-.611,-.021,y(re.x,re.z)),m&&($*=1-i.uCover.value*(G?.243:.622)),t[b].set(re.x,re.y,re.z,Ie),n[b].set(B*(G?Ue(l.scale,1,1.42):1),$*w,4.49+.76*Q(b*1.341),.048*Q(.749*_+2.33*b))}return w>.001}function g(){l.time=-100,d=!0}return{stage:e,update:v,call:u,reset:g,configure:p,get dirty(){return d}}}var fo=`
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
`;var Kl=`uniform vec4 uTrails[14];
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
`;var Rf=`uniform sampler2D uNoise;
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
`;var Pf=`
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
`;var If=`uniform sampler2D uMirror,uNoise,uWaves,uShoal;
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
`;var Lf=`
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
`;var Df=`uniform sampler2D uMirror,uNoise,uWaves,uLand,uShoal;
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
`;var Nf=`#ifdef TEMPORAL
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
`;var Uf=`uniform sampler2D uFrame,uFrom;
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
`;var Ff=`uniform sampler2D uImage;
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
`;function zf(){let i=new At("镜前的芦岸",89e3),e=it(97413),t=r=>9.46+Zt(r*.66,7)*.856-.79*le(2,7.2,Ke(r))+.17*Q(2.47*r),n=(r,o)=>-.32+le(-.48,1.07,o-t(r))*(.94+.37*Zt(r,2*o,3))+.128*Ye(r*3.17,o*2.46);i.bud(bt,0,0,Mr);for(let r=0;r<=43;r++)for(let o=0;o<=175;o++){let a=o*.16-14,c=r*.16+7.27,l=C(a,n(a,c),c),u=i.point(l,bt,Je(1583384,3559460,e()),0,0,1);r&&o&&i.quad(u-177,u-1,u,u-176)}for(let[r,o,a,c,l]of[[-5.984,9.106,.32,.51,.59],[-5.37,9.746,.168,.433,.427],[4.173,9.531,.117,.642,.357],[5.018,9.338,.18,.67,.52],[.063,10.15,.11,.579,.48],[-7.17,9.255,.12,.521,.541]])Ui(i,e,C(r,a,o),c,l,c*.77,e.n(),12627093,8,{bank:!0});function s(r,o,a,c){for(let l=0;l<a;l++){let u=l*2.41+e.n(.41),f=o*e(.43,1.144),h=e(.29,.91)*o,d=de(r,Pe(u,h,f)),p=de(r,Pe(u-.163,h*.29,f*.54)),v=fe(3353369,e(.72,1.32));i.bud(r,0,0,Sn),ut(i,[r,p,d],[.028,.018,.005],v,5);for(let g=0;g<7;g++){let m=u+g*2.39,y=Ze(p,d,.137*(g+1)),_=de(y,Pe(m,e(.056,.314),e(.074,.294)));i.bud(r,0,0,Sn),ut(i,[y,_],[.009,.003],v,3),i.kind=Jt;for(let x=0;x<9;x++){let w=m+x*2.42,T=e(.113,.241),A=Ze(y,_,(x+.86)/9),R=Ee(Je(1651482,5271850,e()),c*e(.67,1.21));Gt(i,A,Pe(w,T,e(-.084,.123)),T*.243,R,.96,e.n(.96),!0)}}}}for(let[r,o,a,c,l]of[[-7.563,9.29,1.04,14,1.32],[-6.883,9.602,.98,9,1.76],[-8.027,9.38,1.36,10,.77],[-7.114,10.261,.796,11,.74],[7.66,9.311,2.162,12,.673],[7.061,9.419,1.305,12,.914],[6.562,10.14,1.02,10,.741],[4.265,9.789,.727,10,1.03],[5.431,9.281,.619,8,.96],[-4.694,10.181,.797,6,.87]])s(C(r,n(r,o),o),a,c,l);for(let r=0;r<1756;r++){let o=e(-11,11),a=t(o)+e(-.12,2.31),c=C(o,n(o,a)-.074,a),l=e()<.051?e(1.5,2.21):e(.67,1.17),u=Ee(Je(1385489,4741411,e()),l),f=e(.121,.536);i.bud(c,0,0,Jt);for(let h=0;h<8;h++){let d=h*2.27+o;Gt(i,c,Pe(d,f*e(.42,1.008),f*e(.38,1.18)),f*e(.077,.27),Ee(u,e(.76,1.32)),.75,e.n(.53),!0)}}return i}var Of=`uniform sampler2D uImage;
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
`;var Rr=fo+gc,$e=i=>({value:i}),po=`
 varying vec2 vUv;
 void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
`,Bf=`
 uniform mat3 uRay;
 varying vec3 vDir;
 varying vec2 vUv;
 void main(){
  vUv=position.xy*.5+.5;
  vDir=uRay*vec3(position.xy,1.);
  gl_Position=vec4(position.xy,1.,1.);
 }
`;function Xn(i,e=!1,t=0){return new Ln(1,1,{type:i,samples:t,depthBuffer:e,minFilter:Kt,magFilter:Kt})}function kf(i,e,t){let n=new rc({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});n.info.autoReset=!1,n.autoClear=!0,n.setClearColor(0,0);let r=n.extensions.has("EXT_color_buffer_float")?li:bn,o=t.samples??0,a=o===0,c=[[.0625,-.1875],[-.0625,.1875],[.3125,.0625],[-.1875,-.3125],[-.3125,-.0625],[.1875,.3125],[.384,-.378],[-.384,.378]],l=[Xn(r),Xn(r)],u=0,f=Xn(r,!0,o),h=Xn(r,!0),d=Xn(bn,!0),p=Xn(r),v=Xn(r),g=Xn(r),m=Xn(r),y=Xn(r,!0),_=Xn(r),x=new ts,w=new ts,T=x,A=!1,R,b=new dn(19.92,1,.16,220),M=b.clone(),I=t.mobile?2048:3072,D=new Rs(-11,11,10,-10,1,46),E=new Ln(I,I,{depthBuffer:!0,type:bn,format:Qr});E.depthTexture=new As(I,I,ci),E.depthTexture.compareFunction=so,E.depthTexture.minFilter=Kt,E.depthTexture.magFilter=Kt;let L={uJoints:$e(null),uFlow:$e(0),uMooring:$e(0),uWest:$e(0),uWeather:$e(new pt),uCover:$e(0),uVessel:$e(new mt(0,0,0,0)),uFleet:$e(Array.from({length:4},()=>new mt(0,0,0,0))),uBobs:$e(Array.from({length:4},()=>new mt)),uRowing:$e(0),uTrails:$e(Array.from({length:14},()=>new mt(0,0,0,0))),uLights:$e(Cr.map(([Me,pe,Fe])=>C(Me,Qt(Me)+.863*Fe,pe))),uSun:$e(C(1.034,1.188,-.638).normalize()),uTime:$e(0),uNight:$e(0),uAutumn:$e(0),uAutumnRoot:$e(C(-1.7,4.51,-2.122)),uPlanted:$e(new Float32Array(6)),uHistory:$e(l[1].texture),uPrevious:$e(new Ct),uOrigin:$e(b.position),uSample:$e(new pt),uHistoryMix:$e(0),uStationary:$e(0),uReflecting:$e(0),uFarGlow:$e(m.texture),uGrow:$e(8),uFade:$e(1),uTouch:$e(new mt(0,0,0,-90)),uShoal:$e(d.texture),uBank:$e(new j(0,1,1)),uBankImage:$e(_.texture),uSunMap:$e(E.depthTexture),uSunMatrix:$e(new Ct),uPixel:$e(.984/I),uLand:$e(e),uLamp:$e(lf),uNoise:$e(sf()),uWaves:$e(rf()),uMirror:$e(h.texture),uRay:$e(new lt),uRings:$e(Array.from({length:6},()=>new mt(0,0,-90,0))),uMagnify:$e(1),uTexel:$e(new pt),uScene:$e(f.texture),uGlow:$e(v.texture)},U=C(.8693,.4099,-.2763).normalize(),B=-1,F=Cf(L);D.position.copy(L.uSun.value).multiplyScalar(23),D.lookAt(0,0,0),D.updateMatrixWorld(),L.uSunMatrix.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse);let z=new vt({uniforms:L,vertexShader:Rr,fragmentShader:vi+vc,side:Rt}),q=new vt({defines:{ISLAND_SOIL:1},precision:"highp",uniforms:L,vertexShader:Rr,fragmentShader:vi+vc,side:Rt}),V=new vt({uniforms:L,vertexShader:Rr,fragmentShader:vi+Rf,side:Rt}),G=new vt({precision:"highp",uniforms:L,vertexShader:Rr,fragmentShader:vi+Pf,side:Rt}),K=new vt({uniforms:L,vertexShader:Rr,fragmentShader:"centroid varying vec3 vPos;varying float vLife;void main(){if(vPos.y<0.||vLife<.24)discard;gl_FragColor=vec4(1.);}",colorWrite:!1,side:Rt}),re;function Te(){return re||(re=zf().finish(new vt({uniforms:L,defines:{BANK:1},vertexShader:Rr,fragmentShader:vi+vc,side:Rt}))),re}let Ie=new Ii(2,2);function $(Me,pe,Fe=L,H=!1){let me=new qt(Ie,new vt({vertexShader:Me,fragmentShader:pe,uniforms:Fe,depthTest:H,depthWrite:!1}));return me.frustumCulled=!1,me}let ee=$(Bf,vi+Kl+Df.replace("#include <yunting_horizon>",Lf),L,!0);ee.renderOrder=45,ee.name="云影",x.add(ee),R=ee;let ae=$(Bf,vi+Kl+fo+If,L,!0);ae.name="西湖",ae.renderOrder=45,w.add(ae),b.layers.enable(2);let xe=new Rs(-1,1,1,-1,0,1),ge=$(po,Nf);a&&(ge.material.defines.TEMPORAL=1);let ze=Xn(bn),je=$(po,"uniform sampler2D image; varying vec2 vUv;void main(){gl_FragColor=texture2D(image,vUv);}",{image:$e(null)}),O=-1,Qe=$(po,Uf,{uFrame:$e(null),uStep:L.uTexel,uSharpen:$e(.214),uFrom:$e(ze.texture),uBlend:$e(1)}),De=$(po,Ff,{uImage:$e(y.texture),uRadius:$e(new pt),uBankOpacity:$e(1)}),Ne=$(po,Of,{uImage:$e(null),uAxis:$e(new pt),uThreshold:$e(1)}),ye=0,ke=-50,_e=0,Le=0,Xe=-100,nt=-100,N=-100,S=-9,k=-9,X=-10,ne=0,Z=new Ct;function Ce(Me){let pe=1-le(.497,1.605,b.aspect),Fe=.295-.242*le(16.8,34.72,Me),H=Math.max(.314,Math.min(.816,wf/b.aspect*(1-pe*.203))),me=A?H:Math.max(.156,Math.min(.769,.3117*(1-Fe*pe)/b.aspect)),we=360/Math.PI*Math.atan(me);if(b.fov===we)return;if(b.fov=we,A){b.updateProjectionMatrix();return}let Re=(.781*me*35.25-.76)/(.31+.781*me*.95),ve=Ue((35.16-.95*Re)/26.4*me*b.aspect/.3117,.418,1.161);ne=Re-9.195,L.uBank.value.set(ne,ve,1+.081*pe),b.updateProjectionMatrix()}function ue(Me,pe,Fe){if(_e=Math.max(1,Math.round(Me*Fe)),Le=Math.max(1,Math.round(pe*Fe)),Xe=N=X=nt=-100,ye=0,b.aspect=Me/pe,b.fov=-1,Ce(35),n.setSize(_e,Le,!1),L.uTexel.value.set(1/_e,1/Le),f.setSize(_e,Le),a)for(let we of l)we.setSize(_e,Le);let H=t.mobile?.47:.641;h.setSize(Math.ceil(_e*H),Math.ceil(Le*H)),d.setSize(Math.ceil(_e*.722),Math.ceil(Le*.722)),p.setSize(Math.max(1,_e>>2),Math.max(1,Le>>2)),v.setSize(p.width,p.height),g.setSize(Math.max(1,_e>>4),Math.max(1,Le>>4)),m.setSize(g.width,g.height),y.setSize(Math.ceil(_e*.445),Math.ceil(Le*.445)),_.setSize(y.width,y.height);let me=Math.max(4.85,Math.min(_e/1300,Le/710)*5.4);De.material.uniforms.uRadius.value.set(me/_e,me/Le)}function W(Me){let pe=b.position.distanceTo(Me);b.aspect<1.605&&Ce(pe),b.lookAt(Me),b.updateMatrixWorld();let Fe=b.matrixWorld.elements,H=Math.tan(b.fov*Math.PI/360),me=H*b.aspect;L.uRay.value.set(Fe[0]*me,Fe[4]*H,-Fe[8],Fe[1]*me,Fe[5]*H,-Fe[9],Fe[2]*me,Fe[6]*H,-Fe[10]),L.uMagnify.value=.17561/H;let we=Math.abs(Math.atan2(Fe[8],Fe[10])),Re=Math.asin(Fe[9]);L.uBank.value.x=ne+Math.max(0,pe-35)*.959;let ve=le(.217,.298,Re)*(1-le(.54,.765,Re))*(1-le(.18,.61,we))*le(26,32,pe)*(1-le(40.65,46.1,pe));De.material.uniforms.uBankOpacity.value=A?0:ve,M.copy(b),M.layers.disable(3),M.position.y*=-1,M.up.set(0,-1,0),M.lookAt(Me.x,-Me.y,Me.z),M.updateMatrixWorld()}function oe(Me,pe=z,Fe=x){let H=Me.finish(pe),me={树冠:2,风里的草坡:5,岸芷与蕨:4,花信:3,六角攒尖亭:1,虬枝:7,水莲:0,山骨与石阶:8,汀岸:9};return H.renderOrder=me[H.name]||0,Fe.add(H),H}function ce(Me,pe=V){return oe(Me,pe,w)}function be(Me,pe=!1){pe&&a&&ye>0?(ze.setSize(_e,Le),je.material.uniforms.image.value=l[1-u].texture,n.setRenderTarget(ze),n.render(je,xe),n.setRenderTarget(null),O=0):O=-1,A=Me,B=-1,T=A?w:x,R=A?ae:ee,L.uWest.value=+A,A?(L.uSun.value.copy(dc),D.left=-13.5,D.right=13.5,D.top=14.5,D.bottom=-14.5,D.far=146,D.position.copy(dc).multiplyScalar(74).add(C(4.3,0,0)),D.lookAt(4.3,0,0),b.near=.083,b.far=695):(L.uSun.value.set(1.034,1.188,-.638).normalize(),D.left=-11,D.right=11,D.top=10,D.bottom=-10,D.far=46,D.position.copy(L.uSun.value).multiplyScalar(23),D.lookAt(0,0,0),b.near=.16,b.far=220),D.updateProjectionMatrix(),D.updateMatrixWorld(),L.uSunMatrix.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),b.fov=-1,Ce(A?22:35),Xe=X=N=nt=-100,ke=-10,ye=0}function We(){n.info.reset();let Me=L.uGrow.value,pe=L.uTime.value,Fe=L.uWeather.value.y;A&&Math.abs(B-Fe)>1e-5&&(B=Fe,L.uSun.value.copy(dc).lerp(U,Fe).normalize(),D.position.copy(L.uSun.value).multiplyScalar(74),D.position.x+=4.3,D.lookAt(4.3,0,0),D.updateMatrixWorld(),L.uSunMatrix.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X=-100);let H=!Z.equals(b.matrixWorld),me=H||ye===0||Math.abs(L.uNight.value-S)>.016||pe<Xe;Z.copy(b.matrixWorld);let we=Me<7.23||Me<ke;if(R.visible=!1,(ye===0||Me<ke||we&&Math.abs(Me-ke)>.081||Math.abs(pe-X)>.254)&&(T.overrideMaterial=K,n.setRenderTarget(E),n.render(T,D),T.overrideMaterial=null,ke=Me,X=pe),(me||Math.abs(pe-Xe)>.089||Math.abs(k-Me)>.057)&&(L.uReflecting.value=1,n.setRenderTarget(h),n.render(T,M),L.uReflecting.value=0,Xe=pe,k=Me,S=L.uNight.value),(F.dirty||me||Math.abs(pe-nt)>.041||Me<5.68)&&(n.setRenderTarget(d),F.update()?n.render(F.stage,b):n.clear(),nt=pe),R.visible=!0,a){let[ve,he]=c[ye%8];b.projectionMatrix.elements[8]=2*ve/_e,b.projectionMatrix.elements[9]=2*he/Le,L.uSample.value.set(ve/_e,he/Le)}n.setRenderTarget(f),n.render(T,b),a&&(b.projectionMatrix.elements[8]=0,b.projectionMatrix.elements[9]=0);let Re=Ne.material.uniforms;if(Re.uAxis.value.set(1/p.width,0),Re.uImage.value=f.texture,Re.uThreshold.value=1,n.setRenderTarget(p),n.render(Ne,xe),Re.uAxis.value.set(0,1/p.height),Re.uImage.value=p.texture,Re.uThreshold.value=0,n.setRenderTarget(v),n.render(Ne,xe),Re.uAxis.value.set(.83/g.width,0),Re.uImage.value=v.texture,n.setRenderTarget(g),n.render(Ne,xe),Re.uAxis.value.set(0,.83/g.height),Re.uImage.value=g.texture,n.setRenderTarget(m),n.render(Ne,xe),(me||Math.abs(pe-N)>.113)&&(N=pe,De.material.uniforms.uBankOpacity.value>.001?(n.setRenderTarget(y),n.render(Te(),b),n.setRenderTarget(_),n.render(De,xe)):(n.setRenderTarget(_),n.clear())),a){L.uStationary.value=H?0:1,L.uHistory.value=l[1-u].texture,L.uHistoryMix.value=Math.min(ye/(ye+1),we?.43:.747),n.setRenderTarget(l[u]),n.render(ge,xe),L.uPrevious.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),O===0&&(O=performance.now());let ve=O>0?Ue((performance.now()-O)/961):1;Qe.material.uniforms.uBlend.value=ve,ve>=1&&(O=-1),Qe.material.uniforms.uFrame.value=l[u].texture,n.setRenderTarget(null),n.render(Qe,xe),u=1-u}else n.setRenderTarget(null),n.render(ge,xe);ye++}return{device:n,world:x,westWorld:w,eye:b,school:F,add:oe,addWest:ce,view:W,draw:We,resize:ue,u:L,gardenMaterial:z,soilMaterial:q,bridgeMaterial:V,padMaterial:G,framebuffer:f,setScene:be,get west(){return A},get fading(){return O>=0}}}function Vf(i,e){let t=new At("石上青苔",74e3),n=it(34809),s=i.data;for(let o=0;o<i.len;o++){let a=o*18;if(s[a+15]!==hi||s[a+4]<4766||s[a+1]<200||s[a+13]<7e3)continue;let c=C(s[a]/2048,s[a+1]/2048,s[a+2]/2048),{x:l,y:u,z:f}=c;if(Mn(l+.036,f+2.1)<.802&&c.y>2.25)continue;let h=l<-6.47&&l>-8.52&&u>1.17&&u<1.647,d=u>1.18&&f<-.77&&Mn(l+.15,f+2.08)<1.712,p=l>-4.88&&l<2.17&&f>.56&&u>.351,v=h?.28:d?.179:p?.016:.052;if(n()>v*e)continue;let g=zn(l*3.773,1.874*u,f*3.72)+.382*Ye(f*13.7,l*13.79);if(!h&&g<(d?-.04:.186))continue;let m=C(s[a+3],s[a+4],s[a+5]).normalize(),y=de(c,m,-.021);if(y.y<Mt(l,f)-.012||pi(l,f)<.096)continue;let _=n(1.98,3.117)+.09*Ke(l),x=n(.793,1.11),w=(h?.139:d?.089:.069)*n(.716,1.32);t.bud(y,_,n(.84,1.181),co);let[T,A]=br(m);for(let R=0;R<7;R++){let b=R*2.383+_,M=n(.69,1.22)*w,I=Pe(b,M*n(.28,.95),M*n(.31,.78)),D=de(y,Pe(b,n(.005,.053))),E=de(de(D,m,M*.55),I),L=Pe(b+Ve*.5,w*n(.068,.245)),U=Ee(Je(3756835,9675573,n()),x),B=t.point(de(D,L),m,Ee(U,.439),0,-1,0);t.point(de(D,L,-1),m,Ee(U,.632),0,1,0),t.point(E,m,Ee(U,1.187),M*1.491,0,1),t.tri(B,B+1,B+2)}if(n()<.239){t.kind=Jt;for(let R of[-1,1]){let b=Pe(n.a(),n(.035,.091),n(.032,.096)).addScaledVector(m,.045);Gt(t,y,b,n(.021,.041),Je(2114077,7115822,n()),.263,R*.55)}}}let r=[[[-.28,2.361,-1.226],[-.36,2.231,-1.018],[-.211,2.067,-.89],[-.14,1.78,-.719],[-.26,1.463,-.605]],[[-.31,2.37,-1.43],[-.626,2.306,-1.161],[-.829,2.154,-1.007],[-.864,1.939,-.821],[-.791,1.807,-.861]],[[.302,2.24,-1.357],[.429,2.205,-.964],[.598,1.968,-.784],[.63,1.781,-.762]],[[-1.413,1.947,-1.665],[-1.419,1.913,-1.362],[-1.508,1.722,-1.31],[-1.437,1.313,-1.234]]];for(let o of r){let a=o.map(c=>C(...c));for(let c=0;c<5*e;c++){let l=a.map(f=>te(f,c*.051+n.n(.038),n.n(.08),n.n(.06))),u=n(2.688,3.384);t.bud(l[0],u,.948,Sn),ut(t,l,.0053,fe(4604706),4);for(let f=0;f<l.length-1;f++)for(let h=0;h<5;h++){let d=Ze(l[f],l[f+1],h/5);t.bud(d,u+.82+.104*f,.873,Jt);let p=C((h%2?1:-1)*n(.022,.101),n(-.121,.018),n(.014,.102));Gt(t,d,p,n(.024,.049),Je(2112291,6852659,n()),.237,n.n(.916))}}}for(let o=0;o<5342*e;o++){let a=n(-8.955,7.86),c=n(-4.92,5.55),l=Mt(a,c);if(l<.017||pi(a,c)<.106||mi(a,l+.121,c,.883)||Ye(a*1.967,c*1.93)<.222)continue;let u=n(.179,.442),f=n.a(),h=C(a,l-.024,c),d=de(h,Pe(f,n(.031,.151),u)),p=te(Ze(h,d,.5),-.024,.022,0),v=te(d,.038,.082,-.014),g=Je(5597991,12559689,n());t.bud(h,n(2.14,3.158)+.079*Ke(a),1.268,An);let m=t.point(te(h,-.0044),bt,Ee(g,.462),0,-1,0);if(t.point(te(h,.0044),bt,Ee(g,.536),0,1,0),t.point(te(p,.003),bt,g,.338,1,.56),t.point(te(p,-.003),bt,g,.338,-1,.56),t.point(d,bt,Ee(g,1.21),.738,0,1),t.quad(m,m+1,m+2,m+3),t.tri(m+2,m+4,m+3),n()<.386){let y=Je(10392877,16112511,n()),_=Ze(d,v,.371),x=t.point(d,bt,g,.738,0,.55);t.point(te(_,.008),bt,y,.827,1,.84),t.point(v,bt,Ee(y,1.28),.941,0,1),t.point(te(_,-.008),bt,y,.827,-1,.84),t.quad(x,x+1,x+2,x+3)}}return t}function Hf(i,e=!1){let t=e?i.westWorld:i.world,n=e?i.addWest:i.add,{u:s}=i,r=e?ln:At,o=e?gn:Mt,a=new Float32Array(6);function c(){s.uPlanted.value=a}let l=[],u=it(13115),f=0;function h(v){let g=l[v];if(g){for(let m of g)t.remove(m),m.geometry.dispose();l[v]=null}}function d(){for(let v=0;v<6;v++)h(v);f=0}function p(v,g=!1){if(e&&(v.x<-30||v.x>57||Math.abs(v.z)>23))return;let m=new r(g?"初荷":"一簇新花",2800),y=u.pick([0,1,3,1,2,0]),_=e&&g?new r("新荷叶",132):m;if(g){let w=C(v.x,.022,v.z);for(let A=0;A<4;A++){let R=de(w,Pe(2.399*A+.662,u(.108,.309)));o(R.x,R.z)>.025||(_.bud(te(R,0,-.072),.036*A,.997,Sr),Tr(_,u,R,u(.089,.161),Je(4611872,8757311,u()),u.n(.065),u.n(.055),!0))}let T=te(w,0,.081);m.bud(te(w,0,-.121),.326,1.277,fi),Bs(m,u,T,Pe(u.a(),.18,1).normalize(),.163,u()<.58?5:4,0,!0)}else{let w=0;for(let T=0;T<39;T++){let A=T*2.399963+.632,R=T===0?0:Math.sqrt(T/39)*u(.31,.573),b=de(v,Pe(A,R));if(b.y=o(b.x,b.z)-.043,b.y<-.056||(e?Math.abs(b.z)<1.328||Math.abs(b.z)>On(b.x,Math.sign(b.z))-.087:mi(b.x,b.y+.097,b.z,1.016)||cc(b.x,b.z)<.045))continue;let M=u(.31,.589)+.113*(1-R/.611),I=de(b,Pe(A,u(.018,.172),M)),D=M*1.402,E=.044+R*1.02+u.n(.045);m.bud(b,E,.668,An),ls(m,b,I,.0061,Je(4354596,8030500,u()),D),m.kind=Jt;for(let U=0;U<5;U++){let B=u(.208,.739);Gt(m,Ze(b,I,B),Pe(A+U*2.453,u(.091,.172),u(.046,.114)),u(.021,.038),Je(3037737,8823359,u()),D*B,.189)}m.bud(I,E+.572,u(.618,.847),fi);let L=Pe(u.a(),u(.18,.995),1).normalize();if(Bs(m,u,I,L,u(.046,.097),T%4===1?0:y,D),++w>=18)break}}if(!m.len)return;h(f),a[f]=s.uTime.value;let x=_!==m&&_.len?[m,_]:[m];l[f]=x.map(w=>{for(let A=0;A<w.len;A++)w.data[18*A+15]+=16*(f+1);let T=n(w,w===m?void 0:i.padMaterial);return T.renderOrder=2,T}),f=(f+1)%6}return{plant:p,clear:d,show:c}}var sx=`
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
`,rx=`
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
`;function ox(i,e){i.bud(C(),0,0,e);let t=fe([16768635,16774879,9360107,16435811,16772538,16774362,16497993,8901089,16775644,15841367][e]),n=fe(4268824);for(let s of[-1,1]){for(let r=0;r<2;r++){let o=i.len,a=20,c=C(s*.023,0,r?-.052:.039);for(let l=0;l<=a;l++){let u=l/a,f=r?-.124-1.247*u:-.23+1.467*u,h=r?.271+.361*Q(.42+u*2.708)+.038*Se(29*u)+.174*Yt(-((u-.731)**2)*361):.61+.587*yt(0,Q(u*2.904))**1.451-.241*u;for(let d=0;d<=3;d++){let p=d/3,v=te(c,s*p*h*Se(f),.069*p*(1-p)+.042*Q(f*4.71)*p,p*h*Q(f)),g=i.point(v,C(0,1,0),Ee(t,r?.851:1),0,p,u);l&&d&&i.quad(g-5,g-4,g,g-1)}}}ut(i,[C(0,.01,.188),C(s*.047,.083,.287),C(s*.128,.121,.369)],[.013,.01,.012],n,4)}ct(i,C(0,0,-.066),.047,.052,.307,n,7,8),ct(i,C(0,0,.201),.059,.063,.071,n,7,5)}var ax=`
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
`,cx=`
 uniform float uNight,uReflecting;
 varying vec3 vColor;
 void main(){gl_FragColor=vec4(mix(vColor*vColor*1.782,vColor*vec3(1.04,.617,.14),uNight),mix(.01/gl_FragCoord.w,1.,uReflecting));}
`,lx=`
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
`,ux=`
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
`;function hx(i){let e=it(196),t=[],n=[];function s(c,l){t.push(...c.toArray()),n.push(e.a(),e(.59,1.32),e(),l)}for(let c=0;c<138;c++){let l=e(-8.75,8.304),u=e(-4.995,5.5);s(C(l,yt(0,Mt(l,u))+e(.236,1.118),u),1)}for(let c=0;c<192;c++){let l=e(-8.95,8.562),u=e(-4.6,4.54);s(C(l,yt(.18,Mt(l,u))+e(.31,3.892),u),2)}for(let c=0;c<47;c++)s(C(),3);for(let c=0;c<86;c++)s(C(e(-2.928,1.1),e(1.53,5.293),e(-3.157,-1.14)),4);for(let c of Zl)s(c,5);uc.forEach((c,l)=>{for(let u=0;u<46;u++)s(c,6+l),n[n.length-2]=(u+e())/46});let r=new jt;r.setAttribute("position",new tn(t,3)),r.setAttribute("aState",new tn(n,4));let o=new vt({uniforms:i,vertexShader:lx,fragmentShader:ux,transparent:!0,depthWrite:!1,blending:rs,blendSrc:Un,blendDst:Un,blendSrcAlpha:os,blendDstAlpha:Un}),a=new Pi(r,o);return a.frustumCulled=!1,a.renderOrder=49,a}function Gf(i){let{u:e,world:t,eye:n}=i,s=Array.from({length:10},()=>new mt),r=s.map(()=>new mt),o={...e,uWings:{value:s},uPose:{value:r},uPointScale:{value:1024}},a=new At("戏蝶",7200,!1),c=new At("风吹叶落",320,!1);for(let v=0;v<10;v++)ox(a,v);let l=it(33118);for(let v=0;v<77;v++){let g=v>=41;if(g){let x=v<67?C(l(-3.953,-.844),l(4.283,5.147),l(-3.462,-1.871)):C(l(5.08,7.347),l(2.082,2.927),l(.29,2.146));c.bud(x,l(0,10),l(5.31,8.419),6.4+l.a())}else c.bud(C(l.n(1.284),l(.19,1.622),l(.43,1.428)),l(.017,.582),l(3.06,5.667),l.a());let m=g?Je(11284759,16431679,l()):Je(10596913,16763986,l()),y=l(.025,.077),_=c.point(C(-y,0,0),C(0,0,1),Ee(m,.563));c.point(C(0,y*.413,0),C(0,0,1),m),c.point(C(y,.052*y,0),C(0,0,1),Ee(m,1.24)),c.point(C(0,-y*.412,0),C(0,0,1),m),c.point(C(0,0,.154*y),C(0,0,1),Ee(m,.854));for(let x=0;x<4;x++)c.tri(_+x,_+(x+1)%4,_+4)}let u=a.finish(new vt({uniforms:o,side:Rt,vertexShader:sx,fragmentShader:rx})),f=c.finish(new vt({uniforms:o,side:Rt,vertexShader:ax,fragmentShader:cx})),h=hx(o);for(let v of[u,f,h])v.layers.set(1),t.add(v);n.layers.enable(1);let d=[16,5,1,12,23].map(v=>df[v]);function p(){let v=e.uTime.value,g=e.uTouch.value,m=v-g.w,y=le(4.87,6.51,e.uGrow.value),_=1-le(.43,.859,e.uNight.value);o.uPointScale.value=.5*n.projectionMatrix.elements[5]/e.uTexel.value.y,f.visible=(m<6.3&&g.y>1.33||e.uAutumn.value>.244)&&e.uGrow.value>2.1,u.visible=_>.008&&y>.001;for(let x=0;x<s.length;x++){let w=x<5,T=2.3961*x,A=v*(.681+.18*Q(x*2))+T,R=Q(v*(33.71+3.87*Q(T))+T+Q(A)*2.1),b=w?.138+.862*le(-.47,.633,Q(A*.782+T)):le(.06,1.13,m),M=A*.822+.239*Q(A*2.66),I=w?.078+.021*Q(2.62*x):.094+.026*Se(T),D=w?1:(1-le(5.178+x*.088,7.244+x*.071,m))*le(.07,.491,m);if(!w&&g.y>1.701){s[x].set(0,0,0,0);continue}let E;if(w){let U=d[x];E=te(U,b*(1.039*Se(A)+.246*Q(1.722*A)),.17+b*(.481+.294*Q(2.126*A)+.083*Se(7.151*A)),.773*b*Q(A))}else{let U=Ue(m,0,8.6),B=(1-Yt(-1.246*U))*(1.21+.574*Q(T)+.25*U);E=C(g.x+Se(T+U*.574)*B,g.y+.183+b*(.493+.53*Se(T)+.33*Q(2.15*A)+.183*U),g.z+Q(T+U*.518)*B)}E.y=yt(E.y,Mt(E.x,E.z)+.263);let L=w?-A:T+m*.54+Ve;s[x].set(E.x,E.y,E.z,_*y*I*D),r[x].set(L,.33+.768*R*(.287+b*.713),.39*Q(A*2.17),.153+.314*Se(2.126*A))}}return{update:p}}var Wf={yaw:0,pitch:.315,r:35,focus:[0,1.35,0]},fx=new ri(C(-.664,2.375,-2.73),C(.586,3.69,-1.528));function qf(i,e,t){let n={yaw:0,pitch:.315,r:35},s=C(...Wf.focus),r=C(-8.5,.085,-5.5),o=C(7.9,5.6,5.5),a=!1,c=52,{eye:l,view:u,device:f,framebuffer:h}=e,d=s.clone(),p={...n},v={...n},g=d.clone(),m=new Map,y=new $r,_=new pt,x=C(),w=C(),T=h.texture.type===li,A=T?new Uint16Array(484):new Uint8Array(484),R=S=>100*(T?Hr.fromHalfFloat(A[S]):A[S]/255),b=0,M=!1,I=!1,D=1,E=0,L=0,U=0,B=!1,F=0,z=0,q=0,V=!1,G=0,K=()=>Ue(1.775/l.aspect,1,2.33),re=()=>(a?3.1:6.3)/Math.sqrt(K());function Te(S,k){clearTimeout(nt),Xe=null,m.clear(),M=B=!1,a=S,c=a?38:52,a?(r.set(-19,.034,-15),o.set(37,6.3,15)):(r.set(-8.5,.085,-5.5),o.set(7.9,5.6,5.5));let X=a?Sf:Wf;for(let ne in n)n[ne]=X[ne];s.fromArray(X.focus),ze(k||X)}function Ie(){return{...p,focus:d.toArray()}}let $=null;function ee(){z=q=0,V=!1,$=null}function ae(S){ee(),$=S,V=!0}function xe(){ee(),clearTimeout(nt),Xe=null,v.r=n.r,v.pitch=n.pitch,v.yaw=n.yaw+Math.round((p.yaw-n.yaw)/_t)*_t,g.copy(s),V=!0}function ge(S,k,X){ee(),g.copy(S).clamp(r,o),v.r=Ue(k,re(),c),X!==void 0&&(v.pitch=X),V=!0}function ze(S){ee();for(let k of["yaw","pitch","r"])S[k]!==void 0&&(p[k]=v[k]=S[k]);S.focus&&g.fromArray(S.focus),d.copy(g)}function je(S){if($){let ue=$(l.aspect);ue?(g.copy(ue.focus),v.r=ue.r,v.pitch=ue.pitch,v.yaw=ue.yaw+Math.round((p.yaw-ue.yaw)/_t)*_t,V=!0):xe()}let k=1-Yt(-S*(V?4.7:14.85));M||(v.yaw+=z*S,v.pitch+=q*S,z*=Yt(-7.1*S),q*=Yt(-7.1*S)),v.pitch=Ue(v.pitch,.058,1.489),v.r=Ue(v.r,re(),c),g.clamp(r,o),G=Math.abs(v.yaw-p.yaw)+Math.abs(v.pitch-p.pitch)+Math.abs(v.r-p.r)/p.r+g.distanceTo(d)/p.r;for(let ue in n)p[ue]=rt(p[ue],v[ue],k);d.lerp(g,k),G<5e-5&&(V=!1,Object.assign(p,v),d.copy(g));let{yaw:X,pitch:ne,r:Z}=p,Ce=Z*Se(ne);if(l.position.set(d.x+Ce*Q(X),d.y+Z*Q(ne),d.z+Ce*Se(X)),a||Ce<17.5){let ue=l.position.x,W=l.position.z,oe=a?Math.max(.238,Ef(ue,W,l.position.y)+.23):Mt(ue,W)+.34;l.position.y<oe&&(l.position.y=oe)}return u(d),G>1e-6}function O(S,k=innerWidth*.5,X=innerHeight*.5){ee();let ne=Ue(v.r*S,re(),c),Z=l.matrixWorld.elements,Ce=Math.tan(l.fov*Ve/360)*(v.r-ne)*2/innerHeight;if(ne<v.r){let ue=(k-innerWidth*.5)*Ce,W=(innerHeight*.5-X)*Ce;g.x+=(ue*Z[0]+W*Z[4])*.96,g.y+=(ue*Z[1]+W*Z[5])*.96,g.z+=(ue*Z[2]+W*Z[6])*.96}else ne>v.r&&g.lerp(s,Ue((ne-v.r)/Math.max(1,n.r+1-v.r)));v.r=ne,g.clamp(r,o)}function Qe(S,k){ee();let X=2*v.r*Math.tan(l.fov*Ve/360)/innerHeight;w.setFromMatrixColumn(l.matrixWorld,0).multiplyScalar(-S*X),x.setFromMatrixColumn(l.matrixWorld,1).multiplyScalar(k*X),g.add(w).add(x).clamp(r,o)}function De(S,k){return _.set(S/innerWidth*2-1,1-k/innerHeight*2),y.setFromCamera(_,l),y.ray}function Ne(S,k){let X=De(S,k);if(X.direction.y>=-.002)return null;let ne=-X.origin.y/X.direction.y;return X.at(ne,C())}function ye(S,k){let X=De(S,k),ne=h.width,Z=h.height,Ce=Ue(Math.floor(S/innerWidth*ne),0,ne-1),ue=Ue(Z-1-Math.floor(k/innerHeight*Z),0,Z-1),W=Math.min(5,Math.ceil(ne/innerWidth*(matchMedia("(pointer:coarse)").matches?3.45:2.3))),oe=Math.max(0,Ce-W),ce=Math.max(0,ue-W),be=Math.min(ne,Ce+W+1)-oe,We=Math.min(Z,ue+W+1)-ce;f.readRenderTargetPixels(h,oe,ce,be,We,A);let Me=R(((ue-ce)*be+Ce-oe)*4+3);if(Me>85){let we=W*W+.1;for(let Re=0;Re<We;Re++)for(let ve=0;ve<be;ve++){let he=(oe+ve-Ce)**2+(ce+Re-ue)**2;if(he>=we)continue;let Ge=R((Re*be+ve)*4+3);Ge>0&&Ge<85&&(Me=Ge,we=he)}}let pe=X.direction.dot(l.getWorldDirection(x)),Fe=!a&&X.intersectBox(fx,C());if(Fe&&e.u.uGrow.value>2.52&&Fe.distanceTo(l.position)<Me/pe+.042)return{p:Fe,land:!0,depth:Me};let H=X.at(Me/pe,C()),me=Me>.001&&Me<85&&H.y>-.045&&(a?H.x>-29&&H.x<57&&Math.abs(H.z)<22:Math.abs(H.x)<11&&Math.abs(H.z)<7.8);return me||(H=Ne(S,k)),{p:H,land:me,depth:Me}}function ke(S,k){if(a){if(p.r<12/Math.sqrt(K())){xe();return}let{p:Z,land:Ce}=ye(S,k);if(!Z||Z.x<r.x||Z.x>o.x||Math.abs(Z.z)>14.3){xe();return}if(Ce&&Math.abs(Z.x)<3.11&&Math.abs(Z.z)<1.57){ge(C(-.12,1.267,0),8.21/Math.sqrt(K()),.174);let ue=Se(p.yaw)>0?-.46:Ve-.46;v.yaw=ue+Math.round((p.yaw-ue)/_t)*_t}else ge(Z,7.42/Math.sqrt(K()),Ue(p.pitch,Ce?.186:.33,1.28));return}if(p.r<18/K()||p.r<14){xe();return}let{p:X,land:ne}=ye(S,k);if(!X||!ne&&Math.max(Math.abs(X.x),Math.abs(X.z))>11){xe();return}ne&&Math.abs(X.x)<1.34&&Math.abs(X.z+2.12)<1.266&&X.y>2.36?ge(C(-.26,3.131,-2.021),11.26/Math.sqrt(K()),.219):ge(X,13.6/Math.sqrt(K()),Ue(p.pitch,.26,1.16))}function _e(){let[S,k]=m.values();return k?{x:(S.x+k.x)*.5,y:(S.y+k.y)*.5,len:Mn(S.x-k.x,S.y-k.y)}:{x:S.x,y:S.y,len:0}}i.addEventListener("contextmenu",S=>S.preventDefault()),i.addEventListener("wheel",S=>{S.preventDefault();let k=S.deltaMode===1?16:S.deltaMode===2?innerHeight:1;O(Yt(Ue(S.deltaY*k*(S.ctrlKey?.0086:.00162),-.36,.36)),S.clientX,S.clientY),t.activity()},{passive:!1}),i.addEventListener("pointerdown",S=>{if(S.button>2)return;i.setPointerCapture(S.pointerId),m.set(S.pointerId,{x:S.clientX,y:S.clientY}),M=!0,B=m.size>=2,U=F=performance.now(),b=0,I=S.button!==0||S.shiftKey||S.metaKey;let k=_e();E=k.x,L=k.y,D=k.len,ee(),t.activity()}),i.addEventListener("pointermove",S=>{if(!m.has(S.pointerId)){S.pointerType==="mouse"&&t.hover(S.clientX,S.clientY,Ne);return}m.set(S.pointerId,{x:S.clientX,y:S.clientY});let k=_e(),X=k.x-E,ne=k.y-L,Z=performance.now(),Ce=Ue((Z-F)*.001,.009,.074);if(b+=Mn(X,ne),m.size>=2)D>3&&k.len>3&&O(D/k.len,k.x,k.y),Qe(X,ne);else if(I)Qe(X,ne);else if(b>2){let ue=Ue(v.r/30,.42,1),W=-X*ue*3.291/Math.min(innerWidth,1230),oe=ne*ue*1.897/Math.min(innerHeight,960);v.yaw+=W,v.pitch+=oe,z=rt(z,Ue(W/Ce,-3.1,3.1),.389),q=rt(q,Ue(oe/Ce,-1.6,1.6),.39)}F=Z,E=k.x,L=k.y,D=k.len});let Le=268,Xe=null,nt=0;function N(S){if(!m.has(S.pointerId))return;if(m.delete(S.pointerId),m.size>0){let X=_e();E=X.x,L=X.y,B=!0;return}M=!1;let k=performance.now();if(k-F>64&&ee(),!B&&b<6&&!I&&S.type==="pointerup"&&k-U<640){let X=S.clientX,ne=S.clientY;if(Xe&&k-Xe.time<Le&&Mn(Xe.x-X,Xe.y-ne)<29)clearTimeout(nt),Xe=null,ke(X,ne);else{Xe?.hit&&t.touch(Xe.hit);let Z=ye(X,ne);!Z.land&&Z.p&&t.water(Z.p),Xe={time:k,x:X,y:ne,hit:Z.land?Z.p:null},clearTimeout(nt),nt=setTimeout(()=>{let Ce=Xe?.hit;Xe=null,Ce&&t.touch(Ce)},Le)}}B=!1}for(let S of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(S,N);return addEventListener("keydown",S=>{if(S.altKey||S.metaKey||S.ctrlKey||S.target.tagName==="INPUT"||S.target.tagName==="SELECT")return;let k=S.key;if(k==="Home"||k==="0")xe();else if(k==="="||k==="+")O(.874);else if(k==="-"||k==="_")O(1.136);else if(k.startsWith("Arrow"))ee(),k==="ArrowLeft"&&(v.yaw-=.11),k==="ArrowRight"&&(v.yaw+=.11),k==="ArrowUp"&&(v.pitch+=.075),k==="ArrowDown"&&(v.pitch-=.075);else return;S.preventDefault(),t.activity()}),{state:p,goal:v,select:Te,save:Ie,focus:d,aim:g,watch:ae,reset:xe,snap:ze,goTo:ge,zoom:O,hit:ye,update:je,get moving(){return G>.004||M}}}function dx(i,e){let t=new ln(["一叶乌篷","画舫","渔舟","兰舟"][i],11500),n=it(2834+i);e||(t.precision=2048);let s=fe(4272170),r=fe(9130546),o=fe(13276510),a=fe([3749685,3887175,7820852,3228499][i]),c=fe([10495507,11744536,7287065,10893338][i]);t.bud(C(),0,0,an);let l=p=>.338-.265*(p/1.25)**2,u=p=>.148+.111*(p/1.245)**4;for(let p of[-1,1]){let v=(g,m)=>C(p*l(g)*(.59+.41*m),-.137+(u(g)+.137)*m,g);for(let g=0;g<4;g++){let m=[];for(let y=0;y<=24;y++){let _=(y-12)*.104,x=g*.25,w=v(_,x),T=v(_,x+.25);if(y){let A=v(_-.104,x),R=v(_-.104,x+.25);t.face(A,w,T,R,Ee(r,.532+.113*g)),g===3&&(gt(t,R,T,.031,.036,s),gt(t,te(R,0,.023),te(T,0,.023),.038,.018,o))}m.push(w)}g>0&&ut(t,m,g===3?.008:.005,g===3?c:s,5)}for(let g of[-1.194,-.927,-.628,-.298,.085,.418,.83,1.122])gt(t,v(g,.03),v(g,1),.021,.024,s)}for(let p=0;p<32;p++){let v=(p-16)*.078,g=v+.075,m=(y,_)=>C(_*l(y)*.91,u(y)-.077,y);t.face(m(v,-1),m(g,-1),m(g,1),m(v,1),Je(8606263,11630417,n()))}for(let p of[-1,1])Ot(t,C(0,.133,p*1.234),.156,.262,.043,r),Ot(t,C(0,.264,p*1.247),.189,.034,.074,s),Ot(t,C(0,.293,p*1.25),.139,.029,.049,c);for(let p of[-.778,-.48,.306,.621])Ot(t,C(0,.166,p),l(p)*1.811,.034,.164,Ee(r,1.235));let f=(p,v,g=0)=>C((.334+g)*Se(v),.296+(.383+g)*Q(v),p);for(let p of[-1,1]){for(let v of[-.709,-.394,-.055,.317])at(t,C(.296*p,.143,v),C(.324*p,.339,v),.014,o,6);gt(t,C(.328*p,.29,-.738),C(.328*p,.29,.366),.031,.036,c),gt(t,C(.323*p,.323,-.738),C(.323*p,.323,.366),.029,.027,o)}for(let p=0;p<36;p++){let v=p/36*Ve,g=(p+1)/36*Ve,m=Ee(a,n(.77,1.13));t.face(f(-.758,v),f(.38,v),f(.38,g),f(-.758,g),m),p%2===1&&at(t,f(-.763,v,.004),f(.383,v,.004),.0041,Ee(a,1.296),5)}for(let p of[-.761,-.732,-.52,-.147,.122,.346,.378]){let v=[];for(let g=0;g<=30;g++)v.push(f(p,g/30*Ve,.006));ut(t,v,.009,p<-.682||p>.329?o:s,6)}for(let p of[-1,1]){let v=C(.245*p,.384,.413);at(t,te(v,0,.148),te(v,0,-.091),.004,s,5),t.kind=cs,ct(t,v,.052,.063,.052,c,12,8),t.kind=ei;for(let g of[-.067,.052])at(t,te(v,0,g),te(v,0,g+.015),.03,o,8);at(t,te(v,0,-.066),te(v,0,-.148),.004,c,5,.012)}t.kind=an,at(t,C(-.183,.108,-.959),C(-.213,.283,-.959),.016,o,8);let h=t.len,d=C(-.215,.28,-.96);at(t,te(d,.124,.176,.307),te(d,-.29,-.397,-.719),.013,o,8,.016),gt(t,te(d,-.194,-.269,-.498),te(d,-.331,-.456,-.804),.088,.016,r);for(let p=0;p<t.len;p++)t.data[p*18+15]+=(p<h?128:256)+i*16;return t}var xc=i=>{let e=new Es(i.map(([t,n])=>C(t,0,n)),!0,"centripetal");return e.arcLengthDivisions=460,e},px=[xc([[.164,-1.96],[.155,1.97],[.536,4.38],[-1.7,7.53],[-6.822,6.562],[-4.6,3.465],[-1.795,2.91],[-.395,1.83],[-.456,-1.978],[-2.45,-4.1],[-5.416,-6.47],[-2.719,-8.381],[1.841,-6.415]]),xc([[4.98,-4.86],[11.78,-6.871],[15,-13.63],[7.5,-16.92],[-5.23,-15.8],[-7.7,-11.65],[2.384,-9.712]]),xc([[-7.47,8.624],[-10.828,9.1],[-9.05,11.698],[-3.16,11.19],[-1.53,9.53]]),xc([[4.385,4.21],[7.852,2.483],[10.57,4.746],[9.816,8.289],[5.586,9.491],[3.659,6.691]])],jl=[.839,.035,.036,.426];function Xf(i,e,t){let n=e?i.addWest:i.add,{u:s}=i,r=Array.from({length:4},(v,g)=>{let m=n(dx(g,e));m.visible=!1;let y=px[g],_=e?y.getLength():2*Ve/.087;return{mesh:m,route:y,length:_,s:jl[g]*_,pace:e?.729-.057*g:.651}}),o=0,a=t.boatMode==="moor"?0:1,c=-100,l=-100,u=0;function f(v){if(!t.boats||t.boatMode==="moor")return;c=v;let g=r[0],m=g.s%g.length,_=([0,.535,1].find(x=>x*g.length>m+.15)??1)*g.length-m;l=v+Math.min(12,Math.max(1,_/1.713))}function h(v,g){let m=Ue(v-o,0,.144);o=v;let y=t.boatMode==="moor"?0:t.boatMode==="slow"?.441:1;a+=(y-a)*(1-Math.exp(-2.1*m)),u+=m*a;let _=le(2.67,4.53,g);for(let x=0;x<r.length;x++){let w=r[x],T=s.uFleet.value[x],A=s.uBobs.value[x],R=s.uTrails.value[10+x],b=w.mesh;b.visible=x<t.boats&&_>.001;let M=e&&x===0&&y?Math.max(0,Math.min(1,(l-v)*.884,(v-c)*1.782)):0,I=a+M*(2.5-a);if(w.s=(w.s+m*w.pace*I)%w.length,!b.visible){T.w=R.w=0;continue}let D=w.s/w.length,E,L;if(e)E=w.route.getPointAt(D),L=w.route.getTangentAt(D);else{let z=[.348,2.051,3.384,-1.258][x]+(w.s-jl[x]*w.length)*.087,q=11.821+x*.247,V=7.746+x*.246;E=C(q*Se(z),0,V*Q(z)),L=C(-q*Q(z),0,V*Se(z))}let U=Math.atan2(L.x,L.z),B=(e?1:.784)*[1,.93,.842,1.062][x],F=_*Ue(I,0,1.27);T.set(E.x,E.z,U,F),x||!e?R.set(E.x,E.z,U,-F*B):R.w=0,A.set(.013*Q(v*1.726+x)+.009*Se(v*1.062+x),.006*Q(v*3.621+x)-.784*(1-_),.026*Se(v*2.681-x)+.015*Q(v*1.363+x),B)}s.uVessel.value.copy(s.uFleet.value[0]),s.uRowing.value=u}function d(v){r.forEach((g,m)=>g.s=(jl[m]*g.length+g.pace*v)%g.length)}function p(){c=l=-100,d(0)}return{sail:f,update:h,reset:p,boats:r,seek:d}}var Yf=`uniform float uNight,uTime,uCover,uWest,uReflecting;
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
`;var Jf=C(),gx=C(),Zf=new jn,vx=new Wn,Ql=new Ct;function xx(i,e=Jf,t=0,n=0,s=0,r=1,o=new Ct){return Zf.setFromEuler(vx.set(n,t,s,"YXZ")),Ql.compose(e,Zf,typeof r=="number"?gx.setScalar(r):r),i?o.multiplyMatrices(i,Ql):o.copy(Ql)}function $f(i,e){let t=new Float32Array(1280),n=new Ri(t,4,80,on,qn);n.generateMipmaps=!1,n.needsUpdate=!0;let s=new vt({uniforms:i.u,vertexShader:fo+gc,fragmentShader:vi+Yf,side:Rt}),r=0;function o(){if(r>=80)throw Error("Joint limit");let u=r++,f=new Ct;function h(d,p=1){let v=u*16;return t.set(d.elements,v),t[v+3]=p,d}return{id:u,draw(d){return d.bud(Jf,0,0,-1-u),d},at(d,p,v=0,g=0,m=0,y=1,_=1){return h(xx(d,p,v,g,m,y,f),_)}}}function a(u,f=3e3){return new At(u,f,!1)}function c(u){let f=u.finish(s);return f.renderOrder=4,(e?i.westWorld:i.world).add(f),f}function l(){i.u.uJoints.value=n,n.needsUpdate=!0}return{joint:o,group:a,mount:c,commit:l,west:e}}function yc(i,e,t,n){let s=(v,g)=>v+(g-v)*Math.random(),r=-1,o=0,a=!1,c=0;function l(v=!1){let g=i[e]==="often";o=v?g?s(3,7):s(9,21):g?s(10,25):s(39,94)}function u(){r=-1,a=!1,c=0,l(!0)}function f(v=!0,g=!1){r=c=0,a=v,n(v,g)}function h(v){e===v&&(r<0?l(!0):!a&&i[e]==="off"&&(c=1))}function d(v,g){g&&(r>=0?(r+=v,c>0&&(c+=v*1.35),(r>t||c>=2)&&(r=-1,a=!1,l())):i[e]!=="off"&&(o-=v)<=0&&f(!1))}function p(v){if(v<0)return u();f(!0,!0),r=v}return u(),{start:f,change:h,reset:u,update:d,seek:p,get age(){return r},get manual(){return a},get opacity(){return Ue(2-c)}}}var Pr=fe(1513512),_c=fe(16773586),mo=fe(13992488),Vs=fe(16776172),Kf=fe(14705699),eu=fe(2454371),jf=fe(10044188),go=[-1,1];function Yn(i,e,t,n,s,r,o=.13,a){let c=t.clone().sub(e),l=c.clone().cross(s).normalize().multiplyScalar(n),u=s.clone().normalize(),f=e,h=e,d=e;for(let p=1;p<=5;p++){let v=p/5,g=de(Ze(e,t,v),u,n*o*Q(Ve*v)),m=.07+.93*Q(v*Ve)**.72,y=de(g,l,-m),_=de(g,l,m),x=de(g,u,n*.19*m);i.face(f,y,x,d,r),i.face(d,x,_,h,Ee(r,.931)),f=y,h=_,d=x}a&&at(i,e,t,n*.055,a,4,5e-4)}function Qf(i,e,t){let n=i.joint(),s=i.joint(),r=t?fe(7352386):fe(8811616),o=t?fe(2504266):fe(6773585),a=t?fe(15121280):fe(12361598),c=t?fe(1461578):fe(8286822),l=t?fe(15221286):fe(10051415);n.draw(e),ct(e,C(0,.068,-.081),.205,.157,.359,a,16,8),ct(e,C(0,.121,.113),.177,.157,.184,r,14,8),ct(e,C(0,.18,-.085),.179,.103,.298,o,16,8),ct(e,C(0,.04,.084),.168,.104,.202,_c,12);for(let u of go){let f=C(u,.36,0);for(let d=0;d<4;d++){let p=d*.038;Yn(e,C(u*p,.17,-.206),C(u*p*1.25,.212-.02*d,-.559+.019*d),.048,C(0,1,0),d===3?Vs:o,.28)}let h=(d,p,v)=>ut(e,[C(u*.182,.086,d+.036),C(u*.178,.162,d),C(u*.143,.221,d-.047),C(u*.095,.24,d-.079)],[v,v*1.16,v,v*.48],p,6);if(t){h(.106,Pr,.014),h(.077,Vs,.013),h(.044,Pr,.015),h(.019,_c,.01);for(let v=0;v<5;v++){let g=.073+v*.018;ut(e,[C(u*.198,g,.018-v*.004),C(u*.205,g,-.083),C(u*.187,g,-.19)],.0032,jf,4)}let d=C(u*.152,.212,-.069),p=C(u*.183,.452,-.331);Yn(e,d,p,.093,f,Pr,.37),Yn(e,te(d,u*.017,.002,0),te(p,u*.016,-.007,.008),.084,f,Kf,.34,mo),ut(e,[te(d,u*.014,.018,.011),C(u*.193,.32,-.076),C(u*.204,.418,-.193),te(p,u*.013)],[.012,.014,.009,.002],mo,5),Yn(e,C(u*.166,.194,.023),C(u*.154,.253,-.35),.038,f,eu,.2)}else{for(let d=0;d<3;d++)for(let p=0;p<6;p++){let v=.103-p*.046-d*.025;ct(e,C(u*(.207-.44*(v+.065)**2-d*.005),.068+d*.037,v),.005,.01,.018,_c,6,4)}Yn(e,C(u*.154,.198,.018),C(u*.136,.216,-.387),.059,f,eu)}}s.draw(e),ut(e,[C(0,-.049,-.04),C(0,.052,-.008),C(0,.122,.043)],[.112,.111,.088],r,12),ct(e,C(0,.139,.031),.124,.121,.135,t?jf:c,18,10),ct(e,C(0,.198,.013),.116,.078,.144,c,16,9),ct(e,C(0,.127,.174),.07,.026,.095,l,14,7),ct(e,C(0,.125,.251),.044,.015,.026,t?mo:Pr,10,5);for(let u of go){let f=C(u,0,0);if(t){for(let p=0;p<5;p++){let v=C(u*(.109-.007*p),.128,.085-.004*p);Yn(e,v,C(u*(.119-.008*p),.037-.017*p,-.192+.031*p),.031,f,p%2?mo:Kf,.27)}Yn(e,C(u*.06,.244,.077),C(u*.091,.172,-.229),.042,f,eu,.17)}let h=t?_c:Vs,d=C(u*.108,.164,.093);ut(e,[C(u*.102,.166,.137),te(d,u*.004,.015),C(u*.112,.183,.009),C(u*.102,.155,-.096),C(u*.077,.138,-.207)],t?[.01,.034,.037,.03,.005]:[.007,.018,.011,.009,.002],h,7),ct(e,d,.016,.027,.029,h,10,6),ct(e,te(d,u*.01),.014,.018,.018,Pr,10,6),ct(e,te(d,u*.023,.007,.004),.004,.004,.004,Vs,6,4)}return function(f,h,d,p,v,g,m,y){let _=.026*Q(4.9*p)+.278*v,x=n.at(null,C(f,.004*Q(p*3.73)-.008*v,h),d,_,.045*Se(p*2.7),g,m);s.at(x,C(0,.183-.063*v,.14+.048*v),y,.04*Q(2.684*p)+1.211*v,.064*Q(p*1.22),1,m)}}var yx=[[[-.855,4.956,1.192,.48],[-5.391,-5.639,.968,.331,-.436],[5.857,-5.515,.967,.484,.394],[-8.967,2.977,.319,.888,-.371],[9.516,.37,.447,1.283]],[[-3.1,5.13,1.212,.674],[3.65,-3.174,1.375,.472],[1.356,7.65,.359,.847],[-5.913,-3.221,1.019,.483],[6.99,5.782,1.285,.849]]];function td(i,e,t){let n=+(t.duckMode==="circle"),s=+(t.duckMode==="dive"),r=yx[+e.west].map(([l,u,f,h,d=0],p)=>{let v=e.group("鸳鸯 · "+(p+1),8200),g=[Qf(e,v,!0),Qf(e,v,!1)];return{mesh:e.mount(v),x:l,z:u,rx:f,rz:h,tilt:d,phase:p*2.141+1.1,play:0,impulse:0,birds:g}});function o(l){for(let u of r){let f=Mn(u.x-l.x,u.z-l.z);u.mesh.visible&&f<3.98&&(u.impulse=1-le(1,4,f))}}function a(l,u,f){n+=(+(t.duckMode==="circle")-n)*(1-Yt(-u*2.52)),s+=(+(t.duckMode==="dive")-s)*(1-Yt(-u*2.13));let h=le(3.47,4.918,f);r.forEach((d,p)=>{let{mesh:v,x:g,z:m,rx:y,rz:_,tilt:x,birds:w}=d,T=i.u.uTrails.value;if(v.visible=p<t.pairs&&h>.001,!v.visible){T[p*2].w=T[p*2+1].w=0;return}let A=1+.75*d.impulse-.481*s;d.impulse*=Yt(-.73*u),d.phase+=u*A*(.223+.041*Q(p*16.5+l*.63)),d.play+=u*n*(1.097+.156*Q(l*.72)+.771*d.impulse),d.play>Ve&&(d.play-=_t),t.duckMode!=="circle"&&(d.play*=Yt(-2.444*u));let R=d.phase,b=Qn(-y*Q(R),_*Se(R))-x,M=b+d.play,I=g+y*Se(R)*Se(x)-_*Q(R)*Q(x),D=m+_*Q(R)*Se(x)+y*Se(R)*Q(x),E=.19+.036*Q(.71*l+p)+.122*n,L=1-n;for(let U=0;U<2;U++){let B=U===0?1:-1,F=Se(M)*E+L*.101*Q(b),z=-Q(M)*E+L*.101*Se(b),q=I+B*F,V=D+B*z,G=l+.119*p+2.423*U+p*3.145,K=le(rt(.957,.566,s),1,Se(.965*G+.576*Q(G*.571))),re=M+(U?0:Ve*n)+.142*Q(2.361*G)+.076*Q(1.272*G),Te=(e.west?.353:.372)*(U?.918:1);w[U](q,V,re,G,K,Te,h,-B*.196+.278*Q(1.588*G)),T[p*2+U].set(q,V,re,h*(.945-.343*s+.145*d.impulse))}})}function c(){r.forEach((l,u)=>{l.phase=u*2.141+1.1,l.play=l.impulse=0})}return{pairs:r,update:a,visit:o,reset:c}}var xi=fe(16382189),ed=fe(12568525),us=fe(2369331);function _x(i,e){let t=i.joint(),n=i.joint();t.draw(e),ct(e,C(),.072,.074,.187,xi,14,8),ct(e,C(0,.012,.106),.052,.061,.103,Vs,10,6);for(let o of go){let a=C(o*.024,-.061,-.234),c=C(o*.032,-.052,-.476);at(e,C(o*.036,-.038,-.054),a,.013,us,6,.007),at(e,a,c,.006,us,6,.004),ct(e,a,.01,.009,.012,us,6,4);for(let l=-1;l<=1;l++)at(e,c,te(c,l*.012,-.014,-.072+Math.abs(l)*.015),.003,Pr,4,.001);for(let l=0;l<5;l++)Yn(e,C(o*.03,.012,-.085),C(o*l*.016,.016-l*.009,-.249+l*.013),.023,C(0,1,0),l<3?xi:ed)}n.draw(e);let s=[C(0,0,0),C(0,.003,.087),C(0,.021,.162),C(0,.025,.301)];ut(e,s,[.04,.025,.021,.019],[Vs,xi,us,us],9),ut(e,s.map(o=>te(o,0,.014)),[.023,.016,.012,.009],xi,7),ct(e,C(0,.026,.304),.031,.034,.052,us,12,8),ct(e,C(0,.052,.309),.025,.014,.038,fe(13446168),10,6),at(e,C(0,.025,.329),C(0,.011,.459),.016,fe(8679497),7,.0015);for(let o of go)ct(e,C(o*.028,.036,.316),.004,.004,.004,mo,6,4),ut(e,[C(o*.008,.038,.179),C(o*.014,.045,.254),C(o*.024,.043,.297)],[.011,.012,.005],xi,6);let r=go.map(o=>{let a=i.joint(),c=i.joint(),l=C(0,1,0);a.draw(e);let u=C(o*.309,.009,.026);ut(e,[C(),C(o*.148,.015,-.006),u],[.051,.037,.018],xi,8);for(let f=0;f<=9;f++){let h=f/9,d=C(o*.3*h,.019,.023*h),p=C(o*(.063+.238*h),-.018,-.216+.042*Se(Ve*h));Yn(e,d,p,.034,l,f<6?us:Ee(us,1.21),.24),Yn(e,te(d,0,.01,.022),Ze(d,p,.636),.034,l,f%2?Vs:xi,.37)}c.draw(e),ut(e,[C(),C(o*.138,-.016,-.014),C(o*.237,-.026,-.049)],[.021,.018,.008],xi,7);for(let f=0;f<=10;f++){let h=f/10,d=C(o*.203*h,.007,-.029*h),p=C(o*(.018+.381*Q(h*1.56)),-.041-.036*h,-.259+.171*h*h-.021*Q(h*Ve));Yn(e,d,p,.034-.014*h,l,f%2?ed:xi,.21),Yn(e,te(d,0,.004,.013),Ze(d,p,.694),.03-.009*h,l,xi,.44)}return(f,h,d,p)=>{let v=.19+d*(.724*Q(h)-.056),g=a.at(f,C(o*.043,.012,.077),o*.093,.06,v*o,1,p);c.at(g,u,o*(.071+.146*d*Se(h)),.031,o*(-.264+d*.427*Q(h-1.126)),1,p)}});return(o,a,c,l,u,f)=>{let h=t.at(null,o,a,.037+.072*l*Se(c),.077*Q(c*.148),u,f);n.at(h,C(0,.012,.138),.042*Q(c*.171),-.061-.066*l*Se(c),0,1,f);for(let d of r)d(h,c,l,f)}}function nd(i,e,t){let n=e.group("鹤过云汀",39100),s=Array.from({length:7},()=>_x(e,n)),r=e.mount(n),o=1,a=7,c=0,l=0,u=14.5,f=yc(t,"cranes",u,(d,p)=>{o=p||Math.random()<.5?1:-1,a=p||d?7:5+Math.floor(Math.random()*3);let v=i.eye.position;c=d?0:Qn(v.x,v.z),l=p?0:Math.random()*.43-.25});function h(d,p,v){f.update(p,v>5.78);let g=f.age;if(r.visible=g>=0&&v>4,!r.visible)return;let m=g/u,y=f.opacity*le(0,.1,m)*le(1,.91,m),_=(m*37.6-16.46)*o;for(let x=0;x<s.length;x++){let w=x%2?1:-1,T=Math.ceil(x/2),A=_-o*(T*1.422+.121*Q(g*1.782+x*1.92))+o*(x%2?.329:0),R=-.293+w*T*1.159+.933*Q(.147*A)+.166*Q(x*19.3+g*.743),b=g*(7.421+x*.116)+x*12.175+Q(x*4.69+g*.81),M=le(-.57,.24,Q(.974*g-x*.51)+.33*Se(.72*g)),I=5.63+l+.164*Q(A*.284+x*.184)-R*.112-.146*T-.064*M*Q(b-.38),D=C(A*Se(c)+R*Q(c),I,-A*Q(c)+R*Se(c));s[x](D,c+o*Ve*.5-.137*Se(A*.147)*o,b,M,1.117+.15*Se(x*36.71),x<a?y:0)}}return{event:f,mesh:r,update:h}}var bc=new Map;async function id(i,e,t){let n=new AbortController,s,r=(o=12e3)=>{clearTimeout(s),s=setTimeout(()=>n.abort(),o)};try{r();let o=await fetch(t?i+"?retry=1":i,{cache:t?"reload":"default",signal:n.signal});if(!o.ok)throw new Error("媒体加载失败 "+o.status);if(!o.body?.getReader){r(9e4);let u=await o.arrayBuffer();if(u.byteLength!==e)throw new Error("媒体包不完整");return u}let a=o.body.getReader(),c=new Uint8Array(e),l=0;for(;;){r();let{value:u,done:f}=await a.read();if(f)break;c.set(u,l),l+=u.length}if(l!==e)throw new Error("媒体包不完整");return c.buffer}catch(o){throw n.abort(),o}finally{clearTimeout(s)}}async function bx(i,e){try{return await id(i,e,!1)}catch{return await new Promise(t=>setTimeout(t,450)),id(i,e,!0)}}async function Mc({url:i,start:e,end:t,size:n}){if(!bc.has(i)){let r=bx(i,n).catch(o=>{throw bc.delete(i),o});bc.set(i,r)}return(await bc.get(i)).slice(e,t)}var sd=`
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
`;var rd=`uniform sampler2D uSheetA,uSheetB,uNoise;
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
`;var od=`uniform float uHeight,uTime,uSeed,uOpacity,uReflecting,uTurn,uDrift;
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
`;var ad=`varying vec4 vGlow;
void main(){
vec2 p=gl_PointCoord*2.-1.;
float r=dot(p,p);
gl_FragColor=vec4(vGlow.rgb,vGlow.a*(1.-smoothstep(0.,1.,r)));
}
`;var cd={url:"./assets/38aa023ea2025d2f.bin",start:0,end:367080,size:1779268};var ld={url:"./assets/38aa023ea2025d2f.bin",start:1433336,end:1779268,size:1779268};var ud={url:"./assets/38aa023ea2025d2f.bin",start:1021250,end:1433336,size:1779268};var hd={url:"./assets/8dabc481bc3f3ebd.bin",start:0,end:419796,size:2090358};var fd={url:"./assets/38aa023ea2025d2f.bin",start:367080,end:1021250,size:1779268};var dd={url:"./assets/8dabc481bc3f3ebd.bin",start:419796,end:965260,size:2090358};var pd={url:"./assets/8dabc481bc3f3ebd.bin",start:1452322,end:1751766,size:2090358};var md={url:"./assets/8dabc481bc3f3ebd.bin",start:965260,end:1452322,size:2090358};var gd={url:"./assets/8dabc481bc3f3ebd.bin",start:1751766,end:2090358,size:2090358};var Ax={horizon:cd,closer:hd,pilgrims:ud,tea:ld,mist:fd,embrace:dd,passage:pd,rush:gd,laugh:md},Sc={},Bn=i=>({value:i});async function Ex(i){let e=new Image,t=Ax[i];if(typeof t=="string")e.src="data:image/png;base64,"+t,await e.decode();else{let s=await Mc(t),r=URL.createObjectURL(new Blob([s],{type:"image/webp"}));try{e.src=r,await e.decode()}finally{URL.revokeObjectURL(r)}}let n=new pn(e);return n.name=i,n.needsUpdate=!0,n}var Cx=i=>Sc[i]??(Sc[i]=Ex(i).catch(e=>{throw delete Sc[i],e}));async function xd(i){let t=i?["closer","embrace","passage","rush","laugh"]:[...["mist"],"tea","pilgrims","horizon"],n=Object.fromEntries(await Promise.all(t.map(async u=>[u,await Cx(u)])));function s(u,f,h,d,p,v,g,m){let y=n[u],{width:_,height:x}=y.image;return{image:y,place:new mt(f/_,1-h/x,d/_,d/x),crop:new mt(p/_,1-m/x,g/_,1-v/x)}}let r=i?[]:[s("mist",223,848,816,0,0,383,879),s("mist",565,849,817,388,0,684,870),s("mist",928,854,830,685,0,1041,878),s("mist",1273,846,803,1043,0,1402,871),s("mist",1620,845,831,1404,0,1774,871)];if(!i){let u=[0,1].map(v=>[0,1,2].map(g=>{let m=[39,593,1153,1706],y=[279,837,1397][g];return s("tea",y,v?858:408,v?416:385,m[g],v?432:0,m[g+1],v?893:426)})),f=[0,1].map(v=>[0,1,2,3,4].map(g=>{let m=[0,377,629,987,1243,1610],y=[217,518,833,1126,1412][g];return s("pilgrims",y,v?944:429,v?472:418,m[g],v?452:0,m[g+1],v?977:450)})),h=f.map(v=>[v[0],v[1],v[2],v[1]]),d=[0,1].map(v=>{let g=[0,342,651,957,1261,1625],y=(v?[208,517,810,1106,1421]:[209,514,809,1117,1418]).map((x,w)=>s("horizon",x,v?925:427,v?472:415,g[w],v?444:0,g[w+1],v?968:441)),_=x=>{let w=x.place.clone();return w.z*=-1,{...x,place:w}};return[...y,_(y[3]),_(y[2]),_(y[1])]}),p=f.map(v=>v[4]);return{rest:r,sip:u,walk:h,watch:d,bow:p}}let o=[s("embrace",385,806,785,0,0,720,836),s("closer",280,508,484,0,0,492,530),s("closer",714,508,484,495,0,937,530),s("closer",1157,508,484,942,0,1402,530),s("closer",262,1079,530,0,532,485,1122),s("closer",709,1079,530,486,532,944,1122),s("closer",1160,1079,530,949,532,1402,1122),s("embrace",1629,806,786,1312,0,1881,836)],a=[0,1,2].map(u=>[0,1,2,3].map(f=>{let h=[0,342,689,1041,1391],d=[188,532,891,1233][f],p=[356,728,1112][u],v=[0,370,744,1131];return s("passage",d,p,[343,346,352][u],h[f],v[u],h[f+1],v[u+1])})),c=[0,1,2].map(u=>[0,1,2,3].map(f=>{let h=[0,392,727,1127,1463],d=[0,356,708,1075],p=[222,591,951,1332][f],v=[329,674,1035][u];return s("rush",p,v,[307,306,315][u],h[f],d[u],h[f+1],d[u+1])})),l=[265,682,1098,1526].map((u,f)=>{let h=[0,456,878,1288,1774];return s("laugh",u,864,841,h[f],0,h[f+1],887)});return{rest:r,hug:o,walk:a,run:c,smile:l}}var Rx=new Ii(1,1),vd={transparent:!0,depthTest:!0,depthWrite:!1,blending:rs,blendSrc:ji,blendDst:Qi,blendSrcAlpha:os,blendDstAlpha:Un},Px=[15592186,5306548,8625624,16759378,11582167,15331071];function Ix(i){let e=it(79342+i*7),t=new Float32Array(1920*3);for(let s=0;s<t.length;s++)t[s]=e();let n=new jt;return n.setAttribute("position",new en(t,3)),n}function wc(i,e,t){let n=new si;return n.name=t,i.eye.layers.enable(4),(e?i.westWorld:i.world).add(n),n}function Hs(i,e,t,n){let s=new si;s.visible=!1;let{u:r}=i,o={uSheetA:Bn(null),uSheetB:Bn(null),uCropA:Bn(null),uCropB:Bn(null),uPlaceA:Bn(null),uPlaceB:Bn(null),uTurn:Bn(1),uOpacity:Bn(0),uChange:Bn(0),uColor:Bn(fe(Px[t])),uHeight:Bn(n),uDrift:Bn(0),uSeed:Bn(t*2.637),uTime:r.uTime,uReflecting:r.uReflecting,uNoise:r.uNoise,uWeather:r.uWeather,uNight:r.uNight,uTexel:r.uTexel},a=new vt({...vd,uniforms:o,vertexShader:sd,fragmentShader:rd}),c=new qt(Rx,a),l=new Pi(Ix(t),new vt({...vd,uniforms:o,vertexShader:od,fragmentShader:ad,blendDst:Un}));for(let f of[c,l])f.layers.set(4),f.frustumCulled=!1,f.renderOrder=f===c?47:48,s.add(f);e.add(s);function u(f,h,d,p=d,v=0,g=1,m=1,y=0){s.position.copy(f),s.visible=g>1e-4,s.visible&&(o.uTurn.value=h,o.uSheetA.value=d.image,o.uSheetB.value=p.image,o.uPlaceA.value=d.place,o.uPlaceB.value=p.place,o.uCropA.value=d.crop,o.uCropB.value=p.crop,o.uChange.value=Ue(v),o.uOpacity.value=Ue(g),o.uHeight.value=n*m,o.uDrift.value=y)}return{show:u,hide(){s.visible=!1},group:s,position:s.position,role:t,height:n}}function Tc(i,e){let t=Math.floor(e),n=(t%i.length+i.length)%i.length;return[i[n],i[(n+1)%i.length],le(.58,1,e-t)]}var tu=(kt-Bt)/4,nu=.077,Lx=19.9,Dx=10.07;function Nx(i,e){let s=(1-.0815*e)/.813;return i<.163?e*i+.5*(s-e)*i*i/.163:i>1-.211?1-.5*s*(1-i)*(1-i)/.211:s*i-.5*.163*(s-e)}function yd(i,e,t){let n=wc(i,!0,"断桥 · 相会"),s=Hs(i,n,0,.826),r=Hs(i,n,1,.779),o=Hs(i,n,2,.874),a=Hs(i,n,5,.885),c=[s,o,r],l=1,u=1,f=yc(t,"meeting",Lx,(p,v)=>{l=p||Math.random()<.587?1:-1,u=p?1:.961+Math.random()*.072});function h(p,v,g){f.update(v*u,g>4.93);let m=f.age;if(n.visible=m>=0&&g>4,!n.visible)return;let y=f.opacity*le(18.95,15.92,m),_=i.eye.matrixWorld.elements[0]>=0?1:-1,x=_*l,w=le(9.755,9.931,m),T=C(nu,Qt(nu)+.012+.003*Q(p*2.46),.017),A=[10.047,10.297,10.536,10.788,11.049,11.369,11.787],R=0;for(;R<A.length-1&&m>=A[R];)R++;let b=le(A[R]-.128,A[R],m);a.show(T,x,e.hug[R],e.hug[R+1],b,w*y);for(let M=0;M<3;M++){let I=c[M],D=I===r,E=I===o?-l:l,L=E===1?Bt:kt,U=L+E*tu,B=E===1?6.524:5.746,F=D?.783:0,z=Math.max(0,m-F),q=Math.min(1,z/B)*tu,V=Dx-B,G=Ue((z-B)/V),K=nu-E*(D?.843:.166),re=Math.abs(K-U),Te=re*Nx(G,tu/B*V/re),Ie=le(.733,1,G),$=L+E*(q+Te),ee=q/.422+Te/.782,ae=_t*ee+M*.672,xe=rt(D?-.331:.131,D?-.288:.017,Ie)+.011*Se(ae)*(1-Ie),ge=z>=B&&G<.877,ze=ge?.031:.012,je=Qt($)+.007+(1-Ie)*ze*(.45-.476*Se(2*ae)),O=y*le(.021,.942,z)*(D?1:1-w),Qe=C($,je,xe),De=I.role,Ne=Tc((ge?e.run:e.walk)[De],ee*4+M*.413);if(D&&z>9.647){let ye=m-10.504,ke=.5-.486*Se(6.54*(ye-1.052))+.024*Q(m*2);ye<.475?Ne=[e.smile[0],e.smile[1],le(.106,.36,ye)]:ye<1.046?Ne=[e.smile[1],e.smile[2],le(.571,.837,ye)]:Ne=[e.smile[2],e.smile[3],ke],Qe.y+=.005*Ue(ye-1)*Q(13.08*ye)}I.show(Qe,_*E,...Ne,O,ge?.952:1,ge?1:0)}}function d(p){if(f.age<0)return null;let v=f.age,g=le(.3,6.95,v),m=le(6.2,11.82,v),y=le(15.8,19.6,v),_=rt(.972,.66,g)-.916*m,x=19.223-7.3*g-8.46*m+4.6*y,w=Ue(.686/Math.min(.686,.816*p),1,1.91),T=rt(w,Math.min(w,1.081),m);return{focus:C(_,1.227+.262*g+.509*m-.239*y,-.079*m),r:x*T,yaw:(.116+.268*m-.12*y)*l,pitch:.337-.09*g-.156*m+.089*y}}return{event:f,cast:c,mesh:n,update:h,shot:d,embrace:a}}var vn=(i,e)=>C(i,Mt(i,e)+.009,e),_d=[C(-.398,2.476,-2.082),C(.174,2.476,-2.245)],su=[[-1.796,2.632],[-1.164,2.724]],iu=vn(1.673,1.04),Ux=i=>{let e=i===0?1:-1,t=C(.134,2.476,-1.922),n=[iu,vn(2.274,.574),vn(2.373,.147)];for(let a=di.length-1;a>=0;a--){let[c,l,u,f,h]=di[a];n.push(C(c-.102*e*Q(h),f+.013,l+.102*e*Se(h)))}n.push(C(.436,2.476,-1.959),C(.297,2.476,-1.963),t);let s=i?[_d[i]]:[C(-.123,2.476,-1.932),C(-.32,2.476,-1.94),_d[i]],r=[iu,vn(.483,1.127),vn(-.38,1.289),vn(-.749,1.746),vn(-1.422,2.142)],o=[iu,vn(1.846,1.355),vn(2.673,1.638),vn(3.59,1.574)];return{tea:[...n,...s],shore:[...r,vn(...su[i])],flowers:[...r,vn(-2.183-.313*i,2.509)],pool:[...o,vn(3.31,2.076),vn(3.585,2.543),vn(3.914,3.078+.241*i)],shade:[...o,vn(3.962+.19*i,1.131-.091*i)]}};function Fx(i,e,t){let n=i[e],s=i[t],r=0;for(;n[r+1]&&n[r+1]===s[r+1];)r++;return[...n.slice(r).reverse(),...s.slice(r+1)]}var vo=i=>Qn(Q(i),Se(i));function bd(i,e,t,n){let s=it(Math.random()*2147483647|0),r=Hs(i,t,n+3,n?.671:.633),o=Ux(n),a=Object.keys(o),c,l,u,f,h,d,p,v,g,m,y,_,x,w,T=C(),A=0,R=0,b,M=-1,I=-1,D=0;function E(){return c==="tea"?n?-Ve*.5+.27:Ve*.5+.29:c==="shore"?Qn((n?-1.74:-1.19)-su[n][0],6.95-su[n][1]):c==="flowers"?-1.956:c==="pool"?1.264:.532}function L(G,K=!1){l=c,m=0,x=l==="tea"?s(9,18):s(5.389,13.589),K&&G==="wander"&&(x=n?s(2.329,4.391):s(5.86,9.119)),f=l==="tea"?"tea":l==="flowers"?"bow":s.pick(n?["gaze","watch","bow","watch"]:["pray","gaze","pray","bow"]),G==="watch"&&(f=n?"watch":"gaze"),u=null,y=s(0,4.272),_=s(2.95,5.05),w=0}function U(G){c=G==="tea"?"tea":G==="watch"?"shore":n?"tea":"shore",L(G,!0),T.copy(o[c].at(-1)),R=c==="tea"?1:0,g=E(),v=A=0,M=I=-1}function B(G){let K=a.filter(re=>re!==l&&(re==="tea"||re!==G.destination));c=l!=="tea"&&s()<.416?"tea":s.pick(K),u=Fx(o,l,c),d=s(.416,.611),h=p=0,m=0,f="walk"}function F(G,K){if(!u)return 0;if(w>0)return w-=G,0;let re=u[h],Te=u[h+1],Ie=Math.abs(re.y-Te.y)>.084&&re.y>.65,$=Te.distanceTo(re),ee=d*(Ie?.769:1),ae=Qn(Te.x-re.x,Te.z-re.z),xe=vo(ae-g),ge=Math.min($-p,G*ee*(.213+.787*Se(xe*.5)**2));p+=ge,v+=_t*ge/(Ie?.498:.361);let ze=p/$;return T.lerpVectors(re,Te,ze),re.y<.664&&Te.y<.664?T.y=Mt(T.x,T.z)+.009:Ie&&(T.y=rt(re.y,Te.y,le(.198,.821,ze))),p>=$-1e-5&&(p=0,h++,h===u.length-1?L(K):T.y<.67&&s()<.153&&(w=s(.658,2.88))),ge}function z(G,K,re,Te,Ie){u||(m+=K,re==="wander"&&m>x?B(Te):m>x&&L(re)),R=Ue(R+K*(f==="tea"?1.05:-1.374));let $=le(0,1,R),ee=R>0?0:F(K,re);K>0&&(A+=(+(ee>1e-5)-A)*(1-Yt(-7.89*K)));let ae=G+(n?84.021:1.953),xe=E();if(u){let je=u[h+1];xe=Qn(je.x-T.x,je.z-T.z)}g+=vo(xe-g)*(1-Yt(-K*(u?7.683:3.861)));let ge=le(.053,.874,Se(m*(_t/_)+y))*$,ze=f==="pray"?le(.342,.963,m)*(1-le(1.766,2.21,m)):0;b={at:T,yaw:g,cycle:v,t:ae,walk:A,sit:$,sip:ge,pray:ze,opacity:Ie}}function q(G,K){if(K&&u){let ke=T.clone().addScaledVector(G,K);T.y<.664?ke.y=Mt(ke.x,ke.z)+.009:T.y<2.38&&(ke.y=Math.max(ke.y,Mt(ke.x,ke.z)+.005)),b.at=ke}let{at:re,yaw:Te,cycle:Ie,t:$,walk:ee,sit:ae,sip:xe,pray:ge,opacity:ze}=b,je=i.eye.matrixWorld.elements,Qe=Q(Te)*je[0]+Se(Te)*je[2]<0?-1:1,De=je[0]>=0?1:-1,Ne=.004*Q($*1.941),ye=ae<=.43&&!(ee>.106&&u)&&f!=="bow"&&f!=="pray";if(ye||(M=-1),ae>.43){let ke=e.sip[n],_e=xe>.464?1:0,Le=_e?le(.507,.935,xe):le(.034,.411,xe);r.show(re,(n?-1:1)*De,ke[_e],ke[_e+1],Le,ze*le(.43,.875,ae),n?.564:.556)}else if(ee>.106&&u){let ke=e.walk[n];r.show(re,Qe,...Tc(ke,Ie*4/_t),ze,1,.249)}else if(ye){let ke=i.eye.position,_e=Qn(ke.x-re.x,ke.z-re.z),Le=vo(Te-_e),Xe=_t/8,nt=(Math.round(Le/Xe)+8)%8,N=performance.now();M<0?I=M=nt:Math.abs(vo(Le-M*Xe))>.539*Xe&&(I=M,M=nt,D=N);let S=e.watch[n],k=le(0,112,N-D);k===1&&(I=M),r.show(re,1,S[I],S[M],k,ze*(1-le(0,.43,ae)),1+Ne)}else{let ke=f==="bow"?le(-.551,-.32,Q($*1.227)):f==="pray"?ge:0,_e=e.rest[n+3];r.show(re,Qe,_e,e.bow[n],ke,ze*(1-le(0,.43,ae)),1+Ne)}}function V(){if(!u)return C();let G=u[h+1].clone().sub(u[h]);return G.y=0,G.normalize()}return{actor:r,place:U,update:z,draw:q,direction:V,get walking(){return!!u},get destination(){return c},get stance(){return f},get at(){return T}}}function Md(i,e,t){let n=wc(i,!1,"松风 · 一僧一道"),s=[bd(i,e,n,0),bd(i,e,n,1)],r=t.monkMode,o=0,a=null;function c(){r=t.monkMode,o=0,a=null;for(let h of s)h.place(r)}function l(h){(h==="monks"&&t.monks||h==="monkMode"&&o===0)&&c()}function u(h,d,p){let v=t.monks&&p>4.519,g=r!==t.monkMode;if(o=Ue(o+d*(v&&!g?1.591:-2.694)),g&&!o&&c(),n.visible=o>0&&p>4.18,!n.visible)return;let m=le(0,1,o);for(let A=0;A<2;A++)s[A].update(h,d,r,s[1-A],m);let[y,_]=s,x=y.at.clone().sub(_.at);x.y=0;let w=x.length(),T=C();if(w<.546&&(y.walking||_.walking)){let A=y.at.y>2.392?.212:.245;if(!a){let E=y.direction().sub(_.direction());E.lengthSq()<.01&&(E=y.direction()),a=C(E.z,0,-E.x).normalize(),a.dot(x)<0&&a.negate()}let R=Qn(a.x,a.z),b=Qn(x.x,x.z),M=y.walking&&_.walking?le(.513,.167,w)*le(.025,.196,A-Math.abs(x.dot(a))):0,I=R+vo(b-R)*(1-M),D=Math.max(w,A);T.set(D*Q(I),0,D*Se(I)).sub(x)}else a=null;y.draw(T,_.walking?.5:1),_.draw(T,y.walking?-.5:-1)}function f(h){c();for(let d=0;d<h*50;d++)u(d*.02,.02,8)}return c(),{mesh:n,guests:s,update:u,change:l,reset:c,preview:f}}function Sd(i,e,t){let n=$f(i,e),s=Xf(i,e,t),r=td(i,n,t),o=e?null:nd(i,n,t),a=null,c=null;function l(){return c||(c=xd(e).then(h=>{e?o=yd(i,h,t):a=Md(i,h,t)}).catch(h=>{throw c=null,h})),c}let u=0;function f(){let h=i.u.uTime.value,d=i.u.uGrow.value,p=Math.min(.121,Math.max(0,h-u));u=h,s.update(h,d),r.update(h,p,d),o?.update(h,p,d),a?.update(h,p,d),n.commit()}return{boats:s,ducks:r,loadActors:l,get walkers(){return a},get cameo(){return o},get actorsReady(){return!!(e?o:a)},update:f,visit:r.visit,change(h){o?.event.change(h),a?.change(h)},sail:s.sail,reset(){s.reset(),r.reset(),o?.event.reset(),a?.reset()},cue(){o?.event.start()}}}var un=i=>document.querySelector(i);function wd(i,e,t,n){let s=un("#controls"),r=un("#mix"),o=un("#mixButton"),a=un("#dusk"),c=un("#still"),l=un(".dock"),u=un("#places"),f=un("#director"),h=un("#settings"),d=Mf(h,{...t,activity:M,dismiss:()=>{A(!1),M()}}),p=!1,v,g=!1,m=!1,y=!1,_=!1,x,w=!1,T=!1;function A(F){d.picker.close(),y=F==="settings",m=F===!0,o.setAttribute("aria-expanded",String(m)),f.setAttribute("aria-expanded",String(y)),r.inert=!m,h.inert=!y,s.classList.toggle("mixing",m),s.classList.toggle("editing",y),y&&d(p)}function R(){A(y?!1:"settings"),M()}function b(){clearTimeout(v),!(g||_&&s.contains(document.activeElement))&&(d.picker.open&&d.picker.close(),s.contains(document.activeElement)&&document.activeElement.blur(),s.classList.remove("show"),A(!1))}function M(){s.hidden=!1,s.classList.add("show"),clearTimeout(v),v=setTimeout(b,d.picker.open?14e3:y?8190:m?4850:n?3270:2860)}function I(){T||(T=!0,M())}function D(){o.hidden||(A(!m),m&&e.activate(),M())}function E(){if(!document.fullscreenEnabled)return;(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>M())}function L(F,z){p!==F&&A(!1),p=F,d(p);let q=p?["晴天","雨天","雪天"]:["白天","黄昏","夜晚"],V=q[(z+1)%3],G=p?"湖心亭":"西湖断桥";a.dataset.hour=(p?["sunny","rain","snow"]:["day","dusk","night"])[z],a.setAttribute("aria-label",q[z]+"，切换到"+V),a.title="切换到"+V+"  ·  N",u.querySelector("span").textContent=G,u.title="切换到"+G+"  ·  B",u.setAttribute("aria-label","切换到"+G),s.dataset.scene=p?"duanqiao":"ting"}function U(F){u.setAttribute("aria-busy",String(F)),M()}function B(F){c.setAttribute("aria-pressed",String(!F)),c.setAttribute("aria-label",F?"暂停动画":"继续动画")}document.addEventListener("fullscreenchange",()=>{un("#full").setAttribute("aria-pressed",String(!!document.fullscreenElement)),un("#full").setAttribute("aria-label",document.fullscreenElement?"退出全屏":"全屏")}),un("#fullLine").hidden=un("#full").hidden=!document.fullscreenEnabled;for(let[F,z]of[["#director",R],["#places",t.swap],["#startView",t.home],["#renew",t.restart],["#still",t.stop],["#full",E],["#mixButton",D]])un(F).addEventListener("click",()=>z());a.addEventListener("pointerdown",F=>{F.button!==0||p||(w=!1,clearTimeout(x),x=setTimeout(()=>{w=!0,t.sunset()},558))});for(let F of["pointerleave","pointercancel","pointerup"])a.addEventListener(F,()=>clearTimeout(x));a.addEventListener("click",F=>{(!w||F.detail===0)&&t.toggle(),w=!1}),s.addEventListener("pointermove",F=>{if(!F.buttons&&F.pointerType==="mouse"){let z=l.getBoundingClientRect();l.style.setProperty("--gleam",Math.round(100*(F.clientX-z.x)/z.width)+"%")}M()}),s.addEventListener("pointerdown",()=>{g=!0,_=!1,M()}),s.addEventListener("click",F=>{let z=F.target.closest("button");z&&!h.contains(z)&&![f,o,un("#speaker"),un("#voice"),un("#balance")].includes(z)&&(A(!1),e.activate()),z&&F.detail>0&&z.getAttribute("aria-expanded")!=="true"&&z.blur(),M()}),s.addEventListener("focusin",M),s.addEventListener("focusout",()=>{_&&M()}),s.addEventListener("input",M),h.addEventListener("scroll",M,{passive:!0});for(let F of["pointerup","pointercancel"])window.addEventListener(F,()=>{g&&(g=!1,M())});return i.addEventListener("pointerdown",F=>{_=!1,A(!1),M(),F.pointerType==="mouse"&&e.activate()}),i.addEventListener("pointerup",()=>e.activate()),i.addEventListener("pointermove",F=>{F.buttons&&s.classList.contains("show")&&b()}),window.addEventListener("blur",()=>{_=!1,g=!1,clearTimeout(x),b()}),addEventListener("keydown",F=>{if(!(F.altKey||F.ctrlKey||F.metaKey)){if(F.key==="Tab"){_=!0,M();return}if(F.key==="Escape"&&s.classList.contains("show")){if(F.preventDefault(),m||y){let z=y?f:o;A(!1),_&&z.focus(),M()}else _=!1,b(),i.focus({preventScroll:!0});return}if(!F.repeat){switch(F.key.toLowerCase()){case"g":R(),_&&y&&h.querySelector(".choice").focus();return;case"r":t.restart();break;case"n":t.toggle();break;case"b":t.swap();break;case"1":t.swap(!1);break;case"2":t.swap(!0);break;case"d":if(p)return;t.sunset();break;case"s":t.photograph();return;case"m":e.toggle(),M();return;case"v":D(),m&&_&&r.querySelector("input").focus();return;case"f":E();break;case" ":if(F.target.tagName==="BUTTON")return;F.preventDefault(),t.stop();break;default:return}e.activate(),M()}}}),{reveal:M,prompt:I,condition:L,speed:B,pending:U,refresh:()=>d(p)}}var Td={url:"./assets/ae153b716baff134.bin",start:1303569,end:1751166,size:3788631};var Ad={url:"./assets/ae153b716baff134.bin",start:3370266,end:3788631,size:3788631};var Ed={url:"./assets/ae153b716baff134.bin",start:0,end:502029,size:3788631};var Cd={url:"./assets/ae153b716baff134.bin",start:502029,end:881082,size:3788631};var Rd={url:"./assets/ae153b716baff134.bin",start:1073700,end:1303569,size:3788631};var Pd={url:"./assets/ae153b716baff134.bin",start:881082,end:906831,size:3788631};var Id={url:"./assets/ae153b716baff134.bin",start:1751166,end:2237355,size:3788631};var Ld={url:"./assets/ae153b716baff134.bin",start:2693520,end:2961981,size:3788631};var Dd={url:"./assets/ae153b716baff134.bin",start:2237355,end:2693520,size:3788631};var Nd={url:"./assets/ae153b716baff134.bin",start:2961981,end:3370266,size:3788631};var Ud={url:"./assets/ae153b716baff134.bin",start:906831,end:1073700,size:3788631};var Fd={lake:27.4,wind:29.3,birds:35.3,crickets:26.5,hush:13.8,rain:29.8,snow:16.2,scull:32,willow:28.6,eaves:11.34};var zd={lake:Td,wind:Ad,birds:Ed,crickets:Cd,hush:Rd,rain:Id,snow:Ld,drop:Pd,scull:Dd,willow:Nd,eaves:Ud},Ac={master:.61,lake:.68,wind:.51,life:.51,hush:.17},Vd="yunting.lake.mix.1",Od="yunting.duanqiao.mix.1",Bd=["lake","life","hush","wind"],ru=.24,ou=window.AudioContext||window.webkitAudioContext,kn=i=>i**1.45;function kd(i=Vd){let e={...Ac,muted:!1};try{let t=JSON.parse(localStorage.getItem(i));if(t){for(let n in Ac)Number.isFinite(t[n])&&(e[n]=Ue(t[n]));e.muted=!!t.muted}}catch{}return e}function Ox(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}function Hd(){let i=kd(),e={},t=[{...i},kd(Od)],n=[...document.querySelectorAll("[data-sound]")],s=document.querySelector("#speaker"),r=document.querySelector("#voice"),o=document.querySelector("#lifeName"),a=new Set,c=!1,l,u,f,h=!1,d,p=!1,v=1,g=0,m=0,y=0,_=0,x=0,w=-1,T=-1;function A(){for(let q of Bd)t[+p][q]=i[q];try{localStorage.setItem(Vd,JSON.stringify({...t[0],muted:i.muted,master:i.master})),localStorage.setItem(Od,JSON.stringify(t[1]))}catch{}}function R(){for(let V of n){let G=i[V.dataset.sound]*100;V.value=String(Math.round(G)),V.style.setProperty("--fill",G+"%"),V.setAttribute("aria-valuetext",Math.round(G)+"%")}let q=c&&i.master>.001;for(let V of[s,r])V.setAttribute("aria-pressed",String(q)),V.setAttribute("aria-label",q?"静音":"开启环境音"),V.dataset.volume=q?i.master>.57?"high":"low":"off"}function b(q,V,G){l&&q.setTargetAtTime(V,l.currentTime,G)}function M(q=.22){if(!h)return;let V=le(.325,.811,y),G={scull:p?v*kn(i.lake)*(.714+.146*_)*(1-.71*g-.49*m):0,willow:p?kn(i.wind)*(.924-.473*g-.66*m):0,eaves:p?kn(i.life)*g*.796:0,lake:(p?1-.383*v:1)*kn(i.lake)*(.837+.144*_)*(1-.437*g-.508*m),wind:(p?.146:1)*kn(i.wind)*(.858-.106*_)*(1-.387*g-.478*m),birds:kn(i.life)*Math.sqrt(1-V)*Ue(1-g-m),rain:kn(i.life)*g*1.133,snow:kn(i.life)*m*1.119,crickets:kn(i.life)*Math.sqrt(V)*.836,hush:kn(i.hush)*.761};for(let K in G){let re=e[K];b(re.gain.gain,G[K],q),re.pan&&K!=="hush"&&b(re.pan.pan,x*({wind:-.068,lake:.221,birds:-.319,crickets:.152,rain:-.034,snow:.086,willow:-.209,scull:.28,eaves:-.177}[K]??0),.24)}}function I(){if(!u)return;clearTimeout(d);let q=c&&!document.hidden&&i.master>0;q&&l.state!=="running"&&l.resume().catch(()=>{}),b(u.gain,q?kn(i.master):0,q?.294:.052),q||(d=setTimeout(()=>{(!c||document.hidden||i.master<=0)&&l.suspend().catch(()=>{})},443))}async function D(){let q=await Promise.all(Object.keys(zd).map(async G=>{let K=zd[G],re=typeof K=="string"?Ox(K):await Mc(K),Te=await l.decodeAudioData(re);return[G,Te]})),V=l.currentTime+.05;for(let[G,K]of q){if(G==="drop"){e.drop=K;continue}let re=l.createBufferSource();re.buffer=K,re.loop=!0,re.loopStart=ru,re.loopEnd=ru+Fd[G];let Te=l.createGain();Te.gain.value=0;let Ie=l.createStereoPanner?.();re.connect(Te),Ie?Te.connect(Ie).connect(u):Te.connect(u),e[G]={gain:Te,pan:Ie,source:re},re.start(V,ru)}h=!0,M(.21),I()}function E(q=!1){if(!(!ou||!q&&i.muted)&&!(c&&l?.state==="running")){q&&(i.muted=!1,i.master<=0&&(i.master=Ac.master),A());try{l||(l=new ou({latencyHint:"playback"}),u=l.createGain(),u.gain.value=0,u.connect(l.destination)),c=!0,l.resume().catch(()=>{}),f?(M(.091),I()):f=D().catch(L),R()}catch(V){L(V)}}}function L(q){console.warn("无法开启环境音",q),c=!1,f=null,R(),s.title="点击重试环境音"}function U(){if(!c||i.master===0){E(!0);return}c=!1,i.muted=!0,R(),I(),A()}function B(q){let V=q.dataset.sound;i[V]=Number(q.value)/100,V==="master"&&i.master===0?(c=!1,i.muted=!0):!c&&i[V]>0&&E(!0),A(),R(),M(.039),u&&b(u.gain,c?kn(i.master):0,.033),c||I()}function F(q,V,G,K=!1,re=0,Te=0,Ie=1){let $=re>.33&&re>Te?"rain":Te>.33?"snow":q>.567?"night":"day",ee={night:"虫声",day:"鸟鸣",rain:"檐雨",snow:"雪风"}[$];if(K!==p||v!==Ie){if(K!==p){for(let ge of Bd)i[ge]=t[+K][ge];R()}document.querySelector("#mixName").hidden=!K,document.querySelector("#lakeName").textContent=K&&Ie?"摇橹":"湖水",document.querySelector("#windName").textContent=K?"柳风":"林风"}o.textContent!==ee&&(o.textContent=ee,o.parentElement.dataset.sky=$);let ae=Ue(1-V/(K?23:36)),xe=Math.sin(G);p===K&&v===Ie&&ae===_&&q===y&&x===xe&&g===re&&m===Te||p===K&&l?.state==="running"&&l.currentTime-w<.079||(l&&(w=l.currentTime),p=K,v=Ie,_=ae,y=q,x=xe,g=re,m=Te,c&&M())}function z(q){if(!h||!c||i.lake<.01||document.hidden||l.currentTime-T<.35||a.size>=3)return;T=l.currentTime;let V=l.createBufferSource(),G=l.createGain();V.buffer=e.drop,V.playbackRate.value=.86+.183*Math.random(),G.gain.value=kn(i.lake)*.67;let K=l.createStereoPanner?.();V.connect(G),K?(K.pan.value=Ue(q,-.75,.75),G.connect(K).connect(u)):G.connect(u),a.add(V),V.onended=()=>{a.delete(V),V.disconnect(),G.disconnect(),K?.disconnect()},V.start()}if(ou){s.addEventListener("click",U),r.addEventListener("click",U);for(let q of n)q.addEventListener("input",()=>B(q));document.addEventListener("visibilitychange",I),addEventListener("pageshow",I),document.querySelector("#balance").addEventListener("click",()=>{Object.assign(i,Ac),A(),R(),M(),I()}),R()}else for(let q of[s,document.querySelector("#mixButton"),document.querySelector("#soundLine")])q.hidden=!0;return{toggle:U,activate:E,update:F,splash:z}}function Gd(i){let e=new At("林外浮图",18e3,!1),t=it(583503),n=gi.clone();n.y=0;let s=fe(6370346),r=fe(3555145),o=fe(5857383),a=fe(15255445),c=fe(11774099),l=fe(12881475),u=fe(3090215),f=fe(11171409),h=(y,_=0,x=0)=>de(n,Pe(_,x,y)),d=.3911,p=y=>d+Ve*y/4,v=(y,_,x,w,T=_)=>wr(e,h(y),_,x,8,d,w,T);e.bud(n,0,0,hi),v(7.12,2.21,1.866,c,2.08),v(8.96,2.28,.194,c),v(9.138,2.186,.099,c);for(let y=0;y<5;y++){let _=1-y*.063,x=9.226+y*1.194,w=x+.548,T=1.285*_,A=1.662*_,R=2.034*_;e.kind=an,v(x-.14,A,.137,u),v(x,T,.763,a),v(x-.024,A,.043,f),v(w-.048,A,.128,s,A+.133);for(let D=0;D<8;D++){let E=p(D),L=p(D+1),U=(F,z,q)=>Ze(h(F,E,z),h(F,L,z),q);at(e,h(x,E,A*.922),h(w,E,A*.922),.054,s,8,.049),at(e,h(x+.006,E,A),h(x+.221,E,A),.027,s,6),at(e,h(x+.215,E,A),h(x+.215,L,A),.017,f,6);for(let F=0;F<4;F++){let z=(F+.517)/4;at(e,U(x,A,z),U(x+.221,A,z),.011,s,4)}let B=(F,z)=>U(F,T+.01,z);e.kind=cs,e.face(B(x+.044,.181),B(x+.044,.819),B(w-.064,.819),B(w-.064,.181),u),e.kind=an;for(let F of[.181,.339,.5,.661,.819])gt(e,B(x,F),B(w,F),.027,.031,s);gt(e,h(w-.081,E,A*.903),h(w-.081,L,A*.903),.092,.086,f),gt(e,h(w-.062,E,A),h(w+.116,E,R*.99),.092,.072,s)}let b=y===4,M=b?.621:.486,I=b?.108:.935*_;for(let D=0;D<8;D++){let U=function(F,z){let q=F/7,V=z/10,G=2*V-1,K=M*Xt(1-q,1.907)+.038*q+.156*G*G*Xt(q,3),re=I+(R-I)*q;return Ze(h(w+K,E,re),h(w+K,L,re),V)},E=p(D),L=p(D+1);e.kind=ao;for(let F=0;F<10;F++){let z=Ee(r,t(.861,1.161));for(let G=0;G<7;G++)e.face(U(G,F),U(G+1,F),U(G+1,F+1),U(G,F+1),z);let q=U(7,F),V=U(7,F+1);e.face(q,V,te(V,0,-.079),te(q,0,-.079),o),e.face(te(q,0,-.079),te(V,0,-.079),h(w-.044,L,A*.713),h(w-.044,E,A*.713),u)}let B=Array.from({length:8},(F,z)=>U(z,0));B.push(te(h(w+.297,E,R+.09),0,.044)),ut(e,B,.037,o,7),e.kind=ei,ct(e,h(w+.117,E,R),.041,.074,.041,l,8,5)}}e.kind=ei,at(e,h(15.119),h(15.806),.096,l,12,.027);for(let y=0;y<6;y++){let _=15.153+y*.069;at(e,h(_),h(_+.044),.181-.016*y,y%2===0?o:l,12,.116-.012*y)}ct(e,h(15.643),.076,.082,.076,l,12,7);let g=new vt({uniforms:{...i.u,uAxis:{value:gi}},side:Rt,vertexShader:`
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
   }`}),m=e.finish(g);m.renderOrder=19,m.layers.set(2),i.westWorld.add(m)}var Wd=`attribute vec4 aSeed;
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
`;var qd={transparent:!0,depthWrite:!1,depthTest:!0,blending:rs,blendSrc:ji,blendDst:Qi,blendSrcAlpha:os,blendDstAlpha:Un},kx=`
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
`;function au(i,e,t){let n=e?t?14300:25600:t?12200:20300,s=new Ps;s.setAttribute("position",new tn([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let r=it(e?88315:11432),o=new Float32Array(4*n);for(let c=0;c<o.length;c++)o[c]=r();s.setAttribute("aSeed",new ns(o,4)),s.instanceCount=n;let a=new vt({...qd,side:Rt,forceSinglePass:!0,uniforms:i,defines:e?{RAIN:1}:{},vertexShader:Wd,fragmentShader:kx});return new qt(s,a)}var Vx=`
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
`,Hx=`
 varying float energy;
 void main(){
  vec2 xy=(gl_PointCoord-.5)*2.;
  float f=dot(xy,xy);
  float halo=.062*exp(-f*4.7)+.25*exp(-f*24.5)+.18*exp(-f*103.);
  gl_FragColor=vec4(vec3(1.,.467,.131)*halo*energy,1.);
 }
`;function Gx(i){let e=new jt;return e.setAttribute("position",new en(new Float32Array(12),3)),e.setAttribute("indexLamp",new tn([0,1,2,3],1)),new Pi(e,new vt({...qd,blendSrc:Un,blendDst:Un,uniforms:i,vertexShader:Vx,fragmentShader:Hx}))}var Wx=`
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
`;function qx(i){let e=au(i,!1,!0);return e.geometry.instanceCount=72,e.material.vertexShader=Wx,e}function Xd(i,e){let{u:t,eye:n,westWorld:s}=i,r=au(t,!0,e),o=au(t,!1,e),a=Gx(t),c=qx(t),l=[a,r,o,c],u=["灯晕","烟雨","飞雪","落英"];return n.layers.enable(3),l.forEach((f,h)=>{f.layers.set(3),f.name=u[h],f.frustumCulled=!1,f.renderOrder=50+h,s.add(f)}),function(){let h=t.uWeather.value,d=t.uTouch.value;a.visible=h.x+h.y>.005,r.visible=h.x>.005,o.visible=h.y>.005,c.visible=d.y>1.7&&Math.abs(d.z)>1.24&&t.uTime.value-d.w<4.42}}var Kd=fe(11379607),Yd=fe(14734534),Zd=fe(7630691),Xx=fe(7235160),jd=i=>.181+Nt(.746,Ke(i)*.084),Jd=i=>.836+Nt(1.535,Ke(i)*.096),Qd=(i,e,t)=>C(i,-.18-e*.07,t);function Yx(i,e,t,n,s,r,o,a,c){let l=m=>Math.abs(m)<ks+.135?.006+(ho+.148)*Math.sqrt(1-(m/(ks+.135))**2):-.4,u=yt(0,Ke(e)),f=yt(0,Ke(t)),h=Nt(u,f)<1.67?10:3,d,p=[];for(let m=0;m<=h;m++){let y=rt(e,t,m/h),_=yt(r,l(y)),x=Nt(o,Qt(y)-.074);_>x+.015||p.push([y,_,yt(_+.003,x)])}if(p.length<2)return;let v=(e+t)*.5;i.bud(Qd(v,r,n),jd(v)+.234*r,.935,Bi);let g=n+s*c;for(let m=0;m<p.length;m++){let[y,_,x]=p[m],w=m===0||m===p.length-1?.009:0,T=s*(.004+Ye(y*4,o*6)*.009-w),A=[C(y,_,n-.029*s),C(y,_,g+T-s*.009),C(y,_+.011,g+T),C(y,yt(_+.011,x-.011),g+T),C(y,x,g+T-s*.011),C(y,x,n-.029*s)];if(d)for(let R=0;R<5;R++)i.face(d[R],d[R+1],A[R+1],A[R],R===2?a:Ee(a,R<2?.78:1.04));else i.face(A[0],A[1],A[4],A[5],Ee(a,.75));m===p.length-1&&i.face(A[0],A[1],A[4],A[5],Ee(a,.761)),d=A}}function Zx(i,e){let t=o=>Math.abs(o)<=ks+.061?.01+(ho+.067)*Math.sqrt(1-(o/(ks+.061))**2):-.38;for(let o=0;o<310;o++){let a=rt(Bt,kt,o/310),c=rt(Bt,kt,(o+1)/310),l=(a+c)*.5,u=Qt(a)-.068,f=Qt(c)-.068,h=t(a),d=t(c);i.bud(Qd(l,0,0),jd(l),1.02,Bi);for(let p of[-1.088,1.088])i.face(C(a,h,p),C(c,d,p),C(c,f,p),C(a,u,p),Xx);i.face(C(a,u,1.088),C(c,f,1.088),C(c,f,-1.088),C(a,u,-1.088),Zd),i.face(C(a,h,1.088),C(c,d,1.088),C(c,d,-1.088),C(a,h,-1.088),Zd)}for(let o of[-1,1]){let a=-.193;for(let c=0;c<11;c++){let l=e(.146,.219);for(let u of[-1,1]){let f=0;for(;f<(u<0?-Bt:kt);){let h=Nt(f+e(.359,.789),u<0?-Bt:kt),d=1.088*o;if(a<Qt(f*u)+.072){let p=Je(7433566,11840148,e());Yx(i,u*(f+.003),u*(h-.003),d,o,a+.004,a+l-.004,p,e(.032,.068))}f=h}}a+=l}}let r=31;for(let o=0;o<r;o++){let a=o*Ve/r+.0018,c=(o+1)*Ve/r-.0018,l=o===15,u=(h,d,p)=>C((ks+p)*Se(h),.021+(ho+p)*Q(h),d),f=.283+.546*(1-Ke(2*o/(r-1)-1));for(let h=0;h<9;h++){let d=h===0||h===8,p=rt(-1.207,1.207,h/9)+.002,v=rt(-1.207,1.207,(h+1)/9)-.002;l&&d&&(h===0?p-=.028:v+=.028);let g=l?.197:e(.144,.161),m=d?Je(12301473,14998734,e()):Je(7895407,11971995,e()),y=(D,E)=>u(D,E,g),_=(D,E)=>u(D,E,0),x=_(a,p),w=_(c,p),T=_(c,v),A=_(a,v),R=y(a,p),b=y(c,p),M=y(c,v),I=y(a,v);if(i.bud(te(Ze(x,A,.5),0,-1.52),f+e.n(.047),.847,d?ki:Bi),i.face(x,w,T,A,Ee(m,.82)),i.face(x,A,I,R,m),i.face(w,T,M,b,m),i.face(R,b,M,I,m),d){i.face(x,w,b,R,m),i.face(T,A,I,M,m);for(let D of[-1,1]){if(h===0&&D===1||h===8&&D<0)continue;let E=D<0?p:v;i.face(u(a,E,.021),u(c,E,.021),u(c,E+.008*D,.038),u(a,E+.008*D,.038),Ee(m,1.121))}}}}for(let o of[-1,1])for(let a of[-1.161,1.161]){i.bud(C(o*1.564,-.354,a),.23,.836,Bi);for(let c=0;c<3;c++)Ot(i,C(o*1.552,-.136+.14*c,a),c===2?.237:.286,.135,.31,Ee(Kd,e(.71,1.061)))}}function $d(i,e,t,n,s,r,o,a,c=.009){let l=(p,v,g=0)=>C(p,o(p)+g,v),u=(p,v)=>[l(e+p,n+p,v),l(e+p,s-p,v),l(t-p,s-p,v),l(t-p,n+p,v)],f=u(c,0),h=u(0,-c),d=u(0,-r);i.face(...f,a);for(let p=0;p<4;p++){let v=(p+1)%4;i.face(f[p],f[v],h[v],h[p],Ee(a,.976)),i.face(h[p],h[v],d[v],d[p],Ee(a,.811))}}function Ec(i,e,t,n,s=!0){let r=[-.966,-.634,-.213,.209,.596,.966],o=s?Qt:a=>a<0?.703+.016*Ye(a*.9,3):.685+.011*Ye(a*.478,6);for(let a=0;a<r.length-1;a++){let c=t;for(;c<n-.031;){let l=Nt(n,c+(s?e(.486,1.11):e(.666,1.428))),u=Je(11972003,15196117,e(.13,.991)),f=e(-.006,.006),h=r[a]+e(.001,.005),d=r[a+1]-e(.001,.004);i.bud(C((c+l)/2,s?-.037:.16,(h+d)/2),Jd(c)+e.n(.066),.781,pc),$d(i,c+.002,l-.002,h,d,.11,p=>o(p)+f,u,.005),c=l}}if(s)for(let a of[-1,1])for(let c=Bt;c<kt-.026;){let l=Nt(kt,c+e(.57,.998));i.bud(C((c+l)*.5,-.123,a*1.06),Jd(c),.796,ki),$d(i,c+.003,l-.003,a>0?.964:-1.174,a>0?1.174:-.964,.131,u=>o(u)+.035,Je(12169895,14340291,e())),c=l}}function Jx(i,e){let t=(n,s,r)=>{let o=r?1.34:1,a=C(n,Qt(n)+.017,s),c=Ee(Yd,e(.8,.969));i.bud(a,1.777+.059*Ke(n)+e.n(.069),.655,ki),Ot(i,te(a,0,.041),.112*o,.061,.118*o,Ee(c,.77)),Ot(i,te(a,0,.143),.081*o,.197*o,.083*o,c),Ot(i,te(a,0,.246*o),.095*o,.03,.096*o,Ee(c,1.09)),Ot(i,te(a,0,.265*o),.079*o,.018,.081*o,c)};for(let n of[-1,1]){let s=n*Er,r=[Bt,-4.295,4.271,kt],o=[];for(let a=0;a<3;a++){let c=r[a],l=r[a+1],u=Math.round((l-c)/.612);for(let f=0;f<u;f++)o.push({x:rt(c,l,f/u),lamp:!f&&a>0})}o.push({x:kt,lamp:!1});for(let a=0;a<o.length;a++){let{x:c,lamp:l}=o[a];if(l||t(c,s,a===0||a===o.length-1),a>0){let u=o[a-1].x,f=C(c,Qt(c)+.191,s),h=C(u,Qt(u)+.191,s);i.bud(te(h,0,-.134),1.986+.062*Ke(c)+e.n(.062),.658,ki),gt(i,f,h,.063,.084,Je(12892331,14142654,e())),gt(i,te(f,0,.042),te(h,0,.042),.07,.016,Ee(Yd,.91)),gt(i,te(f,0,-.121),te(h,0,-.121),.069,.038,Ee(Kd,.93))}}}}function $x(i,e){let t=fe(2632230),n=fe(6051910),s=fe(8549979);for(let[r,o,a]of Cr){let c=C(r,Qt(r)+.022,o),l=(h,d=0,p=0)=>de(c,Pe(d,p,h*a)),u=fe(10656135);i.bud(c,1.931,.59,ki),Ot(i,l(.045),.247,.123,.245,u),Ot(i,l(.092),.221,.033,.227,Ee(u,1.24)),Ot(i,l(.115),.194,.035,.196,u);let f=(h,d,p,v,g,m=12)=>at(i,l(h),l(d),p,g,m,v);i.bud(l(.065),2.131,.849,$l),f(.119,.153,.105,.096,t),f(.153,.161,.09,.089,s),f(.16,.199,.077,.059,n),f(.195,.304,.052,.037,t),f(.302,.77,.032,.024,t);for(let h=0;h<_t;h+=Ve*.25)at(i,l(.19,h,.047),l(.313,h,.033),.006,n,5,.0034);for(let h of[.285,.323,.686,.735])f(h,h+.012,.046,.042,n);f(.747,.78,.023,.073,t),f(.78,.808,.071,.078,n,6),i.bud(l(.71),2.707,.583,cs),wr(i,l(.807),.078,a*.113,6,Ve/6,fe(15915684),.103),i.kind=$l;for(let h=0;h<6;h++){let d=h*Ve/3+Ve/6;at(i,l(.789,d,.08),l(.933,d,.11),.0093,t,6),at(i,l(.915,d,.141),l(.939,d,.129),.0062,n,5),ct(i,l(.935,d,.133),.008,.01,.008,s,6,3)}f(.915,.93,.128,.144,t,6),f(.926,.936,.145,.138,s,6),f(.935,.978,.14,.032,n,6);for(let h=0;h<6;h++){let d=Ve/3*h;at(i,l(.934,d,.14),l(.98,d,.032),.0059,t,6)}f(.977,.985,.043,.032,s),ct(i,l(.992),.025,.03,.025,t,11,6),f(1,1.044,.018,.003,s)}}function Kx(i,e,t){for(let n of[-1,1]){for(let s=0;s<286*t;s++){let r=e(Bt,kt),o=Ye(r*.851,n*.338)+.52*Ye(r*.237+2,1.143);if(o<-.223&&e()>.36)continue;let a=Qt(r),c=C(r,a-.04,n*1.149),l=e(.123,.548)*(.74+.39*o),u=e.n(.231),f=d=>te(c,u*d+.036*Q(d*5.677+r),-.012-l*d*d,n*(.047+.079*d+.031*Q(d*5.7))),h=2.844+Ke(r)*.09+e.n(.397);i.bud(c,h,.967,Sn),ut(i,[c,f(.21),f(.39),f(.72),f(1)],e(.004,.011),fe(4934180),4);for(let d=0;d<14;d++){let p=(d+e())/14,v=f(p),g=Je(3033117,10791491,e(.21,.951));i.bud(v,h+.471+.512*p,.591,Jt),Gt(i,v,C((d%2?-1:1)*e(.032,.099),e(-.096,.026),n*e(.012,.057)),e(.021,.054),g,.226+p*.327,e.n(1.32),!0)}}for(let s=0;s<2150*t;s++){let r=e(Bt,kt),o=n*e(.914,.984),a=e.a(),c=C(r,Qt(r)-.024,o),l=e(.015,.062)+.042*Ye(r*2.914,o*.521);i.bud(c,2.54+Ke(r)*.069+e.n(.49),.751,An),Gt(i,c,Pe(a,e(.02,.091),l+.021),e(.004,.018),Je(3162913,10594626,e()),.21,e.n(.731),!0)}}}function e0(i=1){let e=new ln("断桥石拱",159e3),t=it(190492);return Zx(e,t),Ec(e,t,Bt,kt),Jx(e,t),$x(e,t),Kx(e,t,i),e}function t0(i,e,t,n,s){let r=(t-e)/n,o=e<0,a=c=>{let l=[On(c,-1),On(c,0),On(c,1)];return u=>{let f=l[1+Math.sign(u)],h=f*u;return C(c,gn(c,h,f),h)}};for(let c=0;c<=n;c++){let l=e+r*c,u=a(l),f=a(l+.023),h=a(l-.023);for(let d=0;d<=s;d++){let p=2*d/s-1,v=u(p),g=u(p+.002).sub(u(p-.002)).cross(f(p).sub(h(p))).normalize(),m=.465+.287*Ye(v.x*1.61,v.z*1.43)+.329*Zt(v.x*.488,v.z*.821),y=Je(3029015,9737789,Ue(m));y.lerp(fe(10783598),.787*le(1.48,1.08,Ke(v.z))),y.lerp(fe(7957592),le(.354,.014,v.y));let _=o?.28+.024*(-l-8.5):.316+.019*(l-10),x=i.point(v,g,y,0,0,0,C(l,-.41,v.z),_,.976,Mr);c*d>0&&i.quad(x-s-2,x-s-1,x,x-1)}}if(!o)for(let c of[-1,1]){let l=f=>On(f,c)*c,u=it(470+c);for(let f=e;f<t-.003;){let h=Nt(t,f+(f<11.25?.074:u(.47,.883)));i.bud(C((f+h)*.5,-.066,l(f)),.118+.018*f,1.138,Bi);for(let d=0;d<5;d++){i.kind=d===4?ki:Bi;let p=d*.16-.047,v=d===4?.19:.146,g=d===4?Je(12102812,14735302,u()):Je(6052426,10128766,u());gt(i,C(f,p,l(f)),C(h,p,l(h)),v,d===4?.107:.157,g)}f=h}for(let f=11;f<t;f+=.786){let h=c*1.009;i.bud(C(f,.316,h),1.02+.01*f,1.02,ki),gt(i,C(f,.68,h),C(f+.781,.68,h),.121,.071,fe(13221801))}}}function jx(i,e){for(let t=0;t<362;t++){let n=e()<.718?1:-1,s=e(-19.3,Bt-.04),r=n*(On(s,n)+e(-.743,.155)),o=e(.059,.417),a=gn(s,r)-.106;Ui(i,e,C(s,a,r),o*e(.69,1.34),o*e(.49,1.17),o,e.a(),e.pick([7694675,12495507,10656387,11775648,8616552]),o>.271?5:3,{bank:!0})}for(let[t,n,s,r,o]of[[-9.28,2.36,.397,.322,.44],[-9.738,2.954,.43,.39,.4],[-10.24,3.148,.576,.336,.415],[-10.783,3.513,.476,.39,.548],[-11.963,4.287,.427,.682,.79],[-13.11,4.764,.591,.536,.515],[-12.667,3.76,.598,.452,.292]])Ui(i,e,C(t,gn(t,n)-.053,n),s,r,o,e.a(),e.pick([12367271,10524035,11446681]),12,{bank:!0});for(let t=0;t<i.len;t++){let n=t*18;i.data[n+10]-=656,i.data[n+12]=Math.round(2048*(.29-.038*i.data[n]/512)),i.data[n+13]=7971}}function*Qx(i,e,t){let n=Math.floor(14026*t);for(let s=0;s<n;s++){s&&s%288===0&&(yield);let r=e()<.65?e(-16.3,Bt-.01):e(kt+.31,39.5),o=e()<.566?1:-1,a=On(r,o),c=o*e(1.063,a),l=gn(r,c);if(l<-.025||Ke(c)>a-.067)continue;let u=C(r,l-.025,c),f=e(.09,.231)*(.831+.37*Ye(r*4.36,c*4.36)),h=Ue(.5+.34*Ye(r*1.376,c*1.286)+e.n(.341)),d=Je(2640417,10397246,h),p=1.792+.028*Ke(r)+e.n(.616);i.bud(u,p,.946,An);for(let v=0;v<5;v++){let g=e.a(),m=f*e(.5,1.32),y=Pe(g,e(.026,.089),m),_=Pe(g+Ve*.5,(v===0?.019:.011)*e(.618,1.512)),x=Pe(g,1,.54),w=de(u,Pe(e.a(),e(0,.086))),T=de(w,y),A=i.point(de(w,_),x,Ee(d,.48),0,1,0);i.point(de(w,_,-1),x,Ee(d,.64),0,-1,0),i.point(T,x,Ee(d,e(.97,1.441)),m*2.9,0,1),i.tri(A,A+1,A+2)}if(s%9===0)for(let v=0;v<8;v++){let g=e.a();i.kind=Jt,Gt(i,u,Pe(g,e(.054,.208),e(.035,.172)),e(.014,.034),Je(2177814,8165690,e()),.385,e.n(.818),!0)}}for(let s=0;s<261*t;s++){s%20===0&&(yield);let r=s%2===0?e(-15.604,Bt-.11):e(11.44,32.61),o=s%3===1?-1:1,a=o*e(1.24,On(r,o)-.018),c=C(r,gn(r,a)-.028,a);if(!(c.y<.12))for(let l=0;l<4;l++){let u=l*2.41+e.n(.433),f=de(c,Pe(u,e(.029,.211),e(.117,.35))),h=3.33+e(0,1.651);i.bud(c,h-.56,.647,An),ls(i,c,f,.0048,fe(6520893),.44),i.bud(f,h,.91,fi),Bs(i,e,f,Pe(e.a(),e(.05,1),1).normalize(),e(.022,.042),l===1?3:0,.44)}}}function n0(){let i=new ln("西湖荷叶",8200),e=it(4184),t=[[-8.87,4.81,.923,.534,31],[-9.96,4.91,.47,.59,17],[-3.24,6.05,.569,.51,17],[-4.23,4.237,.29,.39,8],[-8.566,8.3,.34,.39,6],[6.371,1.461,1.512,.28,21],[-4.446,-1.445,1.431,.187,11],[-11.479,-7.781,1.211,.79,37],[17,-3.455,2.09,.432,39],[19.08,3.7,2.23,.44,34],[22.81,4.172,1.47,.522,17],[31.2,3.96,2.46,.511,28],[3.218,-4.767,.56,.717,11],[-6.541,-1.412,.79,.344,18],[1.963,1.806,.36,.32,8]];for(let[n,s,r,o,a]of t){let c=[];for(let l=0;l<a;l++){let u=e.a(),f=Fn(e()),h=C(n+r*Se(u)*f,e(.01,.024),s+o*Q(u)*f),d=e(.048,.141);mc(h.x,h.z)>-.063||c.some(p=>p.distanceTo(h)<d*.915)||(c.push(h),i.bud(te(h,0,-.096),2.16+e(0,1.838),e(1.23,1.881),Sr),Tr(i,e,h,d,Je(4411676,9676864,e()),e.n(.094),e.n(.093),!0))}}return i}function e2(i,e){let t=fe(8943971);for(let r of[3.57,4.42])for(let o=33.75;o<=36;o+=.535)i.bud(C(o,-.4,r),1.453,1.34,Bi),Ot(i,C(o,.22,r),.41,.724,.42,Ee(t,e(.814,1.14)));for(let r=0;r<12;r++){let o=33.593+r*.224;i.bud(C(o,-.241,3.827),2.12+r*.05,.72,pc),Ot(i,C(o,.603,3.844),.219,.132,1.589,Ee(n2,e(.87,1.15)))}let n=fe(5589816),s;for(let r=0;r<=32;r++){let o=r/32,a=C(12.817+23.11*o,.005,5.414+3.79*Q(Ve*o)-.634*o+.088*Ye(r*.841,1.3)),c=te(a,0,e(.069,.21));i.bud(te(a,0,-.08),2.811+o*.869,.674,an),at(i,te(a,0,-.076),c,.024,n,6,.021),at(i,c,te(c,0,.019),.022,fe(12101256),6),s&&gt(i,s,te(c,0,-.033),.006,.006,fe(11970697)),s=te(c,0,-.033)}}function*t2(i,e,t){let n=[[-11.64,3.523,.438],[-12.309,3.284,.495],[-11.424,3.913,.244],[-10.971,2.466,.338],[-11.849,1.766,.351],[-9.881,1.647,.376],[-13.163,2.329,.427],[-13.637,3.591,.338],[-10.571,-1.829,.521],[-13.291,-2.949,.59],[-14.266,-1.619,.448],[-15.411,1.776,.634],[11.165,1.63,.352],[11.694,2.482,.425],[12.586,1.557,.374],[11.823,-2.281,.358],[13.012,-1.941,.377],[15.314,2.25,.631],[15.952,-1.887,.33]];for(let s=0;s<96;s++){let r=s<51?e(-21,-9.33):e(12.6,46),o=s%2?1:-1;n.push([r,o*e(1.42,On(r,o)-.354),e(.203,.477)])}for(let[s,r,o]of n){yield;let a=C(s,gn(s,r)-.056,r);if(a.y<.23||Ke(r)<1.044+o*.681)continue;let c=Je(1848606,6649910,e()),l=1.627+e(.13,1.146)+.014*Ke(s),u=e(0,10),f=(v,g)=>{let m=Se(v*Ve*.533),y=Q(v*Ve*.533),_=Pe(g,y,m),x=1+.112*Ye(_.x*2.44+u,_.z*2.34)+.054*Ye(_.y*4.2+u,_.x*6);return[de(a,Pe(g,y*o*x,(.263+.813*m)*o*x)),_]},h=t>.6?16:12,d=t>.6?8:6;i.bud(a,l,.933,co);for(let v=0;v<=d;v++)for(let g=0;g<=h;g++){let m=_t*g/h,[y,_]=f(v/d,m),x=i.point(y,_,Ee(c,.59+.173*e()+.241*_.y),0,0,.8);v*g&&i.quad(x-h-2,x-h-1,x,x-1)}let p=Math.ceil(t*o*694);for(let v=0;v<p;v++){let g=e.a(),m=Fn(e()),[y,_]=f(m,g),x=de(y,_,o*e(.051,.178)),w=Je(1652508,9151035,Ue(.354+.337*_.y+e.n(.361)));for(let T=0;T<3;T++)i.bud(te(y,0,-.086),l+.611+e.n(.157),.852,co),Gt(i,Ze(y,x,.396),Pe(g+T*2.418,e(.031,.081),e(-.019,.081)),e(.012,.027),Ee(w,e(.847,1.109)),.21,e.n(1.329),!0)}}}function i0(){let i=new ln("雪中浮索",650),e=it(1893),t=fe(4739163),n=fe(9733240),s;for(let r=0;r<=16;r++){let o=1.138+.937*r,a=2.531-.00154*o*o*o*.352+e.n(.06),c=e(.092,.157),l=C(a,c,o);if(i.bud(C(a,-.11,o),2.42+.04*r,.71,an),at(i,te(l,0,-.19),l,.017,t,6,.014),at(i,l,te(l,0,.027),.019,fe(15003377),6),s){let u=te(Ze(s,l,.5),-.022,-.026,0);ut(i,[s,u,l],.0042,n,4)}s=l}for(let r=0;r<i.len;r++)i.data[18*r+15]+=512;return i}var n2=fe(12169121);function s0(){let i=new ln("白堤",104e3),e=new ln("叠石",53e3),t=it(204610);return t0(i,-31.9,Bt-.002,167,94),t0(i,kt+.002,62.78,209,52),Ec(i,t,-31.9,Bt+.089,!1),Ec(i,t,kt-.009,62.7,!1),e2(i,t),jx(e,t),[i,e]}function*r0(i){let e=new ln("堤岸草木",Math.ceil(71e4*i));return yield*Qx(e,it(24176),i),yield*t2(e,it(23789),i),[e]}var i2=[[1453085,5468973,10531911],[2044443,7768365,12239448],[2439465,5272630,10335308],[1584159,4680237,10399318],[1584674,5798200,11712083]],cu=[[-12.263,2.608,3.518,1.514,0],[-14.926,1.977,2.795,1.243,1],[-15.335,2.276,3.962,1.731,2],[-10.839,2.052,2.123,.939,3],[-9.915,1.469,.723,.466,2],[-10.788,-2.033,3.311,1.224,3],[-12.355,-2.277,3.144,1.538,0],[-14.466,-2.359,3.82,1.589,1],[-16.791,-2.61,4.034,1.628,0],[-16.996,3.822,3.998,1.593,3],[-17.69,-4.54,4.244,2.297,4],[-19.844,2.78,4.479,1.842,2],[-20.721,-2.48,4.23,1.491,1],[-23.477,-3.01,3.76,2.27,3],[-24.888,2.691,3.231,1.754,1],[11.31,-2.198,2.741,1.334,2],[11.495,1.946,2.724,1.535,0],[13.153,2.496,2.907,1.386,1],[13.836,-2.405,3.392,1.234,2],[15.927,-1.888,2.883,1.385,0],[15.866,2.022,3.382,1.203,2],[18.279,2.196,3.801,1.662,1],[18.723,-2.31,3.1,1.328,3],[20.975,2.293,3.276,1.413,4],[21.49,-2.157,3.589,1.318,1]];for(let i=0;i<13;i++){let e=23.304+i*2.878;for(let t of[-1,1])cu.push([e+.385*t,2.163*t+.135*Q(i),3.396+.438*Se(.87*e+2*t),1.47+.148*Q(e*2.7+t),(i+(t+1))%5])}function s2(i,e,t,n,s){let[r,o,a,c,l]=t,u=it(55773+s*717),f=it(2111+s*120),h=r<0&&r>-17||r>10&&r<14,d=r>24||r<-17,p=h?10:d?8:9,v=h?1:d?.639:.883,g=C(r,gn(r,o)-.117,o),m=r>10,y=1.63+.024*Ke(r)+u(-.16,.39),_=a*u(.0227,.0368),x=u.a(),w=fe(5719858,u(.76,1.21)),T=(E,L=0,U=0)=>de(de(g,Pe(x,a*.124*E,a*E)),Pe(U,L)),A=[g,T(.096,a*.021,x-1.4),T(.186,a*.031,x-1.87),T(.329,a*.021,x-1.127),T(.446,a*.03,x+.211),T(.614,a*.054,x+1.52),T(.793,a*.069,x+1.47)],[R,b,M]=i2[l];function I(E,L,U,B,F,z){i.bud(E[0],B,F,Sn),ut(i,E,L,U,z,{bark:z>=8})}I(A,[1.693,1.21,1.014,.912,.703,.425,.131].map(E=>_*E),w,y,1.177,h?16:9);for(let E=0;E<6;E++){let L=E*2.39+r,U=de(g,Pe(L,_*1.528,.164)),B=de(g,Pe(L+.153,_*u(1.681,3.772)));B.y=gn(B.x,B.z)-.046,I([A[1],U,B],[_*.675,_*.409,.009],w,y,.686,7)}let D=u.a();for(let E=0;E<p;E++){let L=E/(p-1),U=E*2.39996+D,B=u(.334,1.11),F=E<5?3:4,z=Ze(A[F-1],A[F],u(.48,1)),q=c*((1-L*.716)*u(.666,1.097)),V=T((m?.411:.468)+.381*L+u(-.091,.085),q,U),G=de(Ze(z,V,.462),Pe(U+Ve/2,u.n(.149),a*u(.02,.076))),K=de(Ze(G,V,.531),Pe(U-Ve/2,u.n(.106),a*u(-.014,.046))),re=y+.697+L*.189+u.n(.14);I([z,G,K,V],[.597,.361,.235,.074].map(Ie=>_*Ie),Ee(w,u(.677,1.08)),re,.831,h?8:6);let Te=h?6:d?4:5;for(let Ie=0;Ie<Te;Ie++){let $=U+(Ie===0?0:(Ie%2===0?1:-1)*u(.471,2.42)),ee=Ze(K,V,u(-.722,1.023)),ae=c*u(.259,.492),xe=de(ee,Pe($,ae,a*u(.048,.157))),ge=de(Ze(ee,xe,.481),Pe($-.761,u.n(.089),u(-.026,.132))),ze=re+.578+u.n(.16);I([ee,ge,xe],[_*.213,.011,.0037],Ee(w,.818),ze,.622,5);let je=c*u(.227,.387),Qe=((xe.y-g.y)/a-.51)*.812+.229+.112*Se($)+.128*Ye(xe.x*3.4,xe.z*2.1),De=Je(R,b,Ue(Qe)),Ne=Je(b,M,Ue(Qe)),ye=Math.max(5,Math.round((h?21:d?12:16)*n)),ke=Ee(w,.712);for(let _e=0;_e<ye;_e++){let Le=_e*2.39996+$,Xe=(_e+f())/ye,nt=f(-.63,.984),N=Fn(1-nt*nt)*Fn(Xe),S=de(xe,Pe(Le,N*je,nt*je*.901)),k=Ze(ge,xe,f(.388,1.012)),X=de(Ze(k,S,.64),Pe(Le+Ve*.5,f.n(.064),f.n(.073))),ne=ze+.301+f(.08,.58);if(h||!d&&_e%2===1){i.bud(k,ne-.082,.639,Sn);let W=Pe(Le+Ve*.5,h?.006:.007),oe=i.point(de(k,W),bt,ke,.046);i.point(de(k,W,-1),bt,ke,.046),i.point(S,bt,ke,.288),i.tri(oe,oe+1,oe+2)}let Z=h?12:d?10:11,Ce=(d?.163:h?m?.092:.074:.119)*f(.738,1.24)*Xt(1/n,.356),ue=.367+.252*nt+.088*Se(Le)+f.n(.186);for(let W=0;W<Z;W++){let oe=(W+f(.061,.991))/Z,ce=oe<=.58?Ze(k,X,oe/.58):Ze(X,S,(oe-.58)/.42),be=2.39*W+Le+f.n(.381),We=Ce*f(.56,1.19)*(.83+.3*oe),Me=Pe(be,We,f(-.711,.921)*We+.011),pe=Ze(De,Ne,Ue(ue+.21*oe+f.n(.231))),Fe=.291+oe*.525;e.bud(ce,ne+oe*.48+f.n(.231),.957+f()*.37,Jt),Gt(e,ce,Me,We*f(.206,.394),Ee(pe,f(.782,1.214)),Fe,f.n(1.207),!0)}if(h&&l===1&&_e%4===0)for(let W=0;W<3;W++){let oe=de(S,Pe(f.a(),f(.04,.097),f.n(.037)));e.bud(oe,ne+.24,1.181,fi);for(let ce=0;ce<5;ce++)Gt(e,oe,Pe(ce*1.256,f(.027,.044),f.n(.035)),.017,Je(16763576,16774365,f()),.82,f.n(.506),!0)}}}}}function*o0(i){let e=new ln("白堤枝干",92e3),t=new ln("堤上绿荫",Math.ceil(176e4*i));for(let n=0;n<cu.length;n++)s2(e,t,cu[n],i,n),yield;return[e,t]}var a0=`uniform sampler2D uNoise;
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
`;var o2=[[-170,65],[0,72],[216,83],[280,67],[357,72],[413,51],[445,56],[498,40],[553,53],[590,48],[642,32],[674,33],[713,57],[755,72],[837,56],[905,29],[932,27],[988,62],[1046,43],[1077,25],[1092,32],[1136,55],[1188,63],[1309,34],[1331,30],[1381,51],[1458,50],[1510,66],[1607,34],[1640,27],[1697,32],[1860,69]],a2=[[-250,135],[-40,181],[97,179],[172,194],[219,217],[364,244],[449,264],[568,273],[658,318],[770,344],[911,322],[1065,305],[1146,285],[1201,233],[1226,176],[1275,154],[1332,143],[1394,117],[1427,91],[1535,81],[1599,86],[1660,77],[1769,76],[1921,113]];function c0(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=Ue((e-n[0])/(s[0]-n[0]));return rt(n[1],s[1],rt(r,r*r*(3-2*r),.481))}var l0=C(-17.816,0,13.351);function lu(i){let e=844+1283*Math.tan(i),t=1-le(.622,.738,Ke(i)),n=Q(i),s=Se(i),r=(p,v)=>Ye(n*p+v,s*p+15.826),o=147+59*r(3.7,3)+36*r(9,2),a=rt(o,c0(a2,e),t)+4.84*r(43,7)+1.56*r(102,41),l=7.109+rt(.041+.054*r(5,23)+.023*r(22,33),734e-6*(105.43-c0(o2,e))*s,t)*456+.696*r(53,1.8)+.53*r(260,77)+.228*r(437,15),u=de(Tf.clone().multiplyScalar(s),Af,n),f=1-le(152,289,a),h=5.147+2.234*r(14,2.7)+.879*r(62,1.243)+.84*f+t*(2.395*(1-le(151,503,e))+1.98*le(1467,1658,e));function d(p){let v=p-a,g=l0.x+u.x*p,m=l0.z+u.z*p,y=Zt(g*.041,m*.035,5),_=Zt(g*.013,m*.013,4),x=(h*(.798+.11*Se(p*.095+i*7))+.81*y+2.03*_)*le(-.68,24,v),w=le(0,1,1-Ke((v-96)/78)),T=(7.23+2.724*r(8.36,38)+2.36*_+.771*y)*w,A=(11.63+5.42*r(8.96,31)+1.589*r(38,19)+2.02*_+1.219*y)*le(49,124,v),R=(15.271+7.546*r(7.76,16.86)+2.21*r(29,44)+1.371*y)*le(243,369,p)*le(26,105,v),b=l*le(358,449+r(6.6,4)*25,p)+y*.677+1.255*_,M=((g-gi.x)/18.2)**2+((m-gi.z)/30.1)**2,I=10.678*Math.exp(-M*.631)+.32*_+.19*y,D=yt(x,T,A,R,b,I)*le(-1.35,7.64,v)-.156;return C(g,D,m)}return{ground:d,distance:a,promontory:f}}var c2=`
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
`;function u0(i,e){let{westWorld:t,u:n}=i;function s(m,y){let _=new vt({uniforms:n,vertexShader:c2,fragmentShader:a0,side:Rt,defines:y?{GROVE:1}:{}}),x=new qt(m,_);x.frustumCulled=!1,x.name=y?"远岸林丛":"湖山叠翠",x.renderOrder=y?21:20,x.layers.set(2),t.add(x)}let r=[],o=[],a=[],c=Math.ceil(e?924:616),l=e?617:420;for(let m=0;m<l;m++)a.push(-Ve+(Ve-.727)*m/l);for(let m=0;m<c;m++)a.push(-.727+1.454*m/c);for(let m=0;m<=l;m++)a.push(.727+(Ve-.727)*m/l);let u=[-3,0,.8,1.8,3.2,4.4,5.9,8.6,10.3,12.8,15.7,19,22.3,26.7,31.6,38,44.8,53.7,65.4,74],f=e?34:24;for(let m=0;m<a.length;m++){let y=lu(a[m]),_=u.map(x=>x+y.distance);for(let x=1;x<=f;x++)_.push(rt(_[u.length-1],488,x/f));for(let x=0;x<_.length;x++){let w=y.ground(_[x]),T=r.length/3,A=_.length;r.push(w.x,w.y,w.z),m&&x&&o.push(T-A-1,T-1,T,T-A-1,T,T-A)}}let h=[[],[]];function d(m){let _=(m<0?31.9:62.78)-9,x=it(m<0?86801:36289),w=(M,I)=>{let D=m<0?I<0?9.47:6.13:3.08,E=.56*Ye(M*.579,I)+1.68*Ye(M*.15,I*7.5),L=(m<0?8.451:6.893)+.222*M+E;return D*(.31+.69*le(0,5.84,M))+L*le(3.14,14.2,M)},T=(M,I)=>{let D=w(M,Math.sign(I)),E=I*D,L=(_+M)*m,U=le(3.4,9.9,M),B=le(4.3,36,M),F=.82+.33*U+(.86+2.1*B)*Zt(L*.136,E*.141,4)+.29*Ye(L*.86,E*.85),z=1.51+1.59*Zt(L*.043,E*.093),q=.566+U*F+z*B,V=le(6.78,9.18,M)+.921*le(1.71,4.525,Ke(E)),G=.554+.124*U,K=rt(G,q,Ue(V))*le(.5,4,M),re=(1-Ke(I))*D;return C(L,-.251+(K+.251)*le(-.04,1.35+.126*B,re),E)},A=e?86:63,R=e?139:96,b=[];for(let M=0;M<=R;M++){let I=211*Xt(M/R,2.232),D=[];for(let E=0;E<=A;E++){let L=T(I,E*2/A-1),U=r.length/3;D.push(U),r.push(L.x,L.y,L.z),M&&E&&o.push(b[E-1],b[E],U,b[E-1],U,U-1)}b=D}for(let M=0;M<(e?1110:748);M++){let I=3.73+Xt(x(),1.756)*126,D=x.n(.989),E=T(I,D);if(Ke(E.z)<1.686&&I<8.879||E.y<.176)continue;let L=x(.28,1.36)*(1+.721*le(4,26,I));for(let U=0;U<3;U++){let B=x.a(),F=U===0?0:x(.41,.956)*L,z=L*(U===0?1:x(.418,.865));h[+(e&&I<35)].push([E.x+F*Se(B),E.y+L*x(.21,.86),E.z+F*Q(B),z,x(.773,1.461),x(),x(.56,1.121)])}}}d(-1),d(1);let p=new jt;p.setAttribute("position",new tn(r,3)),p.setIndex(o),p.computeVertexNormals(),s(p,!1);let v=it(274019),g=e?7460:4920;for(let m=0;m<g;m++){let y=m<g*.54?v(-.723,.715):v(-Ve,Ve),_=lu(y),x=Xt(v(),1.418)*61,w=_.ground(_.distance+x),T=v(.436,1.452)*(1.202+.226*le(161,380,_.distance))*(e?1:1.17),A=_.distance<228&&x<28&&Ke(y)<.786,R=v(.813,1.432);for(let b=0;b<(A?4:2);b++){let M=T*(b===0?.93:v(.351,.778)),I=v.a(),D=b===0?0:T*v(.466,1.029);h[+(A&&e&&b<3)].push([w.x+Se(I)*D,w.y+.391*T+v.n(T*.239),w.z+Q(I)*D,M,R*v(.86,1.218),v(),v(.514,1.247)])}}for(let m=0;m<h.length;m++)h[m]=h[m].filter(([y,_,x,w])=>Math.hypot(y-gi.x,x-gi.z)>2.61+w);for(let m=0;m<(e?732:426);m++){let y=-.4904+v.n(.122),_=236+v.n(24),x=lu(y).ground(_);if(Math.hypot(x.x-gi.x,x.z-gi.z)<2.571)continue;let w=v(.632,1.685),T=Math.min(11.384+.697*Q(59*y)+v.n(.27),x.y+w*1.4);h[0].push([x.x,T-w,x.z,w,v(.838,1.082),v(),v(.49,.91)])}for(let m=0;m<2;m++){let y=h[m];if(!y.length)continue;let _=new Ps,x=[],w=m?5:3;for(let T=0;T<w;T++){let A=T*Ve/w,R=(M,I)=>[M*Se(A)+Q(A)*I*.27,I,M*Q(A)-Se(A)*I*.27],b=[R(-1.14,-1.14),R(1.14,-1.14),R(1.14,1.14),R(-1.14,1.14)];x.push(...b[0],...b[1],...b[2],...b[0],...b[2],...b[3])}x.push(-1,.06,-1,1,.22,-1,1,.46,1,-1,.06,-1,1,.46,1,-1,.28,1),_.setAttribute("position",new tn(x,3)),_.setAttribute("aAnchor",new ns(new Float32Array(y.flatMap(T=>T.slice(0,4))),4)),_.setAttribute("aShape",new ns(new Float32Array(y.flatMap(T=>T.slice(4))),3)),_.instanceCount=y.length,s(_,!0)}}async function h0(i,e,t){let n=i.addWest;n(e0(e?.68:1)),await t();for(let c of s0())n(c);n(n0(),i.padMaterial),await t(),u0(i,!e),Gd(i);let s=Xd(i,e),r=n(i0()),o=[[r0(e?.508:1),1.38],[o0(e?.362:.727),1.8]];function a(c){let l=performance.now()+7;for(;o.length;){let[u,f]=o[0];if(c<f&&performance.now()>=l)break;let h=u.next();if(h.done){for(let d of h.value)n(d);o.shift()}}}return{update(){o.length&&i.u.uGrow.value>.29&&a(i.u.uGrow.value),s();let c=le(.326,.87,i.u.uCover.value);i.u.uMooring.value=c,r.visible=c>.01}}}var Rc=i=>document.querySelector(i),fs=Rc("#lake"),f0=Rc("#notice"),Vi=new URLSearchParams(location.search),d0=matchMedia("(pointer:coarse)").matches,Gs=matchMedia("(prefers-reduced-motion: reduce)").matches,Ws=!1,hs=d0||navigator.hardwareConcurrency<=4,l2=Ws||Vi.has("still")||Gs,Cc=()=>new Promise(i=>requestAnimationFrame(i));function uu(i){f0.hidden=!1,f0.textContent=i,Rc("#ripple").hidden=!0}async function u2(){let i=location.hash==="#duanqiao"||Vi.has("bridge")||location.hash!=="#ting"&&!Vi.has("island")&&!Vi.has("night"),e=kf(fs,null,{mobile:hs,samples:Ws&&Vi.has("samples")?Number(Vi.get("samples")):void 0}),{eye:t,draw:n,add:s,device:r,u:o}=e,a=bf(),c=[];async function l(W){let oe=+W;if(c[oe])return c[oe];let ce;if(await Cc(),W)ce=await h0(e,hs,Cc);else{let{map:We,land:Me,rockery:pe}=cf();o.uLand.value=We,s(Me,e.soilMaterial),s(Vf(pe,hs?.48:1)),s(pe),s(uf()),await Cc();for(let Fe of hf(hs?.626:1))s(Fe);await Cc(),s(pf(hs?.484:1)),s(vf(hs?.651:1)),s(mf(hs?.741:1)),s(gf()),ce=Gf(e)}let be=Sd(e,W,a.get(W));return Ws&&await be.loadActors(),c[oe]={life:ce,cast:be,prefs:a.get(W),cycle:0,gifts:Hf(e,W),time:0,flow:0,growth:l2?8:.283,pose:null}}let u=await l(i);e.setScene(i),u.gifts.show();let f=Vi.has("resolution")?Ue(Number(Vi.get("resolution")),.45,2):0,h=0;function d(){h=0;let W=yt(1,innerWidth),oe=yt(1,innerHeight),ce=f||Nt(devicePixelRatio,Math.sqrt((hs?109e4:173e4)/(W*oe)));e.resize(W,oe,ce)}d(),addEventListener("resize",d);let p=0,v=!Ws,g=[],m=!1,y=!1,_=Number(Vi.has("night")),x=_,w=_,T=1,A=0,R=0,b=0,M=0,I=[0,0,0],D=20,E=Hd(),L=0,U=-12,B=1,F=C(0,200,0),z=0,q=0,V=0,G=1;function K(W){B=W,Z.speed(B)}function re(){K(B?0:1)}function Te(W){z<.001&&o.uAutumnRoot.value.copy(W),q=z,V=1-V,G=0}function Ie(){Z.condition(i,i?A:x<.25?0:x<.73?1:2)}function $(W){i||(u.cycle=0,K(1),x=W,w=_,T=0,Ie())}function ee(W){i&&(u.cycle=0,K(1),A=W,I=[R,b,M],D=0,Ie())}function ae(){i?ee((A+1)%3):$(x<.25?.482:x<.73?1:0)}let xe=()=>1+1.248*R-.668*b;function ge(W){if(u.time+=W*(Gs?.42:1),u.growth=Nt(8,u.growth+W*1.082),u.prefs.interval&&u.growth>=6.42&&(u.cycle+=W,u.cycle>=u.prefs.interval&&ae()),i){if(u.flow+=W*xe()*(Gs?.42:1),D<6){D+=W*(Gs?14:1);let oe=le(0,2.24,D);R=rt(I[0],+(A===1),oe),b=rt(I[1],+(A===2),oe),M=rt(I[2],+(A===2),A===2?le(.31,5.46,D):le(0,3.62,D))}return}T<1&&(T=Nt(1,T+W/(Gs?.27:1.012+3.658*Math.abs(x-w))),_=rt(w,x,le(0,1,T))),G<1&&(G=Nt(1,G+W/(Gs?.214:3.342)),z=rt(q,V,le(0,1,G)))}function ze(W,oe=1){o.uRings.value[L].set(W.x,W.z,u.time,oe),L=(L+1)%o.uRings.value.length}function je(W,oe){i&&t.position.distanceTo(W)>75||(ze(W,oe),e.school.call(W,t.position.distanceTo(W)),u.cast.visit(W),E.splash(W.clone().project(t).x))}function O(W){if(K(1),!i&&u.growth>2.47&&W.y>=2.353&&W.y<4.76&&Ke(W.x)<1.29&&Ke(W.z+2.12)<1.33){ae();return}if(o.uTouch.value.set(W.x,W.y,W.z,u.time),i){if(u.growth<1.6)return;if(Cr.some(([be,We])=>Mn(be-W.x,We-W.z)<.201&&W.y>Qt(be)+.185)){ae();return}if(W.x>=Bt&&W.x<=kt&&Ke(W.z)<1.495){u.cast.sail(u.time);return}let ce=gn(W.x,W.z);W.y<.32&&ce<0?(je(W,1.07),u.gifts.plant(W,!0)):Ke(W.z)<1.24&&W.y<1.3?u.cast.sail(u.time):W.y-ce<.89&&M<.48&&u.gifts.plant(W);return}if(u.growth<3.15)return;let oe=Mt(W.x,W.z);W.y<.125&&oe<.045||oe<-.025&&W.y<.281?(je(W,1.12),u.gifts.plant(W,!0)):W.y>1.815&&W.y-oe>.976?Te(W):W.y-oe<.864&&u.gifts.plant(W)}function Qe(W,oe,ce){if(Z.reveal(),!B||u.time-U<.26||De.moving)return;let be=ce(W,oe);!be||be.distanceTo(F)<.612||be.length()>(i?31:14.5)||(F.copy(be),U=u.time,(i?gn(be.x,be.z)<-.03:be.z>4||be.x>8.4||be.x<-9.7)&&ze(be,.176))}let De=qf(fs,e,{touch:O,hover:Qe,water:W=>{K(1),je(W,1.26)},activity:()=>Z.reveal()});De.select(i);function Ne(){e.school.reset(),o.uTouch.value.w=-100;for(let W of o.uRings.value)W.set(0,0,-100,0);U=-12,F.set(0,200,0)}function ye(){let W=u;requestAnimationFrame(()=>{W!==u||m||u.cast.actorsReady||(i?u.prefs.meeting!=="off":u.prefs.monks)&&W.cast.loadActors().catch(()=>{})})}addEventListener("online",ye);let ke=Rc("#actorStatus"),_e=0,Le;function Xe(){_e++,clearTimeout(Le),ke.hidden=!0}async function nt(W){Xe();let oe=_e,ce=u;if(!ce.cast.actorsReady){Le=setTimeout(()=>{ke.textContent=i?"正在载入断桥相会…":"正在载入一僧一道…",ke.hidden=!1},450);try{await ce.cast.loadActors()}catch{if(oe!==_e||ce!==u)return;Xe(),ke.textContent="人物暂时未能载入，请稍后重试",ke.hidden=!1,Le=setTimeout(Xe,3200);return}if(oe!==_e||ce!==u)return;Xe()}h=0,W()}function N(){Xe(),u.growth=.127,K(1),Ne(),u.cycle=0,u.cast?.reset(),i||(z=q=V=0,G=1),De.reset(),u.gifts.clear()}async function S(W=!i){if(!(y||m||W===i)){Xe(),y=!0,Z.pending(!0);try{let oe=await l(W);u.pose=De.save(),e.setScene(W,!Gs&&!Ws),i=W,u=oe,Ne(),u.gifts.show(),Ie(),De.select(i,u.pose),h=0,p=0,u.growth<7.9&&K(1),Ce(),ye()}catch(oe){console.error(oe),uu("场景没有加载完成，请刷新后再试。")}finally{y=!1,Z.pending(!1)}}}function k(){m||(Ce(),fs.toBlob(W=>{if(!W)return;let oe=document.createElement("a");oe.href=URL.createObjectURL(W);let ce=i?["断桥春晴","断桥烟雨","断桥残雪"][A]:"湖心亭"+(_>.73?"月夜":_>.25?"晚霞":z>.6?"金秋":"晴日");oe.download="云汀-"+ce+".png",oe.click(),setTimeout(()=>URL.revokeObjectURL(oe.href),15e3)},"image/png"))}function X(W,oe){if(a.set(i,W,oe),W==="interval"&&(u.cycle=0),h=0,(W!=="interval"||oe)&&K(1),u.cast?.change(W),i&&W==="meeting"&&oe!=="off"&&ye(),!i&&(W==="monkMode"||W==="monks")){if(!u.prefs.monks)return Xe();nt(()=>{let ce=u.prefs.monkMode,be=Math.sqrt(Ue(1.496/t.aspect,1,2.16));ce==="tea"?(De.goTo(C(-.116,2.785,-2.128),6.62/be,.173),De.goal.yaw=.719+Math.round((De.state.yaw-.719)/(Math.PI*2))*Math.PI*2):ce==="watch"?(De.goTo(C(-1.588,.376,2.956),6.49/be,.497),De.goal.yaw=2.554+Math.round((De.state.yaw-2.554)/(Math.PI*2))*Math.PI*2):W==="monkMode"&&De.reset()})}}function ne(){K(1),u.growth<6.03&&(u.growth=6.03),i?nt(()=>{u.cast.cue(),De.watch(u.cast.cameo.shot)}):(u.cast.cue(),De.reset())}let Z=wd(fs,E,{prefs:()=>u.prefs,change:X,cue:ne,home:De.reset,restart:N,stop:re,toggle:ae,photograph:k,swap:S,sunset:()=>$(x===.482?0:.482)},d0);Ie();function Ce(W=0,oe=!1){let ce=De.update(W);if(oe&&!ce&&!B&&!e.fading){if(++h>12)return}else h=0;o.uTime.value=u.time,o.uGrow.value=u.growth,o.uFlow.value=u.flow,o.uNight.value=i?0:_,o.uAutumn.value=i?0:z,o.uWeather.value.set(i?R:0,i?b:0),o.uCover.value=i?M:0,e.school.configure(u.prefs),u.life.update(),u.cast?.update();let be=u.prefs.boats&&u.prefs.boatMode!=="moor"?u.prefs.boatMode==="slow"?.661:1:0;E.update(o.uNight.value,De.state.r,De.state.yaw,i,o.uWeather.value.x,o.uWeather.value.y,be),n()}function ue(W){let oe=p?Nt(.09,yt(0,(W-p)*.001)):0;v&&!m&&!document.hidden&&(B&&ge(oe*B),u.growth>4.49&&Z.prompt(),Ce(oe,!0),Ws&&(g.push(Math.round(W-p)),g.length>200&&g.shift())),p=W,requestAnimationFrame(ue)}fs.addEventListener("webglcontextlost",W=>{W.preventDefault(),m=!0,document.body.classList.remove("ready")}),fs.addEventListener("webglcontextrestored",()=>{m=!1,d(),Ce(),ye(),document.body.classList.add("ready")}),document.addEventListener("visibilitychange",()=>{p=0,h=0}),Ce(),Ws&&(fs.style.transition="none"),document.body.classList.add("ready"),requestAnimationFrame(ue),ye()}async function h2(){try{if(!fs.getContext("webgl2",{antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})){uu("请在支持 WebGL 2 的浏览器中打开，并启用硬件加速。");return}await u2()}catch(i){console.error(i),uu("花园暂时无法展开，请刷新页面，或使用支持 WebGL 2 的浏览器。")}}requestAnimationFrame(()=>requestAnimationFrame(h2));})();
