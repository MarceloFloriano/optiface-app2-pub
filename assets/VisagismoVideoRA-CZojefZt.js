import{bR as Ru,aU as vt,cZ as wu,bE as ia,as as Cu,aD as Pu,d7 as yu,az as Lu,aL as Pi,u as aa,v as ut,au as Nu,I as Ia,bJ as Yo,bX as Du,s as Iu,bU as Uu,t as ra,bb as Ot,g as Ko,c$ as Fu,bk as Ou,H as br,bL as Ar,bA as Rr,q as oa,a0 as Bu}from"./index-ji8s0tTB.js";import{h as Gu}from"./catalogoArmacao-C0ND4GhP.js";import{U as Nn,c as Hu,N as Dn,S as ao,C as Rt,R as Vu,e as yt,w as St,V as un,l as jo,M as ii,F as Cc,W as $o,a as Mn,b as Dt,L as Di,H as zn,D as xn,B as hn,d as ma,f as Ie,p as ku,g as Zo,h as Wu,i as zu,A as sa,O as Xu,j as qu,k as Yu,m as Ku,n as ju,o as $u,q as Zu,r as Qu,s as Ju,t as ed,u as td,v as nd,x as id,y as ad,Z as rd,z as od,E as Yr,G as sd,I as wr,J as pn,K as Ua,P as cd,Q as _i,T as ld,X as ud,Y as ro,_ as dd,$ as oo,a0 as fd,a1 as pd,a2 as hd,a3 as md,a4 as _d,a5 as Xn,a6 as tn,a7 as vi,a8 as ti,a9 as Tn,aa as ka,ab as gd,ac as Wn,ad as fa,ae as Fi,af as Xa,ag as Jn,ah as Oi,ai as vd,aj as Si,ak as qa,al as Sd,am as Pc,an as Ct,ao as Ed,ap as ha,aq as xd,ar as Cr,as as kn,at as Ii,au as _a,av as Md,aw as Td,ax as bd,ay as Ni,az as st,aA as Ad,aB as yc,aC as Lc,aD as Nc,aE as Ya,aF as Dc,aG as Ic,aH as Rd,aI as wd,aJ as Cd,aK as Pd,aL as yd,aM as Ld,aN as Nd,aO as Dd,aP as Qo,aQ as Id,aR as Wa,aS as Ud,aT as Jo,aU as es,aV as ts,aW as Fd,aX as $a,aY as ns,aZ as Od,a_ as so,a$ as Kr,b0 as Uc,b1 as Fc,b2 as Oc,b3 as Bd,b4 as Bc,b5 as Gd,b6 as Hd,b7 as Vd,b8 as kd,b9 as Gc,ba as Wd,bb as zd,bc as Xd,bd as Pr,be as yr,bf as Lr,bg as Nr,bh as is,bi as as,bj as rs,bk as os,bl as ss,bm as cs,bn as ls,bo as us,bp as ds,bq as jr,br as fs,bs as ps,bt as hs,bu as ms,bv as _s,bw as gs,bx as vs,by as Ss,bz as Es,bA as xs,bB as Ms,bC as Ts,bD as bs,bE as As,bF as Rs,bG as ws,bH as Cs,bI as Ps,bJ as ys,bK as Ls,bL as $r,bM as Ns,bN as Hc,bO as Ds,bP as Vc,bQ as Is,bR as cn,bS as qd,bT as kc,bU as Wc,bV as zc,bW as Xc,bX as qc,bY as Yc,bZ as Kc,b_ as Dr,b$ as Ir,c0 as Yd,c1 as Kd,c2 as jc,c3 as ga,c4 as Bi,c5 as $c,c6 as jd,c7 as $d,c8 as Zd,c9 as Qd,ca as Jd,cb as ef,cc as tf,cd as nf,ce as af,cf as rf,cg as of,ch as At,ci as fi,cj as Fa,ck as sf,cl as cf,cm as lf,cn as uf,co as df}from"./three.core-aXXCO3ex.js";import{S as Zr,Z as Us,W as ff,s as pf,g as hf,i as Fs}from"./faceLandmarkerWorkerClient-BcfgsVVR.js";import{a as mf,b as _f}from"./cameraPreference-DlAyC_Us.js";async function Zc(e,n,t=18e3){for(let i=1;i<=2;i++){const a=new AbortController,o=setTimeout(()=>a.abort(),t);try{const r=i===1?e:e+"?retry=1",g=await fetch(r,{signal:a.signal});if(!g.ok||g.headers.get("content-type")?.includes("text/html"))throw new Error("HTTP "+g.status);const R=new Uint8Array(await g.arrayBuffer());if(!R.length)throw new Error("Modelo vazio");return R}catch(r){if(n("face_model_download_failed",{path:e,tentativa:i,motivo:r.name},"warn"),i===2)throw new Error("Não foi possível carregar o modelo facial. Verifique a conexão e tente novamente.",{cause:r})}finally{clearTimeout(o)}}}function Qc(){let e=null,n=!1,t=null,i=null;function a(o,r){i=e.requestAnimationFrame(a),t(o,r)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(o){t=o},setContext:function(o){e=o}}}function gf(e){const n=new WeakMap;function t(g,R){const _=g.array,x=g.usage,E=_.byteLength,m=e.createBuffer();e.bindBuffer(R,m),e.bufferData(R,_,x),g.onUploadCallback();let b;if(_ instanceof Float32Array)b=e.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)b=e.HALF_FLOAT;else if(_ instanceof Uint16Array)g.isFloat16BufferAttribute?b=e.HALF_FLOAT:b=e.UNSIGNED_SHORT;else if(_ instanceof Int16Array)b=e.SHORT;else if(_ instanceof Uint32Array)b=e.UNSIGNED_INT;else if(_ instanceof Int32Array)b=e.INT;else if(_ instanceof Int8Array)b=e.BYTE;else if(_ instanceof Uint8Array)b=e.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)b=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:m,type:b,bytesPerElement:_.BYTES_PER_ELEMENT,version:g.version,size:E}}function i(g,R,_){const x=R.array,E=R.updateRanges;if(e.bindBuffer(_,g),E.length===0)e.bufferSubData(_,0,x);else{E.sort((b,P)=>b.start-P.start);let m=0;for(let b=1;b<E.length;b++){const P=E[m],y=E[b];y.start<=P.start+P.count+1?P.count=Math.max(P.count,y.start+y.count-P.start):(++m,E[m]=y)}E.length=m+1;for(let b=0,P=E.length;b<P;b++){const y=E[b];e.bufferSubData(_,y.start*x.BYTES_PER_ELEMENT,x,y.start,y.count)}R.clearUpdateRanges()}R.onUploadCallback()}function a(g){return g.isInterleavedBufferAttribute&&(g=g.data),n.get(g)}function o(g){g.isInterleavedBufferAttribute&&(g=g.data);const R=n.get(g);R&&(e.deleteBuffer(R.buffer),n.delete(g))}function r(g,R){if(g.isInterleavedBufferAttribute&&(g=g.data),g.isGLBufferAttribute){const x=n.get(g);(!x||x.version<g.version)&&n.set(g,{buffer:g.buffer,type:g.type,bytesPerElement:g.elementSize,version:g.version});return}const _=n.get(g);if(_===void 0)n.set(g,t(g,R));else if(_.version<g.version){if(_.size!==g.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(_.buffer,g,R),_.version=g.version}}return{get:a,remove:o,update:r}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ih=`float getShadowMask() {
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
}`,ah=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rh=`#ifdef USE_SKINNING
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
#endif`,oh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sh=`#ifdef USE_SKINNING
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
#endif`,ch=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fh=`#ifdef USE_TRANSMISSION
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
#endif`,ph=`#ifdef USE_TRANSMISSION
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
#endif`,hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sh=`uniform sampler2D t2D;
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
}`,Eh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Th=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bh=`#include <common>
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
}`,Ah=`#if DEPTH_PACKING == 3200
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
}`,Rh=`#define DISTANCE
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
}`,wh=`#define DISTANCE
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
}`,Ch=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ph=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yh=`uniform float scale;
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
}`,Lh=`uniform vec3 diffuse;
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
}`,Nh=`#include <common>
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
}`,Dh=`uniform vec3 diffuse;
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
}`,Ih=`#define LAMBERT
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
}`,Uh=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Fh=`#define MATCAP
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
}`,Oh=`#define MATCAP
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
}`,Bh=`#define NORMAL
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
}`,Gh=`#define NORMAL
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
}`,Hh=`#define PHONG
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
}`,Vh=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,kh=`#define STANDARD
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
}`,Wh=`#define STANDARD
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
}`,zh=`#define TOON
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
}`,Xh=`#define TOON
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
}`,qh=`uniform float size;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,Kh=`#include <common>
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
}`,jh=`uniform vec3 color;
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
}`,$h=`uniform float rotation;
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
}`,Zh=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:vf,alphahash_pars_fragment:Sf,alphamap_fragment:Ef,alphamap_pars_fragment:xf,alphatest_fragment:Mf,alphatest_pars_fragment:Tf,aomap_fragment:bf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:wf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:yf,iridescence_fragment:Lf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:Gf,color_vertex:Hf,common:Vf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:zf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:$f,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Qf,envmap_pars_vertex:Jf,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:ap,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:sp,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:hp,lights_physical_fragment:mp,lights_physical_pars_fragment:_p,lights_fragment_begin:gp,lights_fragment_maps:vp,lights_fragment_end:Sp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:bp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:wp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:yp,morphinstance_vertex:Lp,morphcolor_vertex:Np,morphnormal_vertex:Dp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:$p,dithering_pars_fragment:Zp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:eh,shadowmap_pars_vertex:th,shadowmap_vertex:nh,shadowmask_pars_fragment:ih,skinbase_vertex:ah,skinning_pars_vertex:rh,skinning_vertex:oh,skinnormal_vertex:sh,specularmap_fragment:ch,specularmap_pars_fragment:lh,tonemapping_fragment:uh,tonemapping_pars_fragment:dh,transmission_fragment:fh,transmission_pars_fragment:ph,uv_pars_fragment:hh,uv_pars_vertex:mh,uv_vertex:_h,worldpos_vertex:gh,background_vert:vh,background_frag:Sh,backgroundCube_vert:Eh,backgroundCube_frag:xh,cube_vert:Mh,cube_frag:Th,depth_vert:bh,depth_frag:Ah,distance_vert:Rh,distance_frag:wh,equirect_vert:Ch,equirect_frag:Ph,linedashed_vert:yh,linedashed_frag:Lh,meshbasic_vert:Nh,meshbasic_frag:Dh,meshlambert_vert:Ih,meshlambert_frag:Uh,meshmatcap_vert:Fh,meshmatcap_frag:Oh,meshnormal_vert:Bh,meshnormal_frag:Gh,meshphong_vert:Hh,meshphong_frag:Vh,meshphysical_vert:kh,meshphysical_frag:Wh,meshtoon_vert:zh,meshtoon_frag:Xh,points_vert:qh,points_frag:Yh,shadow_vert:Kh,shadow_frag:jh,sprite_vert:$h,sprite_frag:Zh},Te={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new tn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Ie},probesMax:{value:new Ie},probesResolution:{value:new Ie}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new tn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ln={basic:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:cn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:cn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:cn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Rt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:cn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:cn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:cn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:cn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:cn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:cn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:cn([Te.common,Te.displacementmap,{referencePosition:{value:new Ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:cn([Te.lights,Te.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ln.physical={uniforms:cn([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new tn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new tn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new tn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Oa={r:0,b:0,g:0},Qh=new ii,Jc=new st;Jc.set(-1,0,0,0,1,0,0,0,1);function Jh(e,n,t,i,a,o){const r=new Rt(0);let g=a===!0?0:1,R,_,x=null,E=0,m=null;function b(D){let F=D.isScene===!0?D.background:null;if(F&&F.isTexture){const M=D.backgroundBlurriness>0;F=n.get(F,M)}return F}function P(D){let F=!1;const M=b(D);M===null?p(r,g):M&&M.isColor&&(p(M,1),F=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(e.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(D,F){const M=b(F);M&&(M.isCubeTexture||M.mapping===$a)?(_===void 0&&(_=new Tn(new so(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Kr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(A,h,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(_)),_.material.uniforms.envMap.value=M,_.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Qh.makeRotationFromEuler(F.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&_.material.uniforms.backgroundRotation.value.premultiply(Jc),_.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Ct,(x!==M||E!==M.version||m!==e.toneMapping)&&(_.material.needsUpdate=!0,x=M,E=M.version,m=e.toneMapping),_.layers.enableAll(),D.unshift(_,_.geometry,_.material,0,0,null)):M&&M.isTexture&&(R===void 0&&(R=new Tn(new Uc(2,2),new Xn({name:"BackgroundMaterial",uniforms:Kr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ma,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),R.geometry.deleteAttribute("normal"),Object.defineProperty(R.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(R)),R.material.uniforms.t2D.value=M,R.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,R.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),R.material.uniforms.uvTransform.value.copy(M.matrix),(x!==M||E!==M.version||m!==e.toneMapping)&&(R.material.needsUpdate=!0,x=M,E=M.version,m=e.toneMapping),R.layers.enableAll(),D.unshift(R,R.geometry,R.material,0,0,null))}function p(D,F){D.getRGB(Oa,Fc(e)),t.buffers.color.setClear(Oa.r,Oa.g,Oa.b,F,o)}function l(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),R!==void 0&&(R.geometry.dispose(),R.material.dispose(),R=void 0)}return{getClearColor:function(){return r},setClearColor:function(D,F=1){r.set(D),g=F,p(r,g)},getClearAlpha:function(){return g},setClearAlpha:function(D){g=D,p(r,g)},render:P,addToRenderList:y,dispose:l}}function em(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=m(null);let o=a,r=!1;function g(B,W,q,O,$){let K=!1;const J=E(B,O,q,W);o!==J&&(o=J,_(o.object)),K=b(B,O,q,$),K&&P(B,O,q,$),$!==null&&n.update($,e.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,M(B,W,q,O),$!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get($).buffer))}function R(){return e.createVertexArray()}function _(B){return e.bindVertexArray(B)}function x(B){return e.deleteVertexArray(B)}function E(B,W,q,O){const $=O.wireframe===!0;let K=i[W.id];K===void 0&&(K={},i[W.id]=K);const J=B.isInstancedMesh===!0?B.id:0;let oe=K[J];oe===void 0&&(oe={},K[J]=oe);let ie=oe[q.id];ie===void 0&&(ie={},oe[q.id]=ie);let se=ie[$];return se===void 0&&(se=m(R()),ie[$]=se),se}function m(B){const W=[],q=[],O=[];for(let $=0;$<t;$++)W[$]=0,q[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:q,attributeDivisors:O,object:B,attributes:{},index:null}}function b(B,W,q,O){const $=o.attributes,K=W.attributes;let J=0;const oe=q.getAttributes();for(const ie in oe)if(oe[ie].location>=0){const ce=$[ie];let Ye=K[ie];if(Ye===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(Ye=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(Ye=B.instanceColor)),ce===void 0||ce.attribute!==Ye||Ye&&ce.data!==Ye.data)return!0;J++}return o.attributesNum!==J||o.index!==O}function P(B,W,q,O){const $={},K=W.attributes;let J=0;const oe=q.getAttributes();for(const ie in oe)if(oe[ie].location>=0){let ce=K[ie];ce===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(ce=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(ce=B.instanceColor));const Ye={};Ye.attribute=ce,ce&&ce.data&&(Ye.data=ce.data),$[ie]=Ye,J++}o.attributes=$,o.attributesNum=J,o.index=O}function y(){const B=o.newAttributes;for(let W=0,q=B.length;W<q;W++)B[W]=0}function p(B){l(B,0)}function l(B,W){const q=o.newAttributes,O=o.enabledAttributes,$=o.attributeDivisors;q[B]=1,O[B]===0&&(e.enableVertexAttribArray(B),O[B]=1),$[B]!==W&&(e.vertexAttribDivisor(B,W),$[B]=W)}function D(){const B=o.newAttributes,W=o.enabledAttributes;for(let q=0,O=W.length;q<O;q++)W[q]!==B[q]&&(e.disableVertexAttribArray(q),W[q]=0)}function F(B,W,q,O,$,K,J){J===!0?e.vertexAttribIPointer(B,W,q,$,K):e.vertexAttribPointer(B,W,q,O,$,K)}function M(B,W,q,O){y();const $=O.attributes,K=q.getAttributes(),J=W.defaultAttributeValues;for(const oe in K){const ie=K[oe];if(ie.location>=0){let se=$[oe];if(se===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(se=B.instanceColor)),se!==void 0){const ce=se.normalized,Ye=se.itemSize,Ve=n.get(se);if(Ve===void 0)continue;const ct=Ve.buffer,Re=Ve.type,Be=Ve.bytesPerElement,Y=Re===e.INT||Re===e.UNSIGNED_INT||se.gpuType===Gc;if(se.isInterleavedBufferAttribute){const ne=se.data,xe=ne.stride,ze=se.offset;if(ne.isInstancedInterleavedBuffer){for(let fe=0;fe<ie.locationSize;fe++)l(ie.location+fe,ne.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<ie.locationSize;fe++)p(ie.location+fe);e.bindBuffer(e.ARRAY_BUFFER,ct);for(let fe=0;fe<ie.locationSize;fe++)F(ie.location+fe,Ye/ie.locationSize,Re,ce,xe*Be,(ze+Ye/ie.locationSize*fe)*Be,Y)}else{if(se.isInstancedBufferAttribute){for(let ne=0;ne<ie.locationSize;ne++)l(ie.location+ne,se.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<ie.locationSize;ne++)p(ie.location+ne);e.bindBuffer(e.ARRAY_BUFFER,ct);for(let ne=0;ne<ie.locationSize;ne++)F(ie.location+ne,Ye/ie.locationSize,Re,ce,Ye*Be,Ye/ie.locationSize*ne*Be,Y)}}else if(J!==void 0){const ce=J[oe];if(ce!==void 0)switch(ce.length){case 2:e.vertexAttrib2fv(ie.location,ce);break;case 3:e.vertexAttrib3fv(ie.location,ce);break;case 4:e.vertexAttrib4fv(ie.location,ce);break;default:e.vertexAttrib1fv(ie.location,ce)}}}}D()}function A(){v();for(const B in i){const W=i[B];for(const q in W){const O=W[q];for(const $ in O){const K=O[$];for(const J in K)x(K[J].object),delete K[J];delete O[$]}}delete i[B]}}function h(B){if(i[B.id]===void 0)return;const W=i[B.id];for(const q in W){const O=W[q];for(const $ in O){const K=O[$];for(const J in K)x(K[J].object),delete K[J];delete O[$]}}delete i[B.id]}function w(B){for(const W in i){const q=i[W];for(const O in q){const $=q[O];if($[B.id]===void 0)continue;const K=$[B.id];for(const J in K)x(K[J].object),delete K[J];delete $[B.id]}}}function f(B){for(const W in i){const q=i[W],O=B.isInstancedMesh===!0?B.id:0,$=q[O];if($!==void 0){for(const K in $){const J=$[K];for(const oe in J)x(J[oe].object),delete J[oe];delete $[K]}delete q[O],Object.keys(q).length===0&&delete i[W]}}}function v(){I(),r=!0,o!==a&&(o=a,_(o.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:g,reset:v,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:h,releaseStatesOfObject:f,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:p,disableUnusedAttributes:D}}function tm(e,n,t){let i;function a(R){i=R}function o(R,_){e.drawArrays(i,R,_),t.update(_,i,1)}function r(R,_,x){x!==0&&(e.drawArraysInstanced(i,R,_,x),t.update(_,i,x))}function g(R,_,x){if(x===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,R,0,_,0,x);let m=0;for(let b=0;b<x;b++)m+=_[b];t.update(m,i,1)}this.setMode=a,this.render=o,this.renderInstances=r,this.renderMultiDraw=g}function nm(e,n,t,i){let a;function o(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const w=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(w){return!(w!==kn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function g(w){const f=w===zn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(w!==Nn&&w!==Jn&&!f&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function R(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp";const x=R(_);x!==_&&(St("WebGLRenderer:",_,"not supported, using",x,"instead."),_=x);const E=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&m===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const b=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),P=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),D=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),F=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),h=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:R,textureFormatReadable:r,textureTypeReadable:g,precision:_,logarithmicDepthBuffer:E,reversedDepthBuffer:m,maxTextures:b,maxVertexTextures:P,maxTextureSize:y,maxCubemapSize:p,maxAttributes:l,maxVertexUniforms:D,maxVaryings:F,maxFragmentUniforms:M,maxSamples:A,samples:h}}function im(e){const n=this;let t=null,i=0,a=!1,o=!1;const r=new Ad,g=new st,R={value:null,needsUpdate:!1};this.uniform=R,this.numPlanes=0,this.numIntersection=0,this.init=function(E,m){const b=E.length!==0||m||i!==0||a;return a=m,i=E.length,b},this.beginShadows=function(){o=!0,x(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(E,m){t=x(E,m,0)},this.setState=function(E,m,b){const P=E.clippingPlanes,y=E.clipIntersection,p=E.clipShadows,l=e.get(E);if(!a||P===null||P.length===0||o&&!p)o?x(null):_();else{const D=o?0:i,F=D*4;let M=l.clippingState||null;R.value=M,M=x(P,m,F,b);for(let A=0;A!==F;++A)M[A]=t[A];l.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=D}};function _(){R.value!==t&&(R.value=t,R.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function x(E,m,b,P){const y=E!==null?E.length:0;let p=null;if(y!==0){if(p=R.value,P!==!0||p===null){const l=b+y*4,D=m.matrixWorldInverse;g.getNormalMatrix(D),(p===null||p.length<l)&&(p=new Float32Array(l));for(let F=0,M=b;F!==y;++F,M+=4)r.copy(E[F]).applyMatrix4(D,g),r.normal.toArray(p,M),p[M+3]=r.constant}R.value=p,R.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,p}}const Ui=4,am=6,rm=20,om=256,ca=new Pc,Os=new Rt;let Ur=null,Fr=0,Or=0,Br=!1;const sm=new Ie,pi=new Ie;class Bs{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,o={}){const{size:r=256,position:g=sm}=o;Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const R=this._allocateTargets();return R.depthBuffer=!0,this._sceneToCubeUV(n,i,a,R,g),t>0&&this._blur(R,0,0,t),this._applyPMREM(R),this._cleanup(R),R}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Ur,Fr,Or),this._renderer.xr.enabled=Br,n.scissorTest=!1,yi(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===ga||n.mapping===Bi?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),Br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:zn,format:kn,colorSpace:jc,depthBuffer:!1},a=Gs(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gs(n,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=cm(o)),this._blurMaterial=um(o,n,t),this._ggxMaterial=lm(o,n,t)}return a}_compileMaterial(n){const t=new Tn(new vi,n);this._renderer.compile(t,ca)}_sceneToCubeUV(n,t,i,a,o){const R=new ha(90,1,t,i),_=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],E=this._renderer,m=E.autoClear,b=E.toneMapping;E.getClearColor(Os),E.toneMapping=Dn,E.autoClear=!1,E.state.buffers.depth.getReversed()&&(E.setRenderTarget(a),E.clearDepth(),E.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tn(new so,new $c({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,p=y.material;let l=!1;const D=n.background;D?D.isColor&&(p.color.copy(D),n.background=null,l=!0):(p.color.copy(Os),l=!0);for(let F=0;F<6;F++){const M=F%3;M===0?(R.up.set(0,_[F],0),R.position.set(o.x,o.y,o.z),R.lookAt(o.x+x[F],o.y,o.z)):M===1?(R.up.set(0,0,_[F]),R.position.set(o.x,o.y,o.z),R.lookAt(o.x,o.y+x[F],o.z)):(R.up.set(0,_[F],0),R.position.set(o.x,o.y,o.z),R.lookAt(o.x,o.y,o.z+x[F]));const A=this._cubeSize;yi(a,M*A,F>2?A:0,A,A),E.setRenderTarget(a),l&&E.render(y,R),E.render(n,R)}E.toneMapping=b,E.autoClear=m,n.background=D}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===ga||n.mapping===Bi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vs()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hs());const o=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const g=o.uniforms;g.envMap.value=n;const R=this._cubeSize;yi(t,0,0,3*R,2*R),i.setRenderTarget(t),i.render(r,ca)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let o=1;o<a;o++)this._applyGGXFilter(n,o-1,o);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,g=this._lodMeshes[i];g.material=r;const R=r.uniforms,_=i/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),E=Math.sqrt(_*_-x*x),m=_*1.25,b=E*m,{_lodMax:P}=this,y=this._sizeLods[i],p=3*y*(i>P-Ui?i-P+Ui:0),l=4*(this._cubeSize-y);R.envMap.value=n.texture,R.roughness.value=b,R.mipInt.value=P-t,yi(o,p,l,3*y,2*y),a.setRenderTarget(o),a.render(g,ca),R.envMap.value=o.texture,R.roughness.value=0,R.mipInt.value=P-i,yi(n,p,l,3*y,2*y),a.setRenderTarget(n),a.render(g,ca)}_blur(n,t,i,a){const o=this._pingPongRenderTarget,r=Math.min(a,Math.PI)/Math.SQRT2;this._blurPass(n,o,t,i,r),this._blurPass(o,n,i,i,r)}_blurPass(n,t,i,a,o){const r=this._renderer,g=this._blurMaterial,R=this._lodMeshes[a];R.material=g;const _=g.uniforms;_.envMap.value=n.texture,_.sigma.value=o,_.mipInt.value=this._lodMax-i;const x=this._sizeLods[a],E=3*x*(a>this._lodMax-Ui?a-this._lodMax+Ui:0),m=4*(this._cubeSize-x);yi(t,E,m,3*x,2*x),r.setRenderTarget(t),r.render(R,ca)}}function cm(e){const n=[],t=[];let i=e;const a=e-Ui+1+am;for(let o=0;o<a;o++){const r=Math.pow(2,i);n.push(r);const g=1/(r-2),R=-g,_=1+g,x=[R,R,_,R,_,_,R,R,_,_,R,_],E=6,m=6,b=3,P=new Float32Array(b*m*E),y=new Float32Array(b*m*E);for(let l=0;l<E;l++){const D=l%3*2/3-1,F=l>2?0:-1,M=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];P.set(M,b*m*l);for(let A=0;A<m;A++){const h=x[A*2]*2-1,w=x[A*2+1]*2-1;l===0?pi.set(1,w,h):l===1?pi.set(-h,1,-w):l===2?pi.set(-h,w,1):l===3?pi.set(-1,w,-h):l===4?pi.set(-h,-1,w):pi.set(h,w,-1),pi.toArray(y,(l*m+A)*b)}}const p=new vi;p.setAttribute("position",new ti(P,b)),p.setAttribute("outputDirection",new ti(y,b)),t.push(new Tn(p,null)),i>Ui&&i--}return{lodMeshes:t,sizeLods:n}}function Gs(e,n,t){const i=new Mn(e,n,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yi(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function lm(e,n,t){return new Xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:om,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function um(e,n,t){return new Xn({name:"SphericalGaussianBlur",defines:{SAMPLES:rm,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Hs(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vs(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class el extends Mn{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Oc(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new so(5,5,5),o=new Xn({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Wn});o.uniforms.tEquirect.value=t;const r=new Tn(a,o),g=t.minFilter;return t.minFilter===Di&&(t.minFilter=pn),new Bd(1,10,this).update(n,r),t.minFilter=g,r.geometry.dispose(),r.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const o=n.getRenderTarget();for(let r=0;r<6;r++)n.setRenderTarget(this,r),n.clear(t,i,a);n.setRenderTarget(o)}}function dm(e){let n=new WeakMap,t=new WeakMap,i=null;function a(m,b=!1){return m==null?null:b?r(m):o(m)}function o(m){if(m&&m.isTexture){const b=m.mapping;if(b===Dr||b===Ir)if(n.has(m)){const P=n.get(m).texture;return g(P,m.mapping)}else{const P=m.image;if(P&&P.height>0){const y=new el(P.height);return y.fromEquirectangularTexture(e,m),n.set(m,y),m.addEventListener("dispose",_),g(y.texture,m.mapping)}else return null}}return m}function r(m){if(m&&m.isTexture){const b=m.mapping,P=b===Dr||b===Ir,y=b===ga||b===Bi;if(P||y){let p=t.get(m);const l=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==l)return i===null&&(i=new Bs(e)),p=P?i.fromEquirectangular(m,p):i.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{const D=m.image;return P&&D&&D.height>0||y&&D&&R(D)?(i===null&&(i=new Bs(e)),p=P?i.fromEquirectangular(m):i.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",x),p.texture):null}}}return m}function g(m,b){return b===Dr?m.mapping=ga:b===Ir&&(m.mapping=Bi),m}function R(m){let b=0;const P=6;for(let y=0;y<P;y++)m[y]!==void 0&&b++;return b===P}function _(m){const b=m.target;b.removeEventListener("dispose",_);const P=n.get(b);P!==void 0&&(n.delete(b),P.dispose())}function x(m){const b=m.target;b.removeEventListener("dispose",x);const P=t.get(b);P!==void 0&&(t.delete(b),P.dispose())}function E(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:E}}function fm(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&bd("WebGLRenderer: "+i+" extension not supported."),a}}}function pm(e,n,t,i){const a={},o=new WeakMap;function r(E){const m=E.target;m.index!==null&&n.remove(m.index);for(const P in m.attributes)n.remove(m.attributes[P]);m.removeEventListener("dispose",r),delete a[m.id];const b=o.get(m);b&&(n.remove(b),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function g(E,m){return a[m.id]===!0||(m.addEventListener("dispose",r),a[m.id]=!0,t.memory.geometries++),m}function R(E){const m=E.attributes;for(const b in m)n.update(m[b],e.ARRAY_BUFFER)}function _(E){const m=[],b=E.index,P=E.attributes.position;let y=0;if(P===void 0)return;if(b!==null){const D=b.array;y=b.version;for(let F=0,M=D.length;F<M;F+=3){const A=D[F+0],h=D[F+1],w=D[F+2];m.push(A,h,h,w,w,A)}}else{const D=P.array;y=P.version;for(let F=0,M=D.length/3-1;F<M;F+=3){const A=F+0,h=F+1,w=F+2;m.push(A,h,h,w,w,A)}}const p=new(P.count>=65535?Yd:Kd)(m,1);p.version=y;const l=o.get(E);l&&n.remove(l),o.set(E,p)}function x(E){const m=o.get(E);if(m){const b=E.index;b!==null&&m.version<b.version&&_(E)}else _(E);return o.get(E)}return{get:g,update:R,getWireframeAttribute:x}}function hm(e,n,t){let i;function a(E){i=E}let o,r;function g(E){o=E.type,r=E.bytesPerElement}function R(E,m){e.drawElements(i,m,o,E*r),t.update(m,i,1)}function _(E,m,b){b!==0&&(e.drawElementsInstanced(i,m,o,E*r,b),t.update(m,i,b))}function x(E,m,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,E,0,b);let y=0;for(let p=0;p<b;p++)y+=m[p];t.update(y,i,1)}this.setMode=a,this.setIndex=g,this.render=R,this.renderInstances=_,this.renderMultiDraw=x}function mm(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,g){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=g*(o/3);break;case e.LINES:t.lines+=g*(o/2);break;case e.LINE_STRIP:t.lines+=g*(o-1);break;case e.LINE_LOOP:t.lines+=g*o;break;case e.POINTS:t.points+=g*o;break;default:yt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function _m(e,n,t){const i=new WeakMap,a=new un;function o(r,g,R){const _=r.morphTargetInfluences,x=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,E=x!==void 0?x.length:0;let m=i.get(g);if(m===void 0||m.count!==E){let v=function(){w.dispose(),i.delete(g),g.removeEventListener("dispose",v)};m!==void 0&&m.texture.dispose();const b=g.morphAttributes.position!==void 0,P=g.morphAttributes.normal!==void 0,y=g.morphAttributes.color!==void 0,p=g.morphAttributes.position||[],l=g.morphAttributes.normal||[],D=g.morphAttributes.color||[];let F=0;b===!0&&(F=1),P===!0&&(F=2),y===!0&&(F=3);let M=g.attributes.position.count*F,A=1;M>n.maxTextureSize&&(A=Math.ceil(M/n.maxTextureSize),M=n.maxTextureSize);const h=new Float32Array(M*A*4*E),w=new Hc(h,M,A,E);w.type=Jn,w.needsUpdate=!0;const f=F*4;for(let I=0;I<E;I++){const B=p[I],W=l[I],q=D[I],O=M*A*4*I;for(let $=0;$<B.count;$++){const K=$*f;b===!0&&(a.fromBufferAttribute(B,$),h[O+K+0]=a.x,h[O+K+1]=a.y,h[O+K+2]=a.z,h[O+K+3]=0),P===!0&&(a.fromBufferAttribute(W,$),h[O+K+4]=a.x,h[O+K+5]=a.y,h[O+K+6]=a.z,h[O+K+7]=0),y===!0&&(a.fromBufferAttribute(q,$),h[O+K+8]=a.x,h[O+K+9]=a.y,h[O+K+10]=a.z,h[O+K+11]=q.itemSize===4?a.w:1)}}m={count:E,texture:w,size:new tn(M,A)},i.set(g,m),g.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)R.getUniforms().setValue(e,"morphTexture",r.morphTexture,t);else{let b=0;for(let y=0;y<_.length;y++)b+=_[y];const P=g.morphTargetsRelative?1:1-b;R.getUniforms().setValue(e,"morphTargetBaseInfluence",P),R.getUniforms().setValue(e,"morphTargetInfluences",_)}R.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),R.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:o}}function gm(e,n,t,i,a){let o=new WeakMap;function r(_){const x=a.render.frame,E=_.geometry,m=n.get(_,E);if(o.get(m)!==x&&(n.update(m),o.set(m,x)),_.isInstancedMesh&&(_.hasEventListener("dispose",R)===!1&&_.addEventListener("dispose",R),o.get(_)!==x&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),o.set(_,x))),_.isSkinnedMesh){const b=_.skeleton;o.get(b)!==x&&(b.update(),o.set(b,x))}return m}function g(){o=new WeakMap}function R(_){const x=_.target;x.removeEventListener("dispose",R),i.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:r,dispose:g}}const vm={[Kc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function Sm(e,n,t,i,a,o){const r=new Mn(n,t,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let g=null,R=null;const _=new vi;_.setAttribute("position",new qa([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new qa([0,2,0,0,2,0],2));const x=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new Tn(_,x),m=new Pc(-1,1,1,-1,0,1);let b=null,P=null,y=!1,p,l=null,D=[],F=!1;this.setSize=function(M,A){r.setSize(M,A),g!==null&&g.setSize(M,A),R!==null&&R.setSize(M,A);for(let h=0;h<D.length;h++){const w=D[h];w.setSize&&w.setSize(M,A)}},this.setEffects=function(M){D=M,F=D.length>0&&D[0].isRenderPass===!0;const A=r.width,h=r.height;D.length>0&&g===null&&(g=new Mn(A,h,{type:zn,depthBuffer:!1,stencilBuffer:!1}),R=new Mn(A,h,{type:zn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<D.length;w++){const f=D[w];f.setSize&&f.setSize(A,h)}},this.begin=function(M,A){if(y||M.toneMapping===Dn&&D.length===0)return!1;if(l=A,A!==null){const h=A.width,w=A.height;(r.width!==h||r.height!==w)&&this.setSize(h,w)}return F===!1&&M.setRenderTarget(r),p=M.toneMapping,M.toneMapping=Dn,!0},this.hasRenderPass=function(){return F},this.end=function(M,A){M.toneMapping=p,y=!0;let h=r,w=g;for(let f=0;f<D.length;f++){const v=D[f];v.enabled!==!1&&(v.render(M,w,h,A),v.needsSwap!==!1&&(h=w,w=w===g?R:g))}if(b!==M.outputColorSpace||P!==M.toneMapping){b=M.outputColorSpace,P=M.toneMapping,x.defines={},Dt.getTransfer(b)===Ct&&(x.defines.SRGB_TRANSFER="");const f=vm[P];f&&(x.defines[f]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=h.texture,M.setRenderTarget(l),M.render(E,m),l=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){r.dispose(),g!==null&&g.dispose(),R!==null&&R.dispose(),_.dispose(),x.dispose()}}const tl=new ef,Qr=new Xa(1,1),nl=new Hc,il=new Jd,al=new Oc,ks=[],Ws=[],zs=new Float32Array(16),Xs=new Float32Array(9),qs=new Float32Array(4);function Gi(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let o=ks[a];if(o===void 0&&(o=new Float32Array(a),ks[a]=o),n!==0){i.toArray(o,0);for(let r=1,g=0;r!==n;++r)g+=t,e[r].toArray(o,g)}return o}function Wt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function zt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Qa(e,n){let t=Ws[n];t===void 0&&(t=new Int32Array(n),Ws[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Em(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function xm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Wt(t,n))return;e.uniform2fv(this.addr,n),zt(t,n)}}function Mm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Wt(t,n))return;e.uniform3fv(this.addr,n),zt(t,n)}}function Tm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Wt(t,n))return;e.uniform4fv(this.addr,n),zt(t,n)}}function bm(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Wt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),zt(t,n)}else{if(Wt(t,i))return;qs.set(i),e.uniformMatrix2fv(this.addr,!1,qs),zt(t,i)}}function Am(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Wt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),zt(t,n)}else{if(Wt(t,i))return;Xs.set(i),e.uniformMatrix3fv(this.addr,!1,Xs),zt(t,i)}}function Rm(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(Wt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),zt(t,n)}else{if(Wt(t,i))return;zs.set(i),e.uniformMatrix4fv(this.addr,!1,zs),zt(t,i)}}function wm(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Cm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Wt(t,n))return;e.uniform2iv(this.addr,n),zt(t,n)}}function Pm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Wt(t,n))return;e.uniform3iv(this.addr,n),zt(t,n)}}function ym(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Wt(t,n))return;e.uniform4iv(this.addr,n),zt(t,n)}}function Lm(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Nm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Wt(t,n))return;e.uniform2uiv(this.addr,n),zt(t,n)}}function Dm(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Wt(t,n))return;e.uniform3uiv(this.addr,n),zt(t,n)}}function Im(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Wt(t,n))return;e.uniform4uiv(this.addr,n),zt(t,n)}}function Um(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let o;this.type===e.SAMPLER_2D_SHADOW?(Qr.compareFunction=t.isReversedDepthBuffer()?ro:oo,o=Qr):o=tl,t.setTexture2D(n||o,a)}function Fm(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||il,a)}function Om(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||al,a)}function Bm(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||nl,a)}function Gm(e){switch(e){case 5126:return Em;case 35664:return xm;case 35665:return Mm;case 35666:return Tm;case 35674:return bm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return wm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return ym;case 5125:return Lm;case 36294:return Nm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}function Hm(e,n){e.uniform1fv(this.addr,n)}function Vm(e,n){const t=Gi(n,this.size,2);e.uniform2fv(this.addr,t)}function km(e,n){const t=Gi(n,this.size,3);e.uniform3fv(this.addr,t)}function Wm(e,n){const t=Gi(n,this.size,4);e.uniform4fv(this.addr,t)}function zm(e,n){const t=Gi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Xm(e,n){const t=Gi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function qm(e,n){const t=Gi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ym(e,n){e.uniform1iv(this.addr,n)}function Km(e,n){e.uniform2iv(this.addr,n)}function jm(e,n){e.uniform3iv(this.addr,n)}function $m(e,n){e.uniform4iv(this.addr,n)}function Zm(e,n){e.uniform1uiv(this.addr,n)}function Qm(e,n){e.uniform2uiv(this.addr,n)}function Jm(e,n){e.uniform3uiv(this.addr,n)}function e_(e,n){e.uniform4uiv(this.addr,n)}function t_(e,n,t){const i=this.cache,a=n.length,o=Qa(t,a);Wt(i,o)||(e.uniform1iv(this.addr,o),zt(i,o));let r;this.type===e.SAMPLER_2D_SHADOW?r=Qr:r=tl;for(let g=0;g!==a;++g)t.setTexture2D(n[g]||r,o[g])}function n_(e,n,t){const i=this.cache,a=n.length,o=Qa(t,a);Wt(i,o)||(e.uniform1iv(this.addr,o),zt(i,o));for(let r=0;r!==a;++r)t.setTexture3D(n[r]||il,o[r])}function i_(e,n,t){const i=this.cache,a=n.length,o=Qa(t,a);Wt(i,o)||(e.uniform1iv(this.addr,o),zt(i,o));for(let r=0;r!==a;++r)t.setTextureCube(n[r]||al,o[r])}function a_(e,n,t){const i=this.cache,a=n.length,o=Qa(t,a);Wt(i,o)||(e.uniform1iv(this.addr,o),zt(i,o));for(let r=0;r!==a;++r)t.setTexture2DArray(n[r]||nl,o[r])}function r_(e){switch(e){case 5126:return Hm;case 35664:return Vm;case 35665:return km;case 35666:return Wm;case 35674:return zm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return $m;case 5125:return Zm;case 36294:return Qm;case 36295:return Jm;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}class o_{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gm(t.type)}}class s_{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}}class c_{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let o=0,r=a.length;o!==r;++o){const g=a[o];g.setValue(n,t[g.id],i)}}}const Gr=/(\w+)(\])?(\[|\.)?/g;function Ys(e,n){e.seq.push(n),e.map[n.id]=n}function l_(e,n,t){const i=e.name,a=i.length;for(Gr.lastIndex=0;;){const o=Gr.exec(i),r=Gr.lastIndex;let g=o[1];const R=o[2]==="]",_=o[3];if(R&&(g=g|0),_===void 0||_==="["&&r+2===a){Ys(t,_===void 0?new o_(g,e,n):new s_(g,e,n));break}else{let E=t.map[g];E===void 0&&(E=new c_(g),Ys(t,E)),t=E}}}class za{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const g=n.getActiveUniform(t,r),R=n.getUniformLocation(t,g.name);l_(g,R,this)}const a=[],o=[];for(const r of this.seq)r.type===n.SAMPLER_2D_SHADOW||r.type===n.SAMPLER_CUBE_SHADOW||r.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(r):o.push(r);a.length>0&&(this.seq=a.concat(o))}setValue(n,t,i,a){const o=this.map[t];o!==void 0&&o.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let o=0,r=t.length;o!==r;++o){const g=t[o],R=i[g.id];R.needsUpdate!==!1&&g.setValue(n,R.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,o=n.length;a!==o;++a){const r=n[a];r.id in t&&i.push(r)}return i}}function Ks(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const u_=37297;let d_=0;function f_(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),o=Math.min(n+6,t.length);for(let r=a;r<o;r++){const g=r+1;i.push(`${g===n?">":" "} ${g}: ${t[r]}`)}return i.join(`
`)}const js=new st;function p_(e){Dt._getMatrix(js,Dt.workingColorSpace,e);const n=`mat3( ${js.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(e)){case Vc:return[n,"LinearTransferOETF"];case Ct:return[n,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function $s(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),o=(e.getShaderInfoLog(n)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const g=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+f_(e.getShaderSource(n),g)}else return o}function h_(e,n){const t=p_(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const m_={[Kc]:"Linear",[Yc]:"Reinhard",[qc]:"Cineon",[Xc]:"ACESFilmic",[zc]:"AgX",[Wc]:"Neutral",[kc]:"Custom"};function __(e,n){const t=m_[n];return t===void 0?(St("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ba=new Ie;function g_(){Dt.getLuminanceCoefficients(Ba);const e=Ba.x.toFixed(4),n=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function S_(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function E_(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const o=e.getActiveAttrib(n,a),r=o.name;let g=1;o.type===e.FLOAT_MAT2&&(g=2),o.type===e.FLOAT_MAT3&&(g=3),o.type===e.FLOAT_MAT4&&(g=4),t[r]={type:o.type,location:e.getAttribLocation(n,r),locationSize:g}}return t}function pa(e){return e!==""}function Zs(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Qs(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jr(e){return e.replace(x_,T_)}const M_=new Map;function T_(e,n){let t=tt[n];if(t===void 0){const i=M_.get(n);if(i!==void 0)t=tt[i],St('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return Jr(t)}const b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Js(e){return e.replace(b_,A_)}function A_(e,n,t,i){let a="";for(let o=parseInt(n);o<parseInt(t);o++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return a}function ec(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const R_={[ka]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};function w_(e){return R_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const C_={[ga]:"ENVMAP_TYPE_CUBE",[Bi]:"ENVMAP_TYPE_CUBE",[$a]:"ENVMAP_TYPE_CUBE_UV"};function P_(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":C_[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const y_={[Bi]:"ENVMAP_MODE_REFRACTION"};function L_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const N_={[Qd]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function D_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":N_[e.combine]||"ENVMAP_BLENDING_NONE"}function I_(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function U_(e,n,t,i){const a=e.getContext(),o=t.defines;let r=t.vertexShader,g=t.fragmentShader;const R=w_(t),_=P_(t),x=L_(t),E=D_(t),m=I_(t),b=v_(t),P=S_(o),y=a.createProgram();let p,l,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P].filter(pa).join(`
`),p.length>0&&(p+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P].filter(pa).join(`
`),l.length>0&&(l+=`
`)):(p=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),l=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,P,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+x:"",t.envMap?"#define "+E:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+R:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Dn?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),r=Jr(r),r=Zs(r,t),r=Qs(r,t),g=Jr(g),g=Zs(g,t),g=Qs(g,t),r=Js(r),g=Js(g),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,p=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,l=["#define varying in",t.glslVersion===Is?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Is?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const F=D+p+r,M=D+l+g,A=Ks(a,a.VERTEX_SHADER,F),h=Ks(a,a.FRAGMENT_SHADER,M);a.attachShader(y,A),a.attachShader(y,h),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function w(B){if(e.debug.checkShaderErrors){const W=a.getProgramInfoLog(y)||"",q=a.getShaderInfoLog(A)||"",O=a.getShaderInfoLog(h)||"",$=W.trim(),K=q.trim(),J=O.trim();let oe=!0,ie=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(oe=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,A,h);else{const se=$s(a,A,"vertex"),ce=$s(a,h,"fragment");yt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+$+`
`+se+`
`+ce)}else $!==""?St("WebGLProgram: Program Info Log:",$):(K===""||J==="")&&(ie=!1);ie&&(B.diagnostics={runnable:oe,programLog:$,vertexShader:{log:K,prefix:p},fragmentShader:{log:J,prefix:l}})}a.deleteShader(A),a.deleteShader(h),f=new za(a,y),v=E_(a,y)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(y,u_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=h,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new B_(n),t.set(n,i)),i}}class B_{constructor(n){this.id=F_++,this.code=n,this.usedTimes=0}}function G_(e){return e===Fi||e===jr||e===$r}function H_(e,n,t,i,a,o){const r=new qd,g=new O_,R=new Set,_=[],x=new Map,E=i.logarithmicDepthBuffer;let m=i.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function P(f){return R.add(f),f===0?"uv":`uv${f}`}function y(f,v,I,B,W,q){const O=B.fog,$=W.geometry,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?B.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,oe=n.get(f.envMap||K,J),ie=oe&&oe.mapping===$a?oe.image.height:null,se=b[f.type];f.precision!==null&&(m=i.getMaxPrecision(f.precision),m!==f.precision&&St("WebGLProgram.getParameters:",f.precision,"not supported, using",m,"instead."));const ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ye=ce!==void 0?ce.length:0;let Ve=0;$.morphAttributes.position!==void 0&&(Ve=1),$.morphAttributes.normal!==void 0&&(Ve=2),$.morphAttributes.color!==void 0&&(Ve=3);let ct,Re,Be,Y;if(se){const ht=Ln[se];ct=ht.vertexShader,Re=ht.fragmentShader}else{ct=f.vertexShader,Re=f.fragmentShader;const ht=g.getVertexShaderStage(f),it=g.getFragmentShaderStage(f);g.update(f,ht,it),Be=ht.id,Y=it.id}const ne=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),ze=W.isInstancedMesh===!0,fe=W.isBatchedMesh===!0,Ae=!!f.map,rt=!!f.matcap,ke=!!oe,Ze=!!f.aoMap,Ke=!!f.lightMap,je=!!f.bumpMap&&f.wireframe===!1,dt=!!f.normalMap,lt=!!f.displacementMap,Yt=!!f.emissiveMap,Et=!!f.metalnessMap,mt=!!f.roughnessMap,N=f.anisotropy>0,Gt=f.clearcoat>0,ft=f.dispersion>0,T=f.retroreflectivity>0,s=f.iridescence>0,G=f.sheen>0,X=f.transmission>0,j=N&&!!f.anisotropyMap,ue=Gt&&!!f.clearcoatMap,_e=Gt&&!!f.clearcoatNormalMap,Z=Gt&&!!f.clearcoatRoughnessMap,te=s&&!!f.iridescenceMap,ge=s&&!!f.iridescenceThicknessMap,Oe=G&&!!f.sheenColorMap,ve=G&&!!f.sheenRoughnessMap,me=!!f.specularMap,Ne=!!f.specularColorMap,Ge=!!f.specularIntensityMap,$e=X&&!!f.transmissionMap,L=X&&!!f.thicknessMap,pe=!!f.gradientMap,Q=!!f.alphaMap,he=f.alphaTest>0,Me=!!f.alphaHash,ae=!!f.extensions;let De=Dn;f.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(De=e.toneMapping);const Ue={shaderID:se,shaderType:f.type,shaderName:f.name,vertexShader:ct,fragmentShader:Re,defines:f.defines,customVertexShaderID:Be,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:m,batching:fe,batchingColor:fe&&W._colorsTexture!==null,instancing:ze,instancingColor:ze&&W.instanceColor!==null,instancingMorph:ze&&W.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ae,matcap:rt,envMap:ke,envMapMode:ke&&oe.mapping,envMapCubeUVHeight:ie,aoMap:Ze,lightMap:Ke,bumpMap:je,normalMap:dt,displacementMap:lt,emissiveMap:Yt,normalMapObjectSpace:dt&&f.normalMapType===Od,normalMapTangentSpace:dt&&f.normalMapType===ns,packedNormalMap:dt&&f.normalMapType===ns&&G_(f.normalMap.format),metalnessMap:Et,roughnessMap:mt,anisotropy:N,anisotropyMap:j,clearcoat:Gt,clearcoatMap:ue,clearcoatNormalMap:_e,clearcoatRoughnessMap:Z,dispersion:ft,retroreflection:T,iridescence:s,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:G,sheenColorMap:Oe,sheenRoughnessMap:ve,specularMap:me,specularColorMap:Ne,specularIntensityMap:Ge,transmission:X,transmissionMap:$e,thicknessMap:L,gradientMap:pe,opaque:f.transparent===!1&&f.blending===Wa&&f.alphaToCoverage===!1,alphaMap:Q,alphaTest:he,alphaHash:Me,combine:f.combine,mapUv:Ae&&P(f.map.channel),aoMapUv:Ze&&P(f.aoMap.channel),lightMapUv:Ke&&P(f.lightMap.channel),bumpMapUv:je&&P(f.bumpMap.channel),normalMapUv:dt&&P(f.normalMap.channel),displacementMapUv:lt&&P(f.displacementMap.channel),emissiveMapUv:Yt&&P(f.emissiveMap.channel),metalnessMapUv:Et&&P(f.metalnessMap.channel),roughnessMapUv:mt&&P(f.roughnessMap.channel),anisotropyMapUv:j&&P(f.anisotropyMap.channel),clearcoatMapUv:ue&&P(f.clearcoatMap.channel),clearcoatNormalMapUv:_e&&P(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&P(f.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&P(f.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&P(f.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&P(f.sheenColorMap.channel),sheenRoughnessMapUv:ve&&P(f.sheenRoughnessMap.channel),specularMapUv:me&&P(f.specularMap.channel),specularColorMapUv:Ne&&P(f.specularColorMap.channel),specularIntensityMapUv:Ge&&P(f.specularIntensityMap.channel),transmissionMapUv:$e&&P(f.transmissionMap.channel),thicknessMapUv:L&&P(f.thicknessMap.channel),alphaMapUv:Q&&P(f.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(dt||N),vertexNormals:!!$.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(Ae||Q),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||$.attributes.normal===void 0&&dt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:xe,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ye,morphTextureStride:Ve,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:Ae&&f.map.isVideoTexture===!0&&Dt.getTransfer(f.map.colorSpace)===Ct,decodeVideoTextureEmissive:Yt&&f.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(f.emissiveMap.colorSpace)===Ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===xn,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ae&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&f.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ue.vertexUv1s=R.has(1),Ue.vertexUv2s=R.has(2),Ue.vertexUv3s=R.has(3),R.clear(),Ue}function p(f){const v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(const I in f.defines)v.push(I),v.push(f.defines[I]);return f.isRawShaderMaterial===!1&&(l(v,f),D(v,f),v.push(e.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()}function l(f,v){f.push(v.precision),f.push(v.outputColorSpace),f.push(v.envMapMode),f.push(v.envMapCubeUVHeight),f.push(v.mapUv),f.push(v.alphaMapUv),f.push(v.lightMapUv),f.push(v.aoMapUv),f.push(v.bumpMapUv),f.push(v.normalMapUv),f.push(v.displacementMapUv),f.push(v.emissiveMapUv),f.push(v.metalnessMapUv),f.push(v.roughnessMapUv),f.push(v.anisotropyMapUv),f.push(v.clearcoatMapUv),f.push(v.clearcoatNormalMapUv),f.push(v.clearcoatRoughnessMapUv),f.push(v.iridescenceMapUv),f.push(v.iridescenceThicknessMapUv),f.push(v.sheenColorMapUv),f.push(v.sheenRoughnessMapUv),f.push(v.specularMapUv),f.push(v.specularColorMapUv),f.push(v.specularIntensityMapUv),f.push(v.transmissionMapUv),f.push(v.thicknessMapUv),f.push(v.combine),f.push(v.fogExp2),f.push(v.sizeAttenuation),f.push(v.morphTargetsCount),f.push(v.morphAttributeCount),f.push(v.numSunLights),f.push(v.numDirLights),f.push(v.numPointLights),f.push(v.numSpotLights),f.push(v.numSpotLightMaps),f.push(v.numHemiLights),f.push(v.numRectAreaLights),f.push(v.numSunLightShadows),f.push(v.numDirLightShadows),f.push(v.numPointLightShadows),f.push(v.numSpotLightShadows),f.push(v.numSpotLightShadowsWithMaps),f.push(v.numLightProbes),f.push(v.shadowMapType),f.push(v.toneMapping),f.push(v.numClippingPlanes),f.push(v.numClipIntersection),f.push(v.depthPacking)}function D(f,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function F(f){const v=b[f.type];let I;if(v){const B=Ln[v];I=Fd.clone(B.uniforms)}else I=f.uniforms;return I}function M(f,v){let I=x.get(v);return I!==void 0?++I.usedTimes:(I=new U_(e,v,f,a),_.push(I),x.set(v,I)),I}function A(f){if(--f.usedTimes===0){const v=_.indexOf(f);_[v]=_[_.length-1],_.pop(),x.delete(f.cacheKey),f.destroy()}}function h(f){g.remove(f)}function w(){g.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:F,acquireProgram:M,releaseProgram:A,releaseShaderCache:h,programs:_,dispose:w}}function V_(){let e=new WeakMap;function n(r){return e.has(r)}function t(r){let g=e.get(r);return g===void 0&&(g={},e.set(r,g)),g}function i(r){e.delete(r)}function a(r,g,R){e.get(r)[g]=R}function o(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:o}}function k_(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function tc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function nc(){const e=[];let n=0;const t=[],i=[],a=[];function o(){n=0,t.length=0,i.length=0,a.length=0}function r(m){let b=0;return m.isInstancedMesh&&(b+=2),m.isSkinnedMesh&&(b+=1),b}function g(m,b,P,y,p,l){let D=e[n];return D===void 0?(D={id:m.id,object:m,geometry:b,material:P,materialVariant:r(m),groupOrder:y,renderOrder:m.renderOrder,z:p,group:l},e[n]=D):(D.id=m.id,D.object=m,D.geometry=b,D.material=P,D.materialVariant=r(m),D.groupOrder=y,D.renderOrder=m.renderOrder,D.z=p,D.group=l),n++,D}function R(m,b,P,y,p,l,D){D.reversedDepth===!0&&(p=-p);const F=g(m,b,P,y,p,l);P.transmission>0?i.push(F):P.transparent===!0?a.push(F):t.push(F)}function _(m,b,P,y,p,l){const D=g(m,b,P,y,p,l);P.transmission>0?i.unshift(D):P.transparent===!0?a.unshift(D):t.unshift(D)}function x(m,b){t.length>1&&t.sort(m||k_),i.length>1&&i.sort(b||tc),a.length>1&&a.sort(b||tc)}function E(){for(let m=n,b=e.length;m<b;m++){const P=e[m];if(P.id===null)break;P.id=null,P.object=null,P.geometry=null,P.material=null,P.group=null}}return{opaque:t,transmissive:i,transparent:a,init:o,push:R,unshift:_,finish:E,sort:x}}function W_(){let e=new WeakMap;function n(i,a){const o=e.get(i);let r;return o===void 0?(r=new nc,e.set(i,[r])):a>=o.length?(r=new nc,o.push(r)):r=o[a],r}function t(){e=new WeakMap}return{get:n,dispose:t}}function z_(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ie,color:new Rt};break;case"SpotLight":t={position:new Ie,direction:new Ie,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ie,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ie,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new Ie,halfWidth:new Ie,halfHeight:new Ie};break}return e[n.id]=t,t}}}function X_(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let q_=0;function Y_(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function K_(e){const n=new z_,t=X_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)i.probe.push(new Ie);const a=new Ie,o=new ii,r=new ii;function g(_){let x=0,E=0,m=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let b=0,P=0,y=0,p=0,l=0,D=0,F=0,M=0,A=0,h=0,w=0,f=0,v=0,I=0;_.sort(Y_);for(let W=0,q=_.length;W<q;W++){const O=_[W],$=O.color,K=O.intensity,J=O.distance;let oe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Fi?oe=O.shadow.map.texture:oe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)x+=$.r*K,E+=$.g*K,m+=$.b*K;else if(O.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(O.sh.coefficients[ie],K);I++}else if(O.isSunLight){const ie=n.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const se=O.shadow,ce=t.get(O);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[P]=ce,i.sunShadowMap[P]=oe;const Ye=se.getViewportCount();for(let Ve=0;Ve<Ye;Ve++)i.sunShadowMatrix[y+Ve]=se.getMatrix(Ve),i.sunShadowCascade[y+Ve]=se._cascadeData[Ve];y+=Ye,P++}i.sun[b]=ie,b++}else if(O.isDirectionalLight){const ie=n.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const se=O.shadow,ce=t.get(O);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.directionalShadow[p]=ce,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=ie,p++}else if(O.isSpotLight){const ie=n.get(O);ie.position.setFromMatrixPosition(O.matrixWorld),ie.color.copy($).multiplyScalar(K),ie.distance=J,ie.coneCos=Math.cos(O.angle),ie.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ie.decay=O.decay,i.spot[D]=ie;const se=O.shadow;if(O.map&&(i.spotLightMap[f]=O.map,f++,se.updateMatrices(O),O.castShadow&&v++),i.spotLightMatrix[D]=se.matrix,O.castShadow){const ce=t.get(O);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.spotShadow[D]=ce,i.spotShadowMap[D]=oe,w++}D++}else if(O.isRectAreaLight){const ie=n.get(O);ie.color.copy($).multiplyScalar(K),ie.halfWidth.set(O.width*.5,0,0),ie.halfHeight.set(0,O.height*.5,0),i.rectArea[F]=ie,F++}else if(O.isPointLight){const ie=n.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity),ie.distance=O.distance,ie.decay=O.decay,O.castShadow){const se=O.shadow,ce=t.get(O);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,ce.shadowCameraNear=se.camera.near,ce.shadowCameraFar=se.camera.far,i.pointShadow[l]=ce,i.pointShadowMap[l]=oe,i.pointShadowMatrix[l]=O.shadow.matrix,h++}i.point[l]=ie,l++}else if(O.isHemisphereLight){const ie=n.get(O);ie.skyColor.copy(O.color).multiplyScalar(K),ie.groundColor.copy(O.groundColor).multiplyScalar(K),i.hemi[M]=ie,M++}}F>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=x,i.ambient[1]=E,i.ambient[2]=m;const B=i.hash;(B.sunLength!==b||B.directionalLength!==p||B.pointLength!==l||B.spotLength!==D||B.rectAreaLength!==F||B.hemiLength!==M||B.numSunShadows!==P||B.numDirectionalShadows!==A||B.numPointShadows!==h||B.numSpotShadows!==w||B.numSpotMaps!==f||B.numLightProbes!==I)&&(i.sun.length=b,i.directional.length=p,i.spot.length=D,i.rectArea.length=F,i.point.length=l,i.hemi.length=M,i.sunShadow.length=P,i.sunShadowMap.length=P,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=h,i.pointShadowMap.length=h,i.pointShadowMatrix.length=h,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+f-v,i.spotLightMap.length=f,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=I,B.sunLength=b,B.directionalLength=p,B.pointLength=l,B.spotLength=D,B.rectAreaLength=F,B.hemiLength=M,B.numSunShadows=P,B.numDirectionalShadows=A,B.numPointShadows=h,B.numSpotShadows=w,B.numSpotMaps=f,B.numLightProbes=I,i.version=q_++)}function R(_,x){let E=0,m=0,b=0,P=0,y=0,p=0;const l=x.matrixWorldInverse;for(let D=0,F=_.length;D<F;D++){const M=_[D];if(M.isSunLight){const A=i.sun[E];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(l),E++}else if(M.isDirectionalLight){const A=i.directional[m];A.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(l),m++}else if(M.isSpotLight){const A=i.spot[P];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(l),A.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(l),P++}else if(M.isRectAreaLight){const A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(l),r.identity(),o.copy(M.matrixWorld),o.premultiply(l),r.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),y++}else if(M.isPointLight){const A=i.point[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(l),b++}else if(M.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(l),p++}}}return{setup:g,setupView:R,state:i}}function ic(e){const n=new K_(e),t=[],i=[],a=[];function o(m){E.camera=m,t.length=0,i.length=0,a.length=0}function r(m){t.push(m)}function g(m){i.push(m)}function R(m){a.push(m)}function _(){n.setup(t)}function x(m){n.setupView(t,m)}const E={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:E,setupLights:_,setupLightsView:x,pushLight:r,pushShadow:g,pushLightProbeGrid:R}}function j_(e){let n=new WeakMap;function t(a,o=0){const r=n.get(a);let g;return r===void 0?(g=new ic(e),n.set(a,[g])):o>=r.length?(g=new ic(e),r.push(g)):g=r[o],g}function i(){n=new WeakMap}return{get:t,dispose:i}}const $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q_=[new Ie(1,0,0),new Ie(-1,0,0),new Ie(0,1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1)],J_=[new Ie(0,-1,0),new Ie(0,-1,0),new Ie(0,0,1),new Ie(0,0,-1),new Ie(0,-1,0),new Ie(0,-1,0)],ac=new ii,la=new Ie,Hr=new Ie;function eg(e,n,t){let i=new Cc;const a=new tn,o=new tn,r=new un,g=new md,R=new _d,_={},x=t.maxTextureSize,E={[ma]:hn,[hn]:ma,[xn]:xn},m=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tn},radius:{value:4}},vertexShader:$_,fragmentShader:Z_}),b=m.clone();b.defines.HORIZONTAL_PASS=1;const P=new vi;P.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Tn(P,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let l=this.type;this.render=function(h,w,f){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||h.length===0)return;this.type===gd&&(St("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ka);const v=e.getRenderTarget(),I=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),W=e.state;W.setBlending(Wn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const q=l!==this.type;q&&w.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach($=>$.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,$=h.length;O<$;O++){const K=h[O],J=K.shadow;if(J===void 0){St("WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;a.copy(J.mapSize);const oe=J.getFrameExtents();a.multiply(oe),o.copy(J.mapSize),(a.x>x||a.y>x)&&(a.x>x&&(o.x=Math.floor(x/oe.x),a.x=o.x*oe.x,J.mapSize.x=o.x),a.y>x&&(o.y=Math.floor(x/oe.y),a.y=o.y*oe.y,J.mapSize.y=o.y));const ie=e.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ie,J.map===null||q===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===fa){if(K.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Mn(a.x,a.y,{format:Fi,type:zn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),J.map.texture.name=K.name+".shadowMap",J.map.depthTexture=new Xa(a.x,a.y,Jn),J.map.depthTexture.name=K.name+".shadowMapDepth",J.map.depthTexture.format=Oi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=_i,J.map.depthTexture.magFilter=_i}else K.isPointLight?(J.map=new el(a.x),J.map.depthTexture=new vd(a.x,Si)):(J.map=new Mn(a.x,a.y),J.map.depthTexture=new Xa(a.x,a.y,Si)),J.map.depthTexture.name=K.name+".shadowMap",J.map.depthTexture.format=Oi,this.type===ka?(J.map.depthTexture.compareFunction=ie?ro:oo,J.map.depthTexture.minFilter=pn,J.map.depthTexture.magFilter=pn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=_i,J.map.depthTexture.magFilter=_i);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==a.x||J.map.height!==a.y)&&J.map.setSize(a.x,a.y);const se=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();K.isPointLight!==!0&&J.updateMatrices(K,f);for(let ce=0;ce<se;ce++){const Ye=J.getCamera(ce);if(K.isPointLight){const Ve=J.camera,ct=J.matrix,Re=K.distance||Ve.far;Re!==Ve.far&&(Ve.far=Re,Ve.updateProjectionMatrix()),la.setFromMatrixPosition(K.matrixWorld),Ve.position.copy(la),Hr.copy(Ve.position),Hr.add(Q_[ce]),Ve.up.copy(J_[ce]),Ve.lookAt(Hr),Ve.updateMatrixWorld(),ct.makeTranslation(-la.x,-la.y,-la.z),ac.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse),J._frustum.setFromProjectionMatrix(ac,Ve.coordinateSystem,Ve.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)e.setRenderTarget(J.map,ce),e.clear();else{ce===0&&(e.setRenderTarget(J.map),e.clear());const Ve=J.getViewport(ce);r.set(o.x*Ve.x,o.y*Ve.y,o.x*Ve.z,o.y*Ve.w),W.viewport(r)}i=J.getFrustum(ce),M(w,f,Ye,K,this.type)}J.isPointLightShadow!==!0&&this.type===fa&&D(J,f),J.needsUpdate=!1}l=this.type,p.needsUpdate=!1,e.setRenderTarget(v,I,B)};function D(h,w){const f=n.update(y);m.defines.VSM_SAMPLES!==h.blurSamples&&(m.defines.VSM_SAMPLES=h.blurSamples,b.defines.VSM_SAMPLES=h.blurSamples,m.needsUpdate=!0,b.needsUpdate=!0),h.mapPass===null?h.mapPass=new Mn(a.x,a.y,{format:Fi,type:zn}):(h.mapPass.width!==h.map.width||h.mapPass.height!==h.map.height)&&h.mapPass.setSize(h.map.width,h.map.height),m.uniforms.shadow_pass.value=h.map.depthTexture,m.uniforms.resolution.value.set(h.map.width,h.map.height),m.uniforms.radius.value=h.radius,e.setRenderTarget(h.mapPass),e.clear(),e.renderBufferDirect(w,null,f,m,y,null),b.uniforms.shadow_pass.value=h.mapPass.texture,b.uniforms.resolution.value.set(h.map.width,h.map.height),b.uniforms.radius.value=h.radius,e.setRenderTarget(h.map),e.clear(),e.renderBufferDirect(w,null,f,b,y,null)}function F(h,w,f,v){let I=null;const B=f.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(B!==void 0)I=B;else if(I=f.isPointLight===!0?R:g,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const W=I.uuid,q=w.uuid;let O=_[W];O===void 0&&(O={},_[W]=O);let $=O[q];$===void 0&&($=I.clone(),O[q]=$,w.addEventListener("dispose",A)),I=$}if(I.visible=w.visible,I.wireframe=w.wireframe,v===fa?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:E[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,f.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=e.properties.get(I);W.light=f}return I}function M(h,w,f,v,I){if(h.visible===!1)return;if(h.layers.test(w.layers)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&I===fa)&&(!h.frustumCulled||h.intersectsFrustum(i))){h.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,h.matrixWorld);const q=n.update(h),O=h.material;if(Array.isArray(O)){const $=q.groups;for(let K=0,J=$.length;K<J;K++){const oe=$[K],ie=O[oe.materialIndex];if(ie&&ie.visible){const se=F(h,ie,v,I);h.onBeforeShadow(e,h,w,f,q,se,oe),e.renderBufferDirect(f,null,q,se,h,oe),h.onAfterShadow(e,h,w,f,q,se,oe)}}}else if(O.visible){const $=F(h,O,v,I);h.onBeforeShadow(e,h,w,f,q,$,null),e.renderBufferDirect(f,null,q,$,h,null),h.onAfterShadow(e,h,w,f,q,$,null)}}const W=h.children;for(let q=0,O=W.length;q<O;q++)M(W[q],w,f,v,I)}function A(h){h.target.removeEventListener("dispose",A);for(const f in _){const v=_[f],I=h.target.uuid;I in v&&(v[I].dispose(),delete v[I])}}}function tg(e,n){function t(){let L=!1;const pe=new un;let Q=null;const he=new un(0,0,0,0);return{setMask:function(Me){Q!==Me&&!L&&(e.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){L=Me},setClear:function(Me,ae,De,Ue,ht){ht===!0&&(Me*=Ue,ae*=Ue,De*=Ue),pe.set(Me,ae,De,Ue),he.equals(pe)===!1&&(e.clearColor(Me,ae,De,Ue),he.copy(pe))},reset:function(){L=!1,Q=null,he.set(-1,0,0,0)}}}function i(){let L=!1,pe=!1,Q=null,he=null,Me=null;return{setReversed:function(ae){if(pe!==ae){const De=n.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),pe=ae;const Ue=Me;Me=null,this.setClear(Ue)}},getReversed:function(){return pe},setTest:function(ae){ae?ne(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(ae){Q!==ae&&!L&&(e.depthMask(ae),Q=ae)},setFunc:function(ae){if(pe&&(ae=tf[ae]),he!==ae){switch(ae){case Nd:e.depthFunc(e.NEVER);break;case Ld:e.depthFunc(e.ALWAYS);break;case yd:e.depthFunc(e.LESS);break;case Zo:e.depthFunc(e.LEQUAL);break;case Pd:e.depthFunc(e.EQUAL);break;case Cd:e.depthFunc(e.GEQUAL);break;case wd:e.depthFunc(e.GREATER);break;case Rd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=ae}},setLocked:function(ae){L=ae},setClear:function(ae){Me!==ae&&(Me=ae,pe&&(ae=1-ae),e.clearDepth(ae))},reset:function(){L=!1,Q=null,he=null,Me=null,pe=!1}}}function a(){let L=!1,pe=null,Q=null,he=null,Me=null,ae=null,De=null,Ue=null,ht=null;return{setTest:function(it){L||(it?ne(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(it){pe!==it&&!L&&(e.stencilMask(it),pe=it)},setFunc:function(it,nn,dn){(Q!==it||he!==nn||Me!==dn)&&(e.stencilFunc(it,nn,dn),Q=it,he=nn,Me=dn)},setOp:function(it,nn,dn){(ae!==it||De!==nn||Ue!==dn)&&(e.stencilOp(it,nn,dn),ae=it,De=nn,Ue=dn)},setLocked:function(it){L=it},setClear:function(it){ht!==it&&(e.clearStencil(it),ht=it)},reset:function(){L=!1,pe=null,Q=null,he=null,Me=null,ae=null,De=null,Ue=null,ht=null}}}const o=new t,r=new i,g=new a,R=new WeakMap,_=new WeakMap;let x={},E={},m={},b=new WeakMap,P=[],y=null,p=!1,l=null,D=null,F=null,M=null,A=null,h=null,w=null,f=new Rt(0,0,0),v=0,I=!1,B=null,W=null,q=null,O=null,$=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,oe=0;const ie=e.getParameter(e.VERSION);ie.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),J=oe>=1):ie.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),J=oe>=2);let se=null,ce={};const Ye=e.getParameter(e.SCISSOR_BOX),Ve=e.getParameter(e.VIEWPORT),ct=new un().fromArray(Ye),Re=new un().fromArray(Ve);function Be(L,pe,Q,he){const Me=new Uint8Array(4),ae=e.createTexture();e.bindTexture(L,ae),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let De=0;De<Q;De++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(pe,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(pe+De,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return ae}const Y={};Y[e.TEXTURE_2D]=Be(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=Be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=Be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=Be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),g.setClear(0),ne(e.DEPTH_TEST),r.setFunc(Zo),je(!1),dt(Qo),ne(e.CULL_FACE),Ze(Wn);function ne(L){x[L]!==!0&&(e.enable(L),x[L]=!0)}function xe(L){x[L]!==!1&&(e.disable(L),x[L]=!1)}function ze(L,pe){return m[L]!==pe?(e.bindFramebuffer(L,pe),m[L]=pe,L===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=pe),L===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=pe),!0):!1}function fe(L,pe){let Q=P,he=!1;if(L){Q=b.get(pe),Q===void 0&&(Q=[],b.set(pe,Q));const Me=L.textures;if(Q.length!==Me.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,De=Me.length;ae<De;ae++)Q[ae]=e.COLOR_ATTACHMENT0+ae;Q.length=Me.length,he=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,he=!0);he&&e.drawBuffers(Q)}function Ae(L){return y!==L?(e.useProgram(L),y=L,!0):!1}const rt={[sa]:e.FUNC_ADD,[zu]:e.FUNC_SUBTRACT,[Wu]:e.FUNC_REVERSE_SUBTRACT};rt[nf]=e.MIN,rt[af]=e.MAX;const ke={[rd]:e.ZERO,[ad]:e.ONE,[id]:e.SRC_COLOR,[nd]:e.SRC_ALPHA,[td]:e.SRC_ALPHA_SATURATE,[ed]:e.DST_COLOR,[Ju]:e.DST_ALPHA,[Qu]:e.ONE_MINUS_SRC_COLOR,[Zu]:e.ONE_MINUS_SRC_ALPHA,[$u]:e.ONE_MINUS_DST_COLOR,[ju]:e.ONE_MINUS_DST_ALPHA,[Ku]:e.CONSTANT_COLOR,[Yu]:e.ONE_MINUS_CONSTANT_COLOR,[qu]:e.CONSTANT_ALPHA,[Xu]:e.ONE_MINUS_CONSTANT_ALPHA};function Ze(L,pe,Q,he,Me,ae,De,Ue,ht,it){if(L===Wn){p===!0&&(xe(e.BLEND),p=!1);return}if(p===!1&&(ne(e.BLEND),p=!0),L!==Ud){if(L!==l||it!==I){if((D!==sa||A!==sa)&&(e.blendEquation(e.FUNC_ADD),D=sa,A=sa),it)switch(L){case Wa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ts:e.blendFunc(e.ONE,e.ONE);break;case es:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:yt("WebGLState: Invalid blending: ",L);break}else switch(L){case Wa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ts:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case es:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",L);break}F=null,M=null,h=null,w=null,f.set(0,0,0),v=0,l=L,I=it}return}Me=Me||pe,ae=ae||Q,De=De||he,(pe!==D||Me!==A)&&(e.blendEquationSeparate(rt[pe],rt[Me]),D=pe,A=Me),(Q!==F||he!==M||ae!==h||De!==w)&&(e.blendFuncSeparate(ke[Q],ke[he],ke[ae],ke[De]),F=Q,M=he,h=ae,w=De),(Ue.equals(f)===!1||ht!==v)&&(e.blendColor(Ue.r,Ue.g,Ue.b,ht),f.copy(Ue),v=ht),l=L,I=!1}function Ke(L,pe){L.side===xn?xe(e.CULL_FACE):ne(e.CULL_FACE);let Q=L.side===hn;pe&&(Q=!Q),je(Q),L.blending===Wa&&L.transparent===!1?Ze(Wn):Ze(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);const he=L.stencilWrite;g.setTest(he),he&&(g.setMask(L.stencilWriteMask),g.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),g.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){B!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),B=L)}function dt(L){L!==Dd?(ne(e.CULL_FACE),L!==W&&(L===Qo?e.cullFace(e.BACK):L===Id?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),W=L}function lt(L){L!==q&&(J&&e.lineWidth(L),q=L)}function Yt(L,pe,Q){L?(ne(e.POLYGON_OFFSET_FILL),(O!==pe||$!==Q)&&(O=pe,$=Q,r.getReversed()&&(pe=-pe),e.polygonOffset(pe,Q))):xe(e.POLYGON_OFFSET_FILL)}function Et(L){L?ne(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function mt(L){L===void 0&&(L=e.TEXTURE0+K-1),se!==L&&(e.activeTexture(L),se=L)}function N(L,pe,Q){Q===void 0&&(se===null?Q=e.TEXTURE0+K-1:Q=se);let he=ce[Q];he===void 0&&(he={type:void 0,texture:void 0},ce[Q]=he),(he.type!==L||he.texture!==pe)&&(se!==Q&&(e.activeTexture(Q),se=Q),e.bindTexture(L,pe||Y[L]),he.type=L,he.texture=pe)}function Gt(){const L=ce[se];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ft(){try{e.compressedTexImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function T(){try{e.compressedTexImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function s(){try{e.texSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function G(){try{e.texSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function j(){try{e.compressedTexSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ue(){try{e.texStorage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function _e(){try{e.texStorage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function Z(){try{e.texImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function te(){try{e.texImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ge(L){return E[L]!==void 0?E[L]:e.getParameter(L)}function Oe(L,pe){E[L]!==pe&&(e.pixelStorei(L,pe),E[L]=pe)}function ve(L){ct.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),ct.copy(L))}function me(L){Re.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),Re.copy(L))}function Ne(L,pe){let Q=_.get(pe);Q===void 0&&(Q=new WeakMap,_.set(pe,Q));let he=Q.get(L);he===void 0&&(he=e.getUniformBlockIndex(pe,L.name),Q.set(L,he))}function Ge(L,pe){const he=_.get(pe).get(L);R.get(pe)!==he&&(e.uniformBlockBinding(pe,he,L.__bindingPointIndex),R.set(pe,he))}function $e(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),x={},E={},se=null,ce={},m={},b=new WeakMap,P=[],y=null,p=!1,l=null,D=null,F=null,M=null,A=null,h=null,w=null,f=new Rt(0,0,0),v=0,I=!1,B=null,W=null,q=null,O=null,$=null,ct.set(0,0,e.canvas.width,e.canvas.height),Re.set(0,0,e.canvas.width,e.canvas.height),o.reset(),r.reset(),g.reset()}return{buffers:{color:o,depth:r,stencil:g},enable:ne,disable:xe,bindFramebuffer:ze,drawBuffers:fe,useProgram:Ae,setBlending:Ze,setMaterial:Ke,setFlipSided:je,setCullFace:dt,setLineWidth:lt,setPolygonOffset:Yt,setScissorTest:Et,activeTexture:mt,bindTexture:N,unbindTexture:Gt,compressedTexImage2D:ft,compressedTexImage3D:T,texImage2D:Z,texImage3D:te,pixelStorei:Oe,getParameter:ge,updateUBOMapping:Ne,uniformBlockBinding:Ge,texStorage2D:ue,texStorage3D:_e,texSubImage2D:s,texSubImage3D:G,compressedTexSubImage2D:X,compressedTexSubImage3D:j,scissor:ve,viewport:me,reset:$e}}function ng(e,n,t,i,a,o,r){const g=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,R=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new tn,x=new WeakMap,E=new Set;let m;const b=new WeakMap;let P=!1;try{P=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(T,s){return P?new OffscreenCanvas(T,s):jd("canvas")}function p(T,s,G){let X=1;const j=ft(T);if((j.width>G||j.height>G)&&(X=G/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ue=Math.floor(X*j.width),_e=Math.floor(X*j.height);m===void 0&&(m=y(ue,_e));const Z=s?y(ue,_e):m;return Z.width=ue,Z.height=_e,Z.getContext("2d").drawImage(T,0,0,ue,_e),St("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ue+"x"+_e+")."),Z}else return"data"in T&&St("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function l(T){return T.generateMipmaps}function D(T){e.generateMipmap(T)}function F(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(T,s,G,X,j,ue=!1){if(T!==null){if(e[T]!==void 0)return e[T];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;X&&(_e=n.get("EXT_texture_norm16"),_e||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=s;if(s===e.RED&&(G===e.FLOAT&&(Z=e.R32F),G===e.HALF_FLOAT&&(Z=e.R16F),G===e.UNSIGNED_BYTE&&(Z=e.R8),G===e.UNSIGNED_SHORT&&_e&&(Z=_e.R16_EXT),G===e.SHORT&&_e&&(Z=_e.R16_SNORM_EXT)),s===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.R8UI),G===e.UNSIGNED_SHORT&&(Z=e.R16UI),G===e.UNSIGNED_INT&&(Z=e.R32UI),G===e.BYTE&&(Z=e.R8I),G===e.SHORT&&(Z=e.R16I),G===e.INT&&(Z=e.R32I)),s===e.RG&&(G===e.FLOAT&&(Z=e.RG32F),G===e.HALF_FLOAT&&(Z=e.RG16F),G===e.UNSIGNED_BYTE&&(Z=e.RG8),G===e.UNSIGNED_SHORT&&_e&&(Z=_e.RG16_EXT),G===e.SHORT&&_e&&(Z=_e.RG16_SNORM_EXT)),s===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RG8UI),G===e.UNSIGNED_SHORT&&(Z=e.RG16UI),G===e.UNSIGNED_INT&&(Z=e.RG32UI),G===e.BYTE&&(Z=e.RG8I),G===e.SHORT&&(Z=e.RG16I),G===e.INT&&(Z=e.RG32I)),s===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),G===e.UNSIGNED_INT&&(Z=e.RGB32UI),G===e.BYTE&&(Z=e.RGB8I),G===e.SHORT&&(Z=e.RGB16I),G===e.INT&&(Z=e.RGB32I)),s===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),G===e.UNSIGNED_INT&&(Z=e.RGBA32UI),G===e.BYTE&&(Z=e.RGBA8I),G===e.SHORT&&(Z=e.RGBA16I),G===e.INT&&(Z=e.RGBA32I)),s===e.RGB&&(G===e.UNSIGNED_SHORT&&_e&&(Z=_e.RGB16_EXT),G===e.SHORT&&_e&&(Z=_e.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),s===e.RGBA){const te=ue?Vc:Dt.getTransfer(j);G===e.FLOAT&&(Z=e.RGBA32F),G===e.HALF_FLOAT&&(Z=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Z=te===Ct?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&_e&&(Z=_e.RGBA16_EXT),G===e.SHORT&&_e&&(Z=_e.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function A(T,s){let G;return T?s===null||s===Si||s===_a?G=e.DEPTH24_STENCIL8:s===Jn?G=e.DEPTH32F_STENCIL8:s===Ya&&(G=e.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===Si||s===_a?G=e.DEPTH_COMPONENT24:s===Jn?G=e.DEPTH_COMPONENT32F:s===Ya&&(G=e.DEPTH_COMPONENT16),G}function h(T,s){return l(T)===!0||T.isFramebufferTexture&&T.minFilter!==_i&&T.minFilter!==pn?Math.log2(Math.max(s.width,s.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?s.mipmaps.length:1}function w(T){const s=T.target;s.removeEventListener("dispose",w),v(s),s.isVideoTexture&&x.delete(s),s.isHTMLTexture&&E.delete(s)}function f(T){const s=T.target;s.removeEventListener("dispose",f),B(s)}function v(T){const s=i.get(T);if(s.__webglInit===void 0)return;const G=T.source,X=b.get(G);if(X){const j=X[s.__cacheKey];j.usedTimes--,j.usedTimes===0&&I(T),Object.keys(X).length===0&&b.delete(G)}i.remove(T)}function I(T){const s=i.get(T);e.deleteTexture(s.__webglTexture);const G=T.source,X=b.get(G);delete X[s.__cacheKey],r.memory.textures--}function B(T){const s=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(s.__webglFramebuffer[X]))for(let j=0;j<s.__webglFramebuffer[X].length;j++)e.deleteFramebuffer(s.__webglFramebuffer[X][j]);else e.deleteFramebuffer(s.__webglFramebuffer[X]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[X])}else{if(Array.isArray(s.__webglFramebuffer))for(let X=0;X<s.__webglFramebuffer.length;X++)e.deleteFramebuffer(s.__webglFramebuffer[X]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let X=0;X<s.__webglColorRenderbuffer.length;X++)s.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[X]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const G=T.textures;for(let X=0,j=G.length;X<j;X++){const ue=i.get(G[X]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),r.memory.textures--),i.remove(G[X])}i.remove(T)}let W=0;function q(){W=0}function O(){return W}function $(T){W=T}function K(){const T=W;return T>=a.maxTextures&&St("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),W+=1,T}function J(T){const s=[];return s.push(T.wrapS),s.push(T.wrapT),s.push(T.wrapR||0),s.push(T.magFilter),s.push(T.minFilter),s.push(T.anisotropy),s.push(T.internalFormat),s.push(T.format),s.push(T.type),s.push(T.generateMipmaps),s.push(T.premultiplyAlpha),s.push(T.flipY),s.push(T.unpackAlignment),s.push(T.colorSpace),s.join()}function oe(T,s){const G=i.get(T);if(T.isVideoTexture&&N(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){const X=T.image;if(X===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,T,s);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+s)}function ie(T,s){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){xe(G,T,s);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+s)}function se(T,s){const G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){xe(G,T,s);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+s)}function ce(T,s){const G=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&G.__version!==T.version){ze(G,T,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+s)}const Ye={[sd]:e.REPEAT,[Yr]:e.CLAMP_TO_EDGE,[od]:e.MIRRORED_REPEAT},Ve={[_i]:e.NEAREST,[cd]:e.NEAREST_MIPMAP_NEAREST,[Ua]:e.NEAREST_MIPMAP_LINEAR,[pn]:e.LINEAR,[wr]:e.LINEAR_MIPMAP_NEAREST,[Di]:e.LINEAR_MIPMAP_LINEAR},ct={[hd]:e.NEVER,[pd]:e.ALWAYS,[fd]:e.LESS,[oo]:e.LEQUAL,[dd]:e.EQUAL,[ro]:e.GEQUAL,[ud]:e.GREATER,[ld]:e.NOTEQUAL};function Re(T,s){if(s.type===Jn&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===pn||s.magFilter===wr||s.magFilter===Ua||s.magFilter===Di||s.minFilter===pn||s.minFilter===wr||s.minFilter===Ua||s.minFilter===Di)&&St("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Ye[s.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Ye[s.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Ye[s.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,Ve[s.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Ve[s.minFilter]),s.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ct[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===_i||s.minFilter!==Ua&&s.minFilter!==Di||s.type===Jn&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Be(T,s){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,s.addEventListener("dispose",w));const X=s.source;let j=b.get(X);j===void 0&&(j={},b.set(X,j));const ue=J(s);if(ue!==T.__cacheKey){j[ue]===void 0&&(j[ue]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),j[ue].usedTimes++;const _e=j[T.__cacheKey];_e!==void 0&&(j[T.__cacheKey].usedTimes--,_e.usedTimes===0&&I(s)),T.__cacheKey=ue,T.__webglTexture=j[ue].texture}return G}function Y(T,s,G){return Math.floor(Math.floor(T/G)/s)}function ne(T,s,G,X){const ue=T.updateRanges;if(ue.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,G,X,s.data);else{ue.sort((Oe,ve)=>Oe.start-ve.start);let _e=0;for(let Oe=1;Oe<ue.length;Oe++){const ve=ue[_e],me=ue[Oe],Ne=ve.start+ve.count,Ge=Y(me.start,s.width,4),$e=Y(ve.start,s.width,4);me.start<=Ne+1&&Ge===$e&&Y(me.start+me.count-1,s.width,4)===Ge?ve.count=Math.max(ve.count,me.start+me.count-ve.start):(++_e,ue[_e]=me)}ue.length=_e+1;const Z=t.getParameter(e.UNPACK_ROW_LENGTH),te=t.getParameter(e.UNPACK_SKIP_PIXELS),ge=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let Oe=0,ve=ue.length;Oe<ve;Oe++){const me=ue[Oe],Ne=Math.floor(me.start/4),Ge=Math.ceil(me.count/4),$e=Ne%s.width,L=Math.floor(Ne/s.width),pe=Ge,Q=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(e.UNPACK_SKIP_ROWS,L),t.texSubImage2D(e.TEXTURE_2D,0,$e,L,pe,Q,G,X,s.data)}T.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,te),t.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function xe(T,s,G){let X=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(X=e.TEXTURE_3D);const j=Be(T,s),ue=s.source;t.bindTexture(X,T.__webglTexture,e.TEXTURE0+G);const _e=i.get(ue);if(ue.version!==_e.__version||j===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&s.image instanceof ImageBitmap)===!1){const Q=Dt.getPrimaries(Dt.workingColorSpace),he=s.colorSpace===Ni?null:Dt.getPrimaries(s.colorSpace),Me=s.colorSpace===Ni||Q===he?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let te=p(s.image,!1,a.maxTextureSize);te=Gt(s,te);const ge=o.convert(s.format,s.colorSpace),Oe=o.convert(s.type);let ve=M(s.internalFormat,ge,Oe,s.normalized,s.colorSpace,s.isVideoTexture);Re(X,s);let me;const Ne=s.mipmaps,Ge=s.isVideoTexture!==!0,$e=_e.__version===void 0||j===!0,L=ue.dataReady,pe=h(s,te);if(s.isDepthTexture)ve=A(s.format===Ii,s.type),$e&&(Ge?t.texStorage2D(e.TEXTURE_2D,1,ve,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,ve,te.width,te.height,0,ge,Oe,null));else if(s.isDataTexture)if(Ne.length>0){Ge&&$e&&t.texStorage2D(e.TEXTURE_2D,pe,ve,Ne[0].width,Ne[0].height);for(let Q=0,he=Ne.length;Q<he;Q++)me=Ne[Q],Ge?L&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(e.TEXTURE_2D,Q,ve,me.width,me.height,0,ge,Oe,me.data);s.generateMipmaps=!1}else Ge?($e&&t.texStorage2D(e.TEXTURE_2D,pe,ve,te.width,te.height),L&&ne(s,te,ge,Oe)):t.texImage2D(e.TEXTURE_2D,0,ve,te.width,te.height,0,ge,Oe,te.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){Ge&&$e&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,ve,Ne[0].width,Ne[0].height,te.depth);for(let Q=0,he=Ne.length;Q<he;Q++)if(me=Ne[Q],s.format!==kn)if(ge!==null)if(Ge){if(L)if(s.layerUpdates.size>0){const Me=Ds(me.width,me.height,s.format,s.type);for(const ae of s.layerUpdates){const De=me.data.subarray(ae*Me/me.data.BYTES_PER_ELEMENT,(ae+1)*Me/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,ae,me.width,me.height,1,ge,De)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,me.width,me.height,te.depth,ge,me.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,ve,me.width,me.height,te.depth,0,me.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?L&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,me.width,me.height,te.depth,ge,Oe,me.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,ve,me.width,me.height,te.depth,0,ge,Oe,me.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{Ge&&$e&&t.texStorage2D(e.TEXTURE_2D,pe,ve,Ne[0].width,Ne[0].height);for(let Q=0,he=Ne.length;Q<he;Q++)me=Ne[Q],s.format!==kn?ge!==null?Ge?L&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,ve,me.width,me.height,0,me.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?L&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(e.TEXTURE_2D,Q,ve,me.width,me.height,0,ge,Oe,me.data)}else if(s.isDataArrayTexture)if(Ge){if($e&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,ve,te.width,te.height,te.depth),L)if(s.layerUpdates.size>0){const Q=Ds(te.width,te.height,s.format,s.type);for(const he of s.layerUpdates){const Me=te.data.subarray(he*Q/te.data.BYTES_PER_ELEMENT,(he+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,he,te.width,te.height,1,ge,Oe,Me)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Oe,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ve,te.width,te.height,te.depth,0,ge,Oe,te.data);else if(s.isData3DTexture)Ge?($e&&t.texStorage3D(e.TEXTURE_3D,pe,ve,te.width,te.height,te.depth),L&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Oe,te.data)):t.texImage3D(e.TEXTURE_3D,0,ve,te.width,te.height,te.depth,0,ge,Oe,te.data);else if(s.isFramebufferTexture){if($e)if(Ge)t.texStorage2D(e.TEXTURE_2D,pe,ve,te.width,te.height);else{let Q=te.width,he=te.height;for(let Me=0;Me<pe;Me++)t.texImage2D(e.TEXTURE_2D,Me,ve,Q,he,0,ge,Oe,null),Q>>=1,he>>=1}}else if(s.isHTMLTexture){if("texElementImage2D"in e){const Q=e.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),te.parentNode!==Q){Q.appendChild(te),E.add(s),Q.onpaint=he=>{const Me=he.changedElements;for(const ae of E)Me.includes(ae.image)&&(ae.needsUpdate=!0)},Q.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,te);else{const Me=e.RGBA,ae=e.RGBA,De=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Me,ae,De,te)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ge&&$e){const Q=ft(Ne[0]);t.texStorage2D(e.TEXTURE_2D,pe,ve,Q.width,Q.height)}for(let Q=0,he=Ne.length;Q<he;Q++)me=Ne[Q],Ge?L&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ge,Oe,me):t.texImage2D(e.TEXTURE_2D,Q,ve,ge,Oe,me);s.generateMipmaps=!1}else if(Ge){if($e){const Q=ft(te);t.texStorage2D(e.TEXTURE_2D,pe,ve,Q.width,Q.height)}L&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Oe,te)}else t.texImage2D(e.TEXTURE_2D,0,ve,ge,Oe,te);l(s)&&D(X),_e.__version=ue.version,s.onUpdate&&s.onUpdate(s)}T.__version=s.version}function ze(T,s,G){if(s.image.length!==6)return;const X=Be(T,s),j=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+G);const ue=i.get(j);if(j.version!==ue.__version||X===!0){t.activeTexture(e.TEXTURE0+G);const _e=Dt.getPrimaries(Dt.workingColorSpace),Z=s.colorSpace===Ni?null:Dt.getPrimaries(s.colorSpace),te=s.colorSpace===Ni||_e===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ge=s.isCompressedTexture||s.image[0].isCompressedTexture,Oe=s.image[0]&&s.image[0].isDataTexture,ve=[];for(let ae=0;ae<6;ae++)!ge&&!Oe?ve[ae]=p(s.image[ae],!0,a.maxCubemapSize):ve[ae]=Oe?s.image[ae].image:s.image[ae],ve[ae]=Gt(s,ve[ae]);const me=ve[0],Ne=o.convert(s.format,s.colorSpace),Ge=o.convert(s.type),$e=M(s.internalFormat,Ne,Ge,s.normalized,s.colorSpace),L=s.isVideoTexture!==!0,pe=ue.__version===void 0||X===!0,Q=j.dataReady;let he=h(s,me);Re(e.TEXTURE_CUBE_MAP,s);let Me;if(ge){L&&pe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,he,$e,me.width,me.height);for(let ae=0;ae<6;ae++){Me=ve[ae].mipmaps;for(let De=0;De<Me.length;De++){const Ue=Me[De];s.format!==kn?Ne!==null?L?Q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,$e,Ue.width,Ue.height,0,Ue.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Ue.width,Ue.height,Ne,Ge,Ue.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,$e,Ue.width,Ue.height,0,Ne,Ge,Ue.data)}}}else{if(Me=s.mipmaps,L&&pe){Me.length>0&&he++;const ae=ft(ve[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,he,$e,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Oe){L?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ve[ae].width,ve[ae].height,Ne,Ge,ve[ae].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,ve[ae].width,ve[ae].height,0,Ne,Ge,ve[ae].data);for(let De=0;De<Me.length;De++){const ht=Me[De].image[ae].image;L?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,ht.width,ht.height,Ne,Ge,ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,$e,ht.width,ht.height,0,Ne,Ge,ht.data)}}else{L?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ne,Ge,ve[ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Ne,Ge,ve[ae]);for(let De=0;De<Me.length;De++){const Ue=Me[De];L?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Ne,Ge,Ue.image[ae]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,$e,Ne,Ge,Ue.image[ae])}}}l(s)&&D(e.TEXTURE_CUBE_MAP),ue.__version=j.version,s.onUpdate&&s.onUpdate(s)}T.__version=s.version}function fe(T,s,G,X,j,ue){const _e=o.convert(G.format,G.colorSpace),Z=o.convert(G.type),te=M(G.internalFormat,_e,Z,G.normalized,G.colorSpace),ge=i.get(s),Oe=i.get(G);if(Oe.__renderTarget=s,!ge.__hasExternalTextures){const ve=Math.max(1,s.width>>ue),me=Math.max(1,s.height>>ue);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,ue,te,ve,me,s.depth,0,_e,Z,null):t.texImage2D(j,ue,te,ve,me,0,_e,Z,null)}t.bindFramebuffer(e.FRAMEBUFFER,T),mt(s)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,j,Oe.__webglTexture,0,Et(s)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,j,Oe.__webglTexture,ue),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(T,s,G){if(e.bindRenderbuffer(e.RENDERBUFFER,T),s.depthBuffer){const X=s.depthTexture,j=X&&X.isDepthTexture?X.type:null,ue=A(s.stencilBuffer,j),_e=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;mt(s)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et(s),ue,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et(s),ue,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,ue,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,T)}else{const X=s.textures;for(let j=0;j<X.length;j++){const ue=X[j],_e=o.convert(ue.format,ue.colorSpace),Z=o.convert(ue.type),te=M(ue.internalFormat,_e,Z,ue.normalized,ue.colorSpace);mt(s)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et(s),te,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et(s),te,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,te,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rt(T,s,G){const X=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,T),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(s.depthTexture);if(j.__renderTarget=s,(!j.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),X){if(j.__webglInit===void 0&&(j.__webglInit=!0,s.depthTexture.addEventListener("dispose",w)),j.__webglTexture===void 0){j.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Re(e.TEXTURE_CUBE_MAP,s.depthTexture);const ge=o.convert(s.depthTexture.format),Oe=o.convert(s.depthTexture.type);let ve;s.depthTexture.format===Oi?ve=e.DEPTH_COMPONENT24:s.depthTexture.format===Ii&&(ve=e.DEPTH24_STENCIL8);for(let me=0;me<6;me++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ve,s.width,s.height,0,ge,Oe,null)}}else oe(s.depthTexture,0);const ue=j.__webglTexture,_e=Et(s),Z=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,te=s.depthTexture.format===Ii?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Oi)mt(s)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,Z,ue,0,_e):e.framebufferTexture2D(e.FRAMEBUFFER,te,Z,ue,0);else if(s.depthTexture.format===Ii)mt(s)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,Z,ue,0,_e):e.framebufferTexture2D(e.FRAMEBUFFER,te,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(T){const s=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==T.depthTexture){const X=T.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),X){const j=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),s.__depthDisposeCallback=j}s.__boundDepthTexture=X}if(T.depthTexture&&!s.__autoAllocateDepthBuffer)if(G)for(let X=0;X<6;X++)rt(s.__webglFramebuffer[X],T,X);else{const X=T.texture.mipmaps;X&&X.length>0?rt(s.__webglFramebuffer[0],T,0):rt(s.__webglFramebuffer,T,0)}else if(G){s.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[X]),s.__webglDepthbuffer[X]===void 0)s.__webglDepthbuffer[X]=e.createRenderbuffer(),Ae(s.__webglDepthbuffer[X],T,!1);else{const j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=s.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ue)}}else{const X=T.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Ae(s.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ue)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(T,s,G){const X=i.get(T);s!==void 0&&fe(X.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&ke(T)}function Ke(T){const s=T.texture,G=i.get(T),X=i.get(s);T.addEventListener("dispose",f);const j=T.textures,ue=T.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=s.version,r.memory.textures++),ue){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(s.mipmaps&&s.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let te=0;te<s.mipmaps.length;te++)G.__webglFramebuffer[Z][te]=e.createFramebuffer()}else G.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<s.mipmaps.length;Z++)G.__webglFramebuffer[Z]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(_e)for(let Z=0,te=j.length;Z<te;Z++){const ge=i.get(j[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),r.memory.textures++)}if(T.samples>0&&mt(T)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const te=j[Z];G.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);const ge=o.convert(te.format,te.colorSpace),Oe=o.convert(te.type),ve=M(te.internalFormat,ge,Oe,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),me=Et(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,me,ve,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ae(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Re(e.TEXTURE_CUBE_MAP,s);for(let Z=0;Z<6;Z++)if(s.mipmaps&&s.mipmaps.length>0)for(let te=0;te<s.mipmaps.length;te++)fe(G.__webglFramebuffer[Z][te],T,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,te);else fe(G.__webglFramebuffer[Z],T,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);l(s)&&D(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let Z=0,te=j.length;Z<te;Z++){const ge=j[Z],Oe=i.get(ge);let ve=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ve=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ve,Oe.__webglTexture),Re(ve,ge),fe(G.__webglFramebuffer,T,ge,e.COLOR_ATTACHMENT0+Z,ve,0),l(ge)&&D(ve)}t.unbindTexture()}else{let Z=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,X.__webglTexture),Re(Z,s),s.mipmaps&&s.mipmaps.length>0)for(let te=0;te<s.mipmaps.length;te++)fe(G.__webglFramebuffer[te],T,s,e.COLOR_ATTACHMENT0,Z,te);else fe(G.__webglFramebuffer,T,s,e.COLOR_ATTACHMENT0,Z,0);l(s)&&D(Z),t.unbindTexture()}T.depthBuffer&&ke(T)}function je(T){const s=T.textures;for(let G=0,X=s.length;G<X;G++){const j=s[G];if(l(j)){const ue=F(T),_e=i.get(j).__webglTexture;t.bindTexture(ue,_e),D(ue),t.unbindTexture()}}}const dt=[],lt=[];function Yt(T){if(T.samples>0){if(mt(T)===!1){const s=T.textures,G=T.width,X=T.height;let j=e.COLOR_BUFFER_BIT;const ue=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=i.get(T),Z=s.length>1;if(Z)for(let ge=0;ge<s.length;ge++)t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const te=T.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<s.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);const Oe=i.get(s[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}e.blitFramebuffer(0,0,G,X,0,0,G,X,j,e.NEAREST),R===!0&&(dt.length=0,lt.length=0,dt.push(e.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(dt.push(ue),lt.push(ue),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,lt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<s.length;ge++){t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);const Oe=i.get(s[ge]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Oe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&R){const s=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Et(T){return Math.min(a.maxSamples,T.samples)}function mt(T){const s=i.get(T);return T.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function N(T){const s=r.render.frame;x.get(T)!==s&&(x.set(T,s),T.update())}function Gt(T,s){const G=T.colorSpace,X=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==jc&&G!==Ni&&(Dt.getTransfer(G)===Ct?(X!==kn||j!==Nn)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",G)),s}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(_.width=T.naturalWidth||T.width,_.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(_.width=T.displayWidth,_.height=T.displayHeight):(_.width=T.width,_.height=T.height),_}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=O,this.setTextureUnits=$,this.setTexture2D=oe,this.setTexture2DArray=ie,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=Ze,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=mt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ig(e,n){function t(i,a=Ni){let o;const r=Dt.getTransfer(a);if(i===Nn)return e.UNSIGNED_BYTE;if(i===Dc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Gd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vd)return e.BYTE;if(i===kd)return e.SHORT;if(i===Ya)return e.UNSIGNED_SHORT;if(i===Gc)return e.INT;if(i===Si)return e.UNSIGNED_INT;if(i===Jn)return e.FLOAT;if(i===zn)return e.HALF_FLOAT;if(i===Wd)return e.ALPHA;if(i===zd)return e.RGB;if(i===kn)return e.RGBA;if(i===Oi)return e.DEPTH_COMPONENT;if(i===Ii)return e.DEPTH_STENCIL;if(i===Xd)return e.RED;if(i===Nc)return e.RED_INTEGER;if(i===Fi)return e.RG;if(i===Lc)return e.RG_INTEGER;if(i===yc)return e.RGBA_INTEGER;if(i===Pr||i===yr||i===Lr||i===Nr)if(r===Ct)if(o=n.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Pr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=n.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Pr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===is||i===as||i===rs||i===os)if(o=n.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===is)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===as)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rs)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===os)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ss||i===cs||i===ls||i===us||i===ds||i===jr||i===fs)if(o=n.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ss||i===cs)return r===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ls)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===us)return o.COMPRESSED_R11_EAC;if(i===ds)return o.COMPRESSED_SIGNED_R11_EAC;if(i===jr)return o.COMPRESSED_RG11_EAC;if(i===fs)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ps||i===hs||i===ms||i===_s||i===gs||i===vs||i===Ss||i===Es||i===xs||i===Ms||i===Ts||i===bs||i===As||i===Rs)if(o=n.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ps)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ms)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_s)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ss)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Es)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ms)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ts)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===As)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rs)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ws||i===Cs||i===Ps)if(o=n.get("EXT_texture_compression_bptc"),o!==null){if(i===ws)return r===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cs)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ps)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ys||i===Ls||i===$r||i===Ns)if(o=n.get("EXT_texture_compression_rgtc"),o!==null){if(i===ys)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Ls)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ns)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_a?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`;class og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Bc(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Xn({vertexShader:ag,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new Uc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends Ed{constructor(n,t){super();const i=this;let a=null,o=1,r=null,g="local-floor",R=1,_=null,x=null,E=null,m=null,b=null,P=null;const y=typeof XRWebGLBinding<"u",p=new og,l={},D=t.getContextAttributes();let F=null,M=null;const A=[],h=[],w=new tn;let f=null,v=null;const I=new ha;I.viewport=new un;const B=new ha;B.viewport=new un;const W=[I,B],q=new xd;let O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Cr,A[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Cr,A[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=A[Y];return ne===void 0&&(ne=new Cr,A[Y]=ne),ne.getHandSpace()};function K(Y){const ne=h.indexOf(Y.inputSource);if(ne===-1)return;const xe=A[ne];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,_||r),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",J),a.removeEventListener("inputsourceschange",oe);for(let Y=0;Y<A.length;Y++){const ne=h[Y];ne!==null&&(h[Y]=null,A[Y].disconnect(ne))}O=null,$=null,p.reset();for(const Y in l)delete l[Y];if(n.setRenderTarget(F),b=null,m=null,E=null,a=null,M=null,Be.stop(),i.isPresenting=!1,n.setPixelRatio(f),n.setSize(w.width,w.height,!1),v!==null){const Y=v.camera;Y.fov=v.fov,Y.zoom=v.zoom,Y.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){g=Y,i.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||r},this.setReferenceSpace=function(Y){_=Y},this.getBaseLayer=function(){return m!==null?m:b},this.getBinding=function(){return E===null&&y&&(E=new XRWebGLBinding(a,t)),E},this.getFrame=function(){return P},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(F=n.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",J),a.addEventListener("inputsourceschange",oe),D.xrCompatible!==!0&&await t.makeXRCompatible(),f=n.getPixelRatio(),n.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ze=null,fe=null;D.depth&&(fe=D.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=D.stencil?Ii:Oi,ze=D.stencil?_a:Si);const Ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:o};E=this.getBinding(),m=E.createProjectionLayer(Ae),a.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),M=new Mn(m.textureWidth,m.textureHeight,{format:kn,type:Nn,depthTexture:new Xa(m.textureWidth,m.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:D.stencil,colorSpace:n.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const xe={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:o};b=new XRWebGLLayer(a,t,xe),a.updateRenderState({baseLayer:b}),n.setPixelRatio(1),n.setSize(b.framebufferWidth,b.framebufferHeight,!1),M=new Mn(b.framebufferWidth,b.framebufferHeight,{format:kn,type:Nn,colorSpace:n.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(R),_=null,r=await a.requestReferenceSpace(g),Be.setContext(a),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(Y){for(let ne=0;ne<Y.removed.length;ne++){const xe=Y.removed[ne],ze=h.indexOf(xe);ze>=0&&(h[ze]=null,A[ze].disconnect(xe))}for(let ne=0;ne<Y.added.length;ne++){const xe=Y.added[ne];let ze=h.indexOf(xe);if(ze===-1){for(let Ae=0;Ae<A.length;Ae++)if(Ae>=h.length){h.push(xe),ze=Ae;break}else if(h[Ae]===null){h[Ae]=xe,ze=Ae;break}if(ze===-1)break}const fe=A[ze];fe&&fe.connect(xe)}}const ie=new Ie,se=new Ie;function ce(Y,ne,xe){ie.setFromMatrixPosition(ne.matrixWorld),se.setFromMatrixPosition(xe.matrixWorld);const ze=ie.distanceTo(se),fe=ne.projectionMatrix.elements,Ae=xe.projectionMatrix.elements,rt=fe[14]/(fe[10]-1),ke=fe[14]/(fe[10]+1),Ze=(fe[9]+1)/fe[5],Ke=(fe[9]-1)/fe[5],je=(fe[8]-1)/fe[0],dt=(Ae[8]+1)/Ae[0],lt=rt*je,Yt=rt*dt,Et=ze/(-je+dt),mt=Et*-je;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),fe[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const N=rt+Et,Gt=ke+Et,ft=lt-mt,T=Yt+(ze-mt),s=Ze*ke/Gt*N,G=Ke*ke/Gt*N;Y.projectionMatrix.makePerspective(ft,T,s,G,N,Gt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ye(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ne=Y.near,xe=Y.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),q.near=B.near=I.near=ne,q.far=B.far=I.far=xe,(O!==q.near||$!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),O=q.near,$=q.far),q.layers.mask=Y.layers.mask|6,I.layers.mask=q.layers.mask&-5,B.layers.mask=q.layers.mask&-3;const ze=Y.parent,fe=q.cameras;Ye(q,ze);for(let Ae=0;Ae<fe.length;Ae++)Ye(fe[Ae],ze);fe.length===2?ce(q,I,B):q.projectionMatrix.copy(I.projectionMatrix),v===null&&Y.isPerspectiveCamera&&(v={camera:Y,fov:Y.fov,zoom:Y.zoom}),Ve(Y,q,ze)};function Ve(Y,ne,xe){xe===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Md*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(m===null&&b===null))return R},this.setFoveation=function(Y){R=Y,m!==null&&(m.fixedFoveation=Y),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(Y){return l[Y]};let ct=null;function Re(Y,ne){if(x=ne.getViewerPose(_||r),P=ne,x!==null){const xe=x.views;b!==null&&(n.setRenderTargetFramebuffer(M,b.framebuffer),n.setRenderTarget(M));let ze=!1;xe.length!==q.cameras.length&&(q.cameras.length=0,ze=!0);for(let ke=0;ke<xe.length;ke++){const Ze=xe[ke];let Ke=null;if(b!==null)Ke=b.getViewport(Ze);else{const dt=E.getViewSubImage(m,Ze);Ke=dt.viewport,ke===0&&(n.setRenderTargetTextures(M,dt.colorTexture,dt.depthStencilTexture),n.setRenderTarget(M))}let je=W[ke];je===void 0&&(je=new ha,je.layers.enable(ke),je.viewport=new un,W[ke]=je),je.matrix.fromArray(Ze.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ze.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ke===0&&(q.matrix.copy(je.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ze===!0&&q.cameras.push(je)}const fe=a.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){E=i.getBinding();const ke=E.getDepthInformation(xe[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,a.renderState)}if(fe&&fe.includes("camera-access")&&y){n.state.unbindTexture(),E=i.getBinding();for(let ke=0;ke<xe.length;ke++){const Ze=xe[ke].camera;if(Ze){let Ke=l[Ze];Ke||(Ke=new Bc,l[Ze]=Ke);const je=E.getCameraImage(Ze);Ke.sourceTexture=je}}}}for(let xe=0;xe<A.length;xe++){const ze=h[xe],fe=A[xe];ze!==null&&fe!==void 0&&fe.update(ze,ne,_||r)}ct&&ct(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),P=null}const Be=new Qc;Be.setAnimationLoop(Re),this.setAnimationLoop=function(Y){ct=Y},this.dispose=function(){}}}const cg=new ii,rl=new st;rl.set(-1,0,0,0,1,0,0,0,1);function lg(e,n){function t(p,l){p.matrixAutoUpdate===!0&&p.updateMatrix(),l.value.copy(p.matrix)}function i(p,l){l.color.getRGB(p.fogColor.value,Fc(e)),l.isFog?(p.fogNear.value=l.near,p.fogFar.value=l.far):l.isFogExp2&&(p.fogDensity.value=l.density)}function a(p,l,D,F,M){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?o(p,l):l.isMeshLambertMaterial?(o(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(o(p,l),E(p,l)):l.isMeshPhongMaterial?(o(p,l),x(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(o(p,l),m(p,l),l.isMeshPhysicalMaterial&&b(p,l,M)):l.isMeshMatcapMaterial?(o(p,l),P(p,l)):l.isMeshDepthMaterial?o(p,l):l.isMeshDistanceMaterial?(o(p,l),y(p,l)):l.isMeshNormalMaterial?o(p,l):l.isLineBasicMaterial?(r(p,l),l.isLineDashedMaterial&&g(p,l)):l.isPointsMaterial?R(p,l,D,F):l.isSpriteMaterial?_(p,l):l.isShadowMaterial?(p.color.value.copy(l.color),p.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function o(p,l){p.opacity.value=l.opacity,l.color&&p.diffuse.value.copy(l.color),l.emissive&&p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.bumpMap&&(p.bumpMap.value=l.bumpMap,t(l.bumpMap,p.bumpMapTransform),p.bumpScale.value=l.bumpScale,l.side===hn&&(p.bumpScale.value*=-1)),l.normalMap&&(p.normalMap.value=l.normalMap,t(l.normalMap,p.normalMapTransform),p.normalScale.value.copy(l.normalScale),l.side===hn&&p.normalScale.value.negate()),l.displacementMap&&(p.displacementMap.value=l.displacementMap,t(l.displacementMap,p.displacementMapTransform),p.displacementScale.value=l.displacementScale,p.displacementBias.value=l.displacementBias),l.emissiveMap&&(p.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,p.emissiveMapTransform)),l.specularMap&&(p.specularMap.value=l.specularMap,t(l.specularMap,p.specularMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest);const D=n.get(l),F=D.envMap,M=D.envMapRotation;F&&(p.envMap.value=F,p.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(M)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rl),p.reflectivity.value=l.reflectivity,p.ior.value=l.ior,p.refractionRatio.value=l.refractionRatio),l.lightMap&&(p.lightMap.value=l.lightMap,p.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,p.lightMapTransform)),l.aoMap&&(p.aoMap.value=l.aoMap,p.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,p.aoMapTransform))}function r(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform))}function g(p,l){p.dashSize.value=l.dashSize,p.totalSize.value=l.dashSize+l.gapSize,p.scale.value=l.scale}function R(p,l,D,F){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.size.value=l.size*D,p.scale.value=F*.5,l.map&&(p.map.value=l.map,t(l.map,p.uvTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function _(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.rotation.value=l.rotation,l.map&&(p.map.value=l.map,t(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,t(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function x(p,l){p.specular.value.copy(l.specular),p.shininess.value=Math.max(l.shininess,1e-4)}function E(p,l){l.gradientMap&&(p.gradientMap.value=l.gradientMap)}function m(p,l){p.metalness.value=l.metalness,l.metalnessMap&&(p.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,p.metalnessMapTransform)),p.roughness.value=l.roughness,l.roughnessMap&&(p.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,p.roughnessMapTransform)),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)}function b(p,l,D){p.ior.value=l.ior,l.sheen>0&&(p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),p.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(p.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,p.sheenColorMapTransform)),l.sheenRoughnessMap&&(p.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,p.sheenRoughnessMapTransform))),l.clearcoat>0&&(p.clearcoat.value=l.clearcoat,p.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(p.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,p.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(p.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===hn&&p.clearcoatNormalScale.value.negate())),l.dispersion>0&&(p.dispersion.value=l.dispersion),l.retroreflectivity>0&&(p.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(p.iridescence.value=l.iridescence,p.iridescenceIOR.value=l.iridescenceIOR,p.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(p.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,p.iridescenceMapTransform)),l.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),l.transmission>0&&(p.transmission.value=l.transmission,p.transmissionSamplerMap.value=D.texture,p.transmissionSamplerSize.value.set(D.width,D.height),l.transmissionMap&&(p.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,p.transmissionMapTransform)),p.thickness.value=l.thickness,l.thicknessMap&&(p.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=l.attenuationDistance,p.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(p.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(p.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=l.specularIntensity,p.specularColor.value.copy(l.specularColor),l.specularColorMap&&(p.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,p.specularColorMapTransform)),l.specularIntensityMap&&(p.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,p.specularIntensityMapTransform))}function P(p,l){l.matcap&&(p.matcap.value=l.matcap)}function y(p,l){const D=n.get(l).light;p.referencePosition.value.setFromMatrixPosition(D.matrixWorld),p.nearDistance.value=D.shadow.camera.near,p.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ug(e,n,t,i){let a={},o={},r=[];const g=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function R(M,A){const h=A.program;i.uniformBlockBinding(M,h)}function _(M,A){let h=a[M.id];h===void 0&&(p(M),h=x(M),a[M.id]=h,M.addEventListener("dispose",D));const w=A.program;i.updateUBOMapping(M,w);const f=n.render.frame;o[M.id]!==f&&(m(M),o[M.id]=f)}function x(M){const A=E();M.__bindingPointIndex=A;const h=e.createBuffer(),w=M.__size,f=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,h),e.bufferData(e.UNIFORM_BUFFER,w,f),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,A,h),h}function E(){for(let M=0;M<g;M++)if(r.indexOf(M)===-1)return r.push(M),M;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const A=a[M.id],h=M.uniforms,w=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let f=0,v=h.length;f<v;f++){const I=h[f];if(Array.isArray(I))for(let B=0,W=I.length;B<W;B++)b(I[B],f,B,w);else b(I,f,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function b(M,A,h,w){if(y(M,A,h,w)===!0){const f=M.__offset,v=M.value;if(Array.isArray(v)){let I=0;for(let B=0;B<v.length;B++){const W=v[B],q=l(W);P(W,M.__data,I),typeof W!="number"&&typeof W!="boolean"&&!W.isMatrix3&&!ArrayBuffer.isView(W)&&(I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else P(v,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,f,M.__data)}}function P(M,A,h){typeof M=="number"||typeof M=="boolean"?A[0]=M:M.isMatrix3?(A[0]=M.elements[0],A[1]=M.elements[1],A[2]=M.elements[2],A[3]=0,A[4]=M.elements[3],A[5]=M.elements[4],A[6]=M.elements[5],A[7]=0,A[8]=M.elements[6],A[9]=M.elements[7],A[10]=M.elements[8],A[11]=0):ArrayBuffer.isView(M)?A.set(new M.constructor(M.buffer,M.byteOffset,A.length)):M.toArray(A,h)}function y(M,A,h,w){const f=M.value,v=A+"_"+h;if(w[v]===void 0)return typeof f=="number"||typeof f=="boolean"?w[v]=f:ArrayBuffer.isView(f)?w[v]=f.slice():w[v]=f.clone(),!0;{const I=w[v];if(typeof f=="number"||typeof f=="boolean"){if(I!==f)return w[v]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(I.equals(f)===!1)return I.copy(f),!0}}return!1}function p(M){const A=M.uniforms;let h=0;const w=16;for(let v=0,I=A.length;v<I;v++){const B=Array.isArray(A[v])?A[v]:[A[v]];for(let W=0,q=B.length;W<q;W++){const O=B[W],$=Array.isArray(O.value)?O.value:[O.value];for(let K=0,J=$.length;K<J;K++){const oe=$[K],ie=l(oe),se=h%w,ce=se%ie.boundary,Ye=se+ce;h+=ce,Ye!==0&&w-Ye<ie.storage&&(h+=w-Ye),O.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=h,h+=ie.storage}}}const f=h%w;return f>0&&(h+=w-f),M.__size=h,M.__cache={},this}function l(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):St("WebGLRenderer: Unsupported uniform value type.",M),A}function D(M){const A=M.target;A.removeEventListener("dispose",D);const h=r.indexOf(A.__bindingPointIndex);r.splice(h,1),e.deleteBuffer(a[A.id]),delete a[A.id],delete o[A.id]}function F(){for(const M in a)e.deleteBuffer(a[M]);r=[],a={},o={}}return{bind:R,update:_,dispose:F}}const dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function fg(){return yn===null&&(yn=new Td(dg,16,16,Fi,zn),yn.name="DFG_LUT",yn.minFilter=pn,yn.magFilter=pn,yn.wrapS=Yr,yn.wrapT=Yr,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class pg{constructor(n={}){const{canvas:t=Hu(),context:i=null,depth:a=!0,stencil:o=!1,alpha:r=!1,antialias:g=!1,premultipliedAlpha:R=!0,preserveDrawingBuffer:_=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:m=!1,outputBufferType:b=Nn}=n;this.isWebGLRenderer=!0;let P;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");P=i.getContextAttributes().alpha}else P=r;const y=b,p=new Set([yc,Lc,Nc]),l=new Set([Nn,Si,Ya,_a,Dc,Ic]),D=new Uint32Array(4),F=new Int32Array(4),M=new Ie;let A=null,h=null;const w=[],f=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let B=!1,W=null,q=null,O=null,$=null;this._outputColorSpace=ao;let K=0,J=0,oe=null,ie=-1,se=null;const ce=new un,Ye=new un;let Ve=null;const ct=new Rt(0);let Re=0,Be=t.width,Y=t.height,ne=1,xe=null,ze=null;const fe=new un(0,0,Be,Y),Ae=new un(0,0,Be,Y);let rt=!1;const ke=new Cc;let Ze=!1,Ke=!1;const je=new ii,dt=new Ie,lt=new un,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function mt(){return oe===null?ne:1}let N=i;function Gt(d,C){return t.getContext(d,C)}let ft,T,s,G,X,j,ue,_e,Z,te,ge,Oe,ve,me,Ne,Ge,$e,L,pe,Q,he,Me,ae;try{const d={alpha:!0,depth:a,stencil:o,antialias:g,premultipliedAlpha:R,preserveDrawingBuffer:_,powerPreference:x,failIfMajorPerformanceCaveat:E};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vu}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",nn,!1),N===null){const C="webgl2";if(N=Gt(C,d),N===null)throw Gt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(d){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",nn,!1),yt("WebGLRenderer: "+d.message),d}function De(){ft=new fm(N),ft.init(),he=new ig(N,ft),T=new nm(N,ft,n,he),s=new tg(N,ft),T.reversedDepthBuffer&&m&&s.buffers.depth.setReversed(!0),q=N.createFramebuffer(),O=N.createFramebuffer(),$=N.createFramebuffer(),G=new mm(N),X=new V_,j=new ng(N,ft,s,X,T,he,G),ue=new dm(I),_e=new gf(N),Me=new em(N,_e),Z=new pm(N,_e,G,Me),te=new gm(N,Z,_e,Me,G),L=new _m(N,T,j),Ne=new im(X),ge=new H_(I,ue,ft,T,Me,Ne),Oe=new lg(I,X),ve=new W_,me=new j_(ft),$e=new Jh(I,ue,s,te,P,R),Ge=new eg(I,te,T),ae=new ug(N,G,T,s),pe=new tm(N,ft,G),Q=new hm(N,ft,G),G.programs=ge.programs,I.capabilities=T,I.extensions=ft,I.properties=X,I.renderLists=ve,I.shadowMap=Ge,I.state=s,I.info=G}y!==Nn&&(v=new Sm(y,t.width,t.height,g,a,o));const Ue=new sg(I,N);this.xr=Ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const d=ft.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){const d=ft.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(d){d!==void 0&&(ne=d,this.setSize(Be,Y,!1))},this.getSize=function(d){return d.set(Be,Y)},this.setSize=function(d,C,z=!0){if(Ue.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=d,Y=C,t.width=Math.floor(d*ne),t.height=Math.floor(C*ne),z===!0&&(t.style.width=d+"px",t.style.height=C+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,d,C)},this.getDrawingBufferSize=function(d){return d.set(Be*ne,Y*ne).floor()},this.setDrawingBufferSize=function(d,C,z){Be=d,Y=C,ne=z,t.width=Math.floor(d*z),t.height=Math.floor(C*z),this.setViewport(0,0,d,C)},this.setEffects=function(d){if(y===Nn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let C=0;C<d.length;C++)if(d[C].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(ce)},this.getViewport=function(d){return d.copy(fe)},this.setViewport=function(d,C,z,H){d.isVector4?fe.set(d.x,d.y,d.z,d.w):fe.set(d,C,z,H),s.viewport(ce.copy(fe).multiplyScalar(ne).round())},this.getScissor=function(d){return d.copy(Ae)},this.setScissor=function(d,C,z,H){d.isVector4?Ae.set(d.x,d.y,d.z,d.w):Ae.set(d,C,z,H),s.scissor(Ye.copy(Ae).multiplyScalar(ne).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(d){s.setScissorTest(rt=d)},this.setOpaqueSort=function(d){xe=d},this.setTransparentSort=function(d){ze=d},this.getClearColor=function(d){return d.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(d=!0,C=!0,z=!0){let H=0;if(d){let V=!1;if(oe!==null){const Se=oe.texture.format;V=p.has(Se)}if(V){const Se=oe.texture.type,Pe=l.has(Se),Ee=$e.getClearColor(),we=$e.getClearAlpha(),Fe=Ee.r,Xe=Ee.g,Qe=Ee.b;Pe?(D[0]=Fe,D[1]=Xe,D[2]=Qe,D[3]=we,N.clearBufferuiv(N.COLOR,0,D)):(F[0]=Fe,F[1]=Xe,F[2]=Qe,F[3]=we,N.clearBufferiv(N.COLOR,0,F))}else H|=N.COLOR_BUFFER_BIT}C&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),W=d},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",nn,!1),$e.dispose(),ve.dispose(),me.dispose(),X.dispose(),ue.dispose(),te.dispose(),Me.dispose(),ae.dispose(),ge.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Un),Ue.removeEventListener("sessionend",an),$t.stop()};function ht(d){d.preventDefault(),jo("WebGLRenderer: Context Lost."),B=!0}function it(){jo("WebGLRenderer: Context Restored."),B=!1;const d=G.autoReset,C=Ge.enabled,z=Ge.autoUpdate,H=Ge.needsUpdate,V=Ge.type;De(),G.autoReset=d,Ge.enabled=C,Ge.autoUpdate=z,Ge.needsUpdate=H,Ge.type=V}function nn(d){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function dn(d){const C=d.target;C.removeEventListener("dispose",dn),Ei(C)}function Ei(d){wt(d),X.remove(d)}function wt(d){const C=X.get(d).programs;C!==void 0&&(C.forEach(function(z){ge.releaseProgram(z)}),d.isShaderMaterial&&ge.releaseShaderCache(d))}this.renderBufferDirect=function(d,C,z,H,V,Se){C===null&&(C=Yt);const Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ee=gn(d,C,z,H,V);s.setMaterial(H,Pe);let we=z.index,Fe=1;if(H.wireframe===!0){if(we=Z.getWireframeAttribute(z),we===void 0)return;Fe=2}const Xe=z.drawRange,Qe=z.attributes.position;let ye=Xe.start*Fe,at=(Xe.start+Xe.count)*Fe;Se!==null&&(ye=Math.max(ye,Se.start*Fe),at=Math.min(at,(Se.start+Se.count)*Fe)),we!==null?(ye=Math.max(ye,0),at=Math.min(at,we.count)):Qe!=null&&(ye=Math.max(ye,0),at=Math.min(at,Qe.count));const Lt=at-ye;if(Lt<0||Lt===1/0)return;Me.setup(V,H,Ee,z,we);let _t,pt=pe;if(we!==null&&(_t=_e.get(we),pt=Q,pt.setIndex(_t)),V.isMesh)H.wireframe===!0?(s.setLineWidth(H.wireframeLinewidth*mt()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(V.isLine){let Bt=H.linewidth;Bt===void 0&&(Bt=1),s.setLineWidth(Bt*mt()),V.isLineSegments?pt.setMode(N.LINES):V.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else V.isPoints?pt.setMode(N.POINTS):V.isSprite&&pt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Bt=V._multiDrawStarts,Ce=V._multiDrawCounts,Ht=V._multiDrawCount,nt=we?_e.get(we).bytesPerElement:1,Xt=X.get(H).currentProgram.getUniforms();for(let Ut=0;Ut<Ht;Ut++)Xt.setValue(N,"_gl_DrawID",Ut),pt.render(Bt[Ut]/nt,Ce[Ut])}else if(V.isInstancedMesh)pt.renderInstances(ye,Lt,V.count);else if(z.isInstancedBufferGeometry){const Bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ce=Math.min(z.instanceCount,Bt);pt.renderInstances(ye,Lt,Ce)}else pt.render(ye,Lt)};function _n(d,C,z,H){W!==null&&d.isNodeMaterial&&W.setObject(H,d),Ze===!0&&Ne.setState(d,z,!1),d.transparent===!0&&d.side===xn&&d.forceSinglePass===!1?(d.side=hn,d.needsUpdate=!0,An(d,C,H),d.side=ma,d.needsUpdate=!0,An(d,C,H),d.side=xn):An(d,C,H)}this.compile=function(d,C,z=null){z===null&&(z=d),W!==null&&W.renderStart(d,C,z),h=me.get(z),h.init(C),f.push(h),z.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),d!==z&&d.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights(),W!==null&&W.updateLights(h.state.lightsArray),Ke=this.localClippingEnabled,Ze=Ne.init(this.clippingPlanes,Ke),Ze===!0&&Ne.setGlobalState(this.clippingPlanes,C),W!==null&&Ge.render(h.state.shadowsArray,z,C);const H=new Set;return d.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Se=V.material;if(Se)if(Array.isArray(Se))for(let Pe=0;Pe<Se.length;Pe++){const Ee=Se[Pe];_n(Ee,z,C,V),H.add(Ee)}else _n(Se,z,C,V),H.add(Se)}),h=f.pop(),W!==null&&W.renderEnd(),H},this.compileAsync=function(d,C,z=null){const H=this.compile(d,C,z);return new Promise(V=>{function Se(){if(H.forEach(function(Pe){const we=X.get(Pe).currentProgram;(we===void 0||we.isReady())&&H.delete(Pe)}),H.size===0){V(d);return}setTimeout(Se,10)}ft.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let In=null;function ri(d){In&&In(d)}function Un(){$t.stop()}function an(){$t.start()}const $t=new Qc;$t.setAnimationLoop(ri),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(d){In=d,Ue.setAnimationLoop(d),d===null?$t.stop():$t.start()},Ue.addEventListener("sessionstart",Un),Ue.addEventListener("sessionend",an),this.render=function(d,C){if(C!==void 0&&C.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(d,C);const z=Ue.enabled===!0&&Ue.isPresenting===!0,H=v!==null&&(oe===null||z)&&v.begin(I,oe);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(C),C=Ue.getCamera()),d.isScene===!0&&d.onBeforeRender(I,d,C,oe),h=me.get(d,f.length),h.init(C),h.state.textureUnits=j.getTextureUnits(),f.push(h),je.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ke.setFromProjectionMatrix(je,$o,C.reversedDepth),Ke=this.localClippingEnabled,Ze=Ne.init(this.clippingPlanes,Ke),A=ve.get(d,w.length),A.init(),w.push(A),Ue.enabled===!0&&Ue.isPresenting===!0){const Pe=I.xr.getDepthSensingMesh();Pe!==null&&mn(Pe,C,-1/0,I.sortObjects)}mn(d,C,0,I.sortObjects),A.finish(),W!==null&&W.updateLights(h.state.lightsArray),I.sortObjects===!0&&A.sort(xe,ze),Et=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,Et&&$e.addToRenderList(A,d),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ze===!0&&Ne.beginShadows();const V=h.state.shadowsArray;if(Ge.render(V,d,C),Ze===!0&&Ne.endShadows(),(H&&v.hasRenderPass())===!1){const Pe=A.opaque,Ee=A.transmissive;if(h.setupLights(),C.isArrayCamera){const we=C.cameras;if(Ee.length>0)for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){const Qe=we[Fe];Yn(Pe,Ee,d,Qe)}Et&&$e.render(d);for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){const Qe=we[Fe];qn(A,d,Qe,Qe.viewport)}}else Ee.length>0&&Yn(Pe,Ee,d,C),Et&&$e.render(d),qn(A,d,C)}oe!==null&&J===0&&(j.updateMultisampleRenderTarget(oe),j.updateRenderTargetMipmap(oe)),H&&v.end(I),d.isScene===!0&&d.onAfterRender(I,d,C),Me.resetDefaultState(),ie=-1,se=null,f.pop(),f.length>0?(h=f[f.length-1],j.setTextureUnits(h.state.textureUnits),Ze===!0&&Ne.setGlobalState(I.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?A=w[w.length-1]:A=null,W!==null&&W.renderEnd()};function mn(d,C,z,H){if(d.visible===!1)return;if(d.layers.test(C.layers)){if(d.isGroup)z=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(C);else if(d.isLightProbeGrid)h.pushLightProbeGrid(d);else if(d.isLight)h.pushLight(d),d.castShadow&&h.pushShadow(d);else if(d.isSprite){if(!d.frustumCulled||d.intersectsFrustum(ke)){H&&lt.setFromMatrixPosition(d.matrixWorld).applyMatrix4(je);const Pe=te.update(d),Ee=d.material;Ee.visible&&A.push(d,Pe,Ee,z,lt.z,null,C)}}else if((d.isMesh||d.isLine||d.isPoints)&&(!d.frustumCulled||d.intersectsFrustum(ke))){const Pe=te.update(d),Ee=d.material;if(H&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),lt.copy(d.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),lt.copy(Pe.boundingSphere.center)),lt.applyMatrix4(d.matrixWorld).applyMatrix4(je)),Array.isArray(Ee)){const we=Pe.groups;for(let Fe=0,Xe=we.length;Fe<Xe;Fe++){const Qe=we[Fe],ye=Ee[Qe.materialIndex];ye&&ye.visible&&A.push(d,Pe,ye,z,lt.z,Qe,C)}}else Ee.visible&&A.push(d,Pe,Ee,z,lt.z,null,C)}}const Se=d.children;for(let Pe=0,Ee=Se.length;Pe<Ee;Pe++)mn(Se[Pe],C,z,H)}function qn(d,C,z,H){const{opaque:V,transmissive:Se,transparent:Pe}=d;h.setupLightsView(z),Ze===!0&&Ne.setGlobalState(I.clippingPlanes,z),H&&s.viewport(ce.copy(H)),V.length>0&&bn(V,C,z),Se.length>0&&bn(Se,C,z),Pe.length>0&&bn(Pe,C,z),s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),s.setPolygonOffset(!1)}function Yn(d,C,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(h.state.transmissionRenderTarget[H.id]===void 0){const ye=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");h.state.transmissionRenderTarget[H.id]=new Mn(1,1,{generateMipmaps:!0,type:ye?zn:Nn,minFilter:Di,samples:Math.max(4,T.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Se=h.state.transmissionRenderTarget[H.id],Pe=H.viewport||ce;Se.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);const Ee=I.getRenderTarget(),we=I.getActiveCubeFace(),Fe=I.getActiveMipmapLevel();I.setRenderTarget(Se),I.getClearColor(ct),Re=I.getClearAlpha(),Re<1&&I.setClearColor(16777215,.5),I.clear(),Et&&$e.render(z);const Xe=I.toneMapping;I.toneMapping=Dn;const Qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),Ze===!0&&Ne.setGlobalState(I.clippingPlanes,H),bn(d,z,H),j.updateMultisampleRenderTarget(Se),j.updateRenderTargetMipmap(Se),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let at=0,Lt=C.length;at<Lt;at++){const _t=C[at],{object:pt,geometry:Bt,material:Ce,group:Ht}=_t;if(Ce.side===xn&&pt.layers.test(H.layers)){const nt=Ce.side;Ce.side=hn,Ce.needsUpdate=!0,Kn(pt,z,H,Bt,Ce,Ht),Ce.side=nt,Ce.needsUpdate=!0,ye=!0}}ye===!0&&(j.updateMultisampleRenderTarget(Se),j.updateRenderTargetMipmap(Se))}I.setRenderTarget(Ee,we,Fe),I.setClearColor(ct,Re),Qe!==void 0&&(H.viewport=Qe),I.toneMapping=Xe}function bn(d,C,z){const H=C.isScene===!0?C.overrideMaterial:null;for(let V=0,Se=d.length;V<Se;V++){const Pe=d[V],{object:Ee,geometry:we,group:Fe}=Pe;let Xe=Pe.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),Ee.layers.test(z.layers)&&Kn(Ee,C,z,we,Xe,Fe)}}function Kn(d,C,z,H,V,Se){W!==null&&V.isNodeMaterial&&W.setObject(d,V),d.onBeforeRender(I,C,z,H,V,Se),d.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),V.onBeforeRender(I,C,z,H,d,Se),V.transparent===!0&&V.side===xn&&V.forceSinglePass===!1?(V.side=hn,V.needsUpdate=!0,I.renderBufferDirect(z,C,H,V,d,Se),V.side=ma,V.needsUpdate=!0,I.renderBufferDirect(z,C,H,V,d,Se),V.side=xn):I.renderBufferDirect(z,C,H,V,d,Se),d.onAfterRender(I,C,z,H,V,Se)}function An(d,C,z){C.isScene!==!0&&(C=Yt);const H=X.get(d),V=h.state.lights,Se=h.state.shadowsArray,Pe=V.state.version,Ee=ge.getParameters(d,V.state,Se,C,z,h.state.lightProbeGridArray),we=ge.getProgramCacheKey(Ee);let Fe=H.programs;H.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,H.fog=C.fog;const Xe=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;H.envMap=ue.get(d.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&d.envMap===null?C.environmentRotation:d.envMapRotation,Fe===void 0&&(d.addEventListener("dispose",dn),Fe=new Map,H.programs=Fe);let Qe=Fe.get(we);if(Qe!==void 0){if(H.currentProgram===Qe&&H.lightsStateVersion===Pe)return Fn(d,Ee),Qe}else Ee.uniforms=ge.getUniforms(d),W!==null&&d.isNodeMaterial&&W.build(d,z,Ee),d.onBeforeCompile(Ee,I),Qe=ge.acquireProgram(Ee,we),Fe.set(we,Qe),H.uniforms=Ee.uniforms;const ye=H.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(ye.clippingPlanes=Ne.uniform),Fn(d,Ee),H.needsLights=jn(d),H.lightsStateVersion=Pe,H.needsLights&&(ye.ambientLightColor.value=V.state.ambient,ye.lightProbe.value=V.state.probe,ye.sunLights.value=V.state.sun,ye.sunLightShadows.value=V.state.sunShadow,ye.directionalLights.value=V.state.directional,ye.directionalLightShadows.value=V.state.directionalShadow,ye.spotLights.value=V.state.spot,ye.spotLightShadows.value=V.state.spotShadow,ye.rectAreaLights.value=V.state.rectArea,ye.ltc_1.value=V.state.rectAreaLTC1,ye.ltc_2.value=V.state.rectAreaLTC2,ye.pointLights.value=V.state.point,ye.pointLightShadows.value=V.state.pointShadow,ye.hemisphereLights.value=V.state.hemi,ye.sunShadowMatrix.value=V.state.sunShadowMatrix,ye.sunShadowCascade.value=V.state.sunShadowCascade,ye.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ye.spotLightMatrix.value=V.state.spotLightMatrix,ye.spotLightMap.value=V.state.spotLightMap,ye.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=h.state.lightProbeGridArray.length>0,H.currentProgram=Qe,H.uniformsList=null,Qe}function Hi(d){if(d.uniformsList===null){const C=d.currentProgram.getUniforms();d.uniformsList=za.seqWithValue(C.seq,d.uniforms)}return d.uniformsList}function Fn(d,C){const z=X.get(d);z.outputColorSpace=C.outputColorSpace,z.batching=C.batching,z.batchingColor=C.batchingColor,z.instancing=C.instancing,z.instancingColor=C.instancingColor,z.instancingMorph=C.instancingMorph,z.skinning=C.skinning,z.morphTargets=C.morphTargets,z.morphNormals=C.morphNormals,z.morphColors=C.morphColors,z.morphTargetsCount=C.morphTargetsCount,z.numClippingPlanes=C.numClippingPlanes,z.numIntersection=C.numClipIntersection,z.vertexAlphas=C.vertexAlphas,z.vertexTangents=C.vertexTangents,z.toneMapping=C.toneMapping}function va(d,C){if(d.length===0)return null;if(d.length===1)return d[0].texture!==null?d[0]:null;M.setFromMatrixPosition(C.matrixWorld);for(let z=0,H=d.length;z<H;z++){const V=d[z];if(V.texture!==null&&V.boundingBox.containsPoint(M))return V}return null}function gn(d,C,z,H,V){C.isScene!==!0&&(C=Yt),j.resetTextureUnits();const Se=C.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?C.environment:null,Ee=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Dt.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Fe=ue.get(H.envMap||Pe,we),Xe=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Qe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!z.morphAttributes.position,at=!!z.morphAttributes.normal,Lt=!!z.morphAttributes.color;let _t=Dn;H.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(_t=I.toneMapping);const pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Bt=pt!==void 0?pt.length:0,Ce=X.get(H),Ht=h.state.lights;if(Ze===!0&&(Ke===!0||d!==se)){const He=d===se&&H.id===ie;Ne.setState(H,d,He)}let nt=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Ht.state.version||Ce.outputColorSpace!==Ee||V.isBatchedMesh&&Ce.batching===!1||!V.isBatchedMesh&&Ce.batching===!0||V.isBatchedMesh&&Ce.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ce.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ce.instancing===!1||!V.isInstancedMesh&&Ce.instancing===!0||V.isSkinnedMesh&&Ce.skinning===!1||!V.isSkinnedMesh&&Ce.skinning===!0||V.isInstancedMesh&&Ce.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ce.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ce.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ce.instancingMorph===!1&&V.morphTexture!==null||Ce.envMap!==Fe||H.fog===!0&&Ce.fog!==Se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Ne.numPlanes||Ce.numIntersection!==Ne.numIntersection)||Ce.vertexAlphas!==Xe||Ce.vertexTangents!==Qe||Ce.morphTargets!==ye||Ce.morphNormals!==at||Ce.morphColors!==Lt||Ce.toneMapping!==_t||Ce.morphTargetsCount!==Bt||!!Ce.lightProbeGrid!=h.state.lightProbeGridArray.length>0)&&(nt=!0):(nt=!0,Ce.__version=H.version);let Xt=Ce.currentProgram;nt===!0&&(Xt=An(H,C,V),W&&H.isNodeMaterial&&W.onUpdateProgram(H,Xt,Ce));let Ut=!1,rn=!1,Rn=!1;const qe=Xt.getUniforms(),Tt=Ce.uniforms;if(s.useProgram(Xt.program)&&(Ut=!0,rn=!0,Rn=!0),H.id!==ie&&(ie=H.id,rn=!0),Ce.needsLights){const He=va(h.state.lightProbeGridArray,V);Ce.lightProbeGrid!==He&&(Ce.lightProbeGrid=He,rn=!0)}if(Ut||se!==d){s.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),qe.setValue(N,"projectionMatrix",d.projectionMatrix),qe.setValue(N,"viewMatrix",d.matrixWorldInverse);const Jt=qe.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,dt.setFromMatrixPosition(d.matrixWorld)),T.logarithmicDepthBuffer&&qe.setValue(N,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&qe.setValue(N,"isOrthographic",d.isOrthographicCamera===!0),se!==d&&(se=d,rn=!0,Rn=!0)}if(Ce.needsLights&&(Ht.state.sunShadowMap.length>0&&qe.setValue(N,"sunShadowMap",Ht.state.sunShadowMap,j),Ht.state.directionalShadowMap.length>0&&qe.setValue(N,"directionalShadowMap",Ht.state.directionalShadowMap,j),Ht.state.spotShadowMap.length>0&&qe.setValue(N,"spotShadowMap",Ht.state.spotShadowMap,j),Ht.state.pointShadowMap.length>0&&qe.setValue(N,"pointShadowMap",Ht.state.pointShadowMap,j)),V.isSkinnedMesh){qe.setOptional(N,V,"bindMatrix"),qe.setOptional(N,V,"bindMatrixInverse");const He=V.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),qe.setValue(N,"boneTexture",He.boneTexture,j))}V.isBatchedMesh&&(qe.setOptional(N,V,"batchingTexture"),qe.setValue(N,"batchingTexture",V._matricesTexture,j),qe.setOptional(N,V,"batchingIdTexture"),qe.setValue(N,"batchingIdTexture",V._indirectTexture,j),qe.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&qe.setValue(N,"batchingColorTexture",V._colorsTexture,j));const Je=z.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&L.update(V,z,Xt),(rn||Ce.receiveShadow!==V.receiveShadow)&&(Ce.receiveShadow=V.receiveShadow,qe.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&C.environment!==null&&(Tt.envMapIntensity.value=C.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=fg()),rn){if(qe.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ce.needsLights&&Sa(Tt,Rn),Se&&H.fog===!0&&Oe.refreshFogUniforms(Tt,Se),Oe.refreshMaterialUniforms(Tt,H,ne,Y,h.state.transmissionRenderTarget[d.id]),Ce.needsLights&&Ce.lightProbeGrid){const He=Ce.lightProbeGrid;Tt.probesSH.value=He.texture,Tt.probesMin.value.copy(He.boundingBox.min),Tt.probesMax.value.copy(He.boundingBox.max),Tt.probesResolution.value.copy(He.resolution)}za.upload(N,Hi(Ce),Tt,j)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(za.upload(N,Hi(Ce),Tt,j),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&qe.setValue(N,"center",V.center),qe.setValue(N,"modelViewMatrix",V.modelViewMatrix),qe.setValue(N,"normalMatrix",V.normalMatrix),qe.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const He=H.uniformsGroups;for(let Jt=0,qt=He.length;Jt<qt;Jt++){const Kt=He[Jt];ae.update(Kt,Xt),ae.bind(Kt,Xt)}}return Xt}function Sa(d,C){d.ambientLightColor.needsUpdate=C,d.lightProbe.needsUpdate=C,d.sunLights.needsUpdate=C,d.sunLightShadows.needsUpdate=C,d.directionalLights.needsUpdate=C,d.directionalLightShadows.needsUpdate=C,d.pointLights.needsUpdate=C,d.pointLightShadows.needsUpdate=C,d.spotLights.needsUpdate=C,d.spotLightShadows.needsUpdate=C,d.rectAreaLights.needsUpdate=C,d.hemisphereLights.needsUpdate=C}function jn(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(d,C,z){const H=X.get(d);H.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),X.get(d.texture).__webglTexture=C,X.get(d.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,C){const z=X.get(d);z.__webglFramebuffer=C,z.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(d,C=0,z=0){oe=d,K=C,J=z;let H=null,V=!1,Se=!1;if(d){const Ee=X.get(d);if(Ee.__useDefaultFramebuffer!==void 0){s.bindFramebuffer(N.FRAMEBUFFER,Ee.__webglFramebuffer),ce.copy(d.viewport),Ye.copy(d.scissor),Ve=d.scissorTest,s.viewport(ce),s.scissor(Ye),s.setScissorTest(Ve),ie=-1;return}else if(Ee.__webglFramebuffer===void 0)j.setupRenderTarget(d);else if(Ee.__hasExternalTextures)j.rebindTextures(d,X.get(d.texture).__webglTexture,X.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){const Xe=d.depthTexture;if(Ee.__boundDepthTexture!==Xe){if(Xe!==null&&X.has(Xe)&&(d.width!==Xe.image.width||d.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(d)}}const we=d.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Se=!0);const Fe=X.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(Fe[C])?H=Fe[C][z]:H=Fe[C],V=!0):d.samples>0&&j.useMultisampledRTT(d)===!1?H=X.get(d).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[z]:H=Fe,ce.copy(d.viewport),Ye.copy(d.scissor),Ve=d.scissorTest}else ce.copy(fe).multiplyScalar(ne).floor(),Ye.copy(Ae).multiplyScalar(ne).floor(),Ve=rt;if(z!==0&&(H=q),s.bindFramebuffer(N.FRAMEBUFFER,H)&&s.drawBuffers(d,H),s.viewport(ce),s.scissor(Ye),s.setScissorTest(Ve),V){const Ee=X.get(d.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+C,Ee.__webglTexture,z)}else if(Se){const Ee=C;for(let we=0;we<d.textures.length;we++){const Fe=X.get(d.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Fe.__webglTexture,z,Ee)}}else if(d!==null&&z!==0){const Ee=X.get(d.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,z)}ie=-1};function On(d){const C=X.get(d);return(C.__readFormat!==d.format||C.__readType!==d.type)&&(C.__readFormat=d.format,C.__readType=d.type,C.__formatReadable=T.textureFormatReadable(d.format),C.__typeReadable=T.textureTypeReadable(d.type)),C}this.readRenderTargetPixels=function(d,C,z,H,V,Se,Pe,Ee=0){if(!(d&&d.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=X.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),we){s.bindFramebuffer(N.FRAMEBUFFER,we);try{const Fe=d.textures[Ee],Xe=Fe.format,Qe=Fe.type;d.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);const ye=On(Fe);if(ye.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=d.width-H&&z>=0&&z<=d.height-V&&N.readPixels(C,z,H,V,he.convert(Xe),he.convert(Qe),Se)}finally{const Fe=oe!==null?X.get(oe).__webglFramebuffer:null;s.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(d,C,z,H,V,Se,Pe,Ee=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=X.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),we)if(C>=0&&C<=d.width-H&&z>=0&&z<=d.height-V){s.bindFramebuffer(N.FRAMEBUFFER,we);const Fe=d.textures[Ee],Xe=Fe.format,Qe=Fe.type;d.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee);const ye=On(Fe);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(C,z,H,V,he.convert(Xe),he.convert(Qe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Lt=oe!==null?X.get(oe).__webglFramebuffer:null;s.bindFramebuffer(N.FRAMEBUFFER,Lt);const _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ku(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(at),N.deleteSync(_t),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,C=null,z=0){const H=Math.pow(2,-z),V=Math.floor(d.image.width*H),Se=Math.floor(d.image.height*H),Pe=C!==null?C.x:0,Ee=C!==null?C.y:0;j.setTexture2D(d,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,Pe,Ee,V,Se),s.unbindTexture()},this.copyTextureToTexture=function(d,C,z=null,H=null,V=0,Se=0){let Pe,Ee,we,Fe,Xe,Qe,ye,at,Lt;const _t=d.isCompressedTexture?d.mipmaps[Se]:d.image;if(z!==null)Pe=z.max.x-z.min.x,Ee=z.max.y-z.min.y,we=z.isBox3?z.max.z-z.min.z:1,Fe=z.min.x,Xe=z.min.y,Qe=z.isBox3?z.min.z:0;else{const Tt=Math.pow(2,-V);Pe=Math.floor(_t.width*Tt),Ee=Math.floor(_t.height*Tt),d.isDataArrayTexture?we=_t.depth:d.isData3DTexture?we=Math.floor(_t.depth*Tt):we=1,Fe=0,Xe=0,Qe=0}H!==null?(ye=H.x,at=H.y,Lt=H.z):(ye=0,at=0,Lt=0);const pt=he.convert(C.format),Bt=he.convert(C.type);let Ce;C.isData3DTexture?(j.setTexture3D(C,0),Ce=N.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(j.setTexture2DArray(C,0),Ce=N.TEXTURE_2D_ARRAY):(j.setTexture2D(C,0),Ce=N.TEXTURE_2D),s.activeTexture(N.TEXTURE0),s.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(N.UNPACK_ALIGNMENT,C.unpackAlignment);const Ht=s.getParameter(N.UNPACK_ROW_LENGTH),nt=s.getParameter(N.UNPACK_IMAGE_HEIGHT),Xt=s.getParameter(N.UNPACK_SKIP_PIXELS),Ut=s.getParameter(N.UNPACK_SKIP_ROWS),rn=s.getParameter(N.UNPACK_SKIP_IMAGES);s.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),s.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),s.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),s.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);const Rn=d.isDataArrayTexture||d.isData3DTexture,qe=C.isDataArrayTexture||C.isData3DTexture;if(d.isDepthTexture){const Tt=X.get(d),Je=X.get(C),He=X.get(Tt.__renderTarget),Jt=X.get(Je.__renderTarget);s.bindFramebuffer(N.READ_FRAMEBUFFER,He.__webglFramebuffer),s.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let qt=0;qt<we;qt++)Rn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(d).__webglTexture,V,Qe+qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,X.get(C).__webglTexture,Se,Lt+qt)),N.blitFramebuffer(Fe,Xe,Pe,Ee,ye,at,Pe,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);s.bindFramebuffer(N.READ_FRAMEBUFFER,null),s.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||d.isRenderTargetTexture||X.has(d)){const Tt=X.get(d),Je=X.get(C);s.bindFramebuffer(N.READ_FRAMEBUFFER,O),s.bindFramebuffer(N.DRAW_FRAMEBUFFER,$);for(let He=0;He<we;He++)Rn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.__webglTexture,V,Qe+He):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tt.__webglTexture,V),qe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,Se,Lt+He):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,Se),V!==0?N.blitFramebuffer(Fe,Xe,Pe,Ee,ye,at,Pe,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):qe?N.copyTexSubImage3D(Ce,Se,ye,at,Lt+He,Fe,Xe,Pe,Ee):N.copyTexSubImage2D(Ce,Se,ye,at,Fe,Xe,Pe,Ee);s.bindFramebuffer(N.READ_FRAMEBUFFER,null),s.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qe?d.isDataTexture||d.isData3DTexture?N.texSubImage3D(Ce,Se,ye,at,Lt,Pe,Ee,we,pt,Bt,_t.data):C.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,Se,ye,at,Lt,Pe,Ee,we,pt,_t.data):N.texSubImage3D(Ce,Se,ye,at,Lt,Pe,Ee,we,pt,Bt,_t):d.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,ye,at,Pe,Ee,pt,Bt,_t.data):d.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,ye,at,_t.width,_t.height,pt,_t.data):N.texSubImage2D(N.TEXTURE_2D,Se,ye,at,Pe,Ee,pt,Bt,_t);s.pixelStorei(N.UNPACK_ROW_LENGTH,Ht),s.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nt),s.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),s.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),s.pixelStorei(N.UNPACK_SKIP_IMAGES,rn),Se===0&&C.generateMipmaps&&N.generateMipmap(Ce),s.unbindTexture()},this.initRenderTarget=function(d){X.get(d).__webglFramebuffer===void 0&&j.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?j.setTextureCube(d,0):d.isData3DTexture?j.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?j.setTexture2DArray(d,0):j.setTexture2D(d,0),s.unbindTexture()},this.resetState=function(){K=0,J=0,oe=null,s.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $o}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class hg extends rf{constructor(n){super(n)}load(n,t,i,a){const o=this,r=new of(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(n,function(g){try{t(o.parse(g))}catch(R){a?a(R):console.error(R),o.manager.itemError(n)}},i,a)}parse(n){function t(_){const x=new DataView(_),E=32/8*3+32/8*3*3+16/8,m=x.getUint32(80,!0);if(80+32/8+m*E===x.byteLength)return!0;const P=[115,111,108,105,100];for(let y=0;y<5;y++)if(i(P,x,y))return!1;return!0}function i(_,x,E){for(let m=0,b=_.length;m<b;m++)if(_[m]!==x.getUint8(E+m))return!1;return!0}function a(_){const x=new DataView(_),E=x.getUint32(80,!0);let m,b,P,y=!1,p,l,D,F,M;for(let B=0;B<70;B++)x.getUint32(B,!1)==1129270351&&x.getUint8(B+4)==82&&x.getUint8(B+5)==61&&(y=!0,p=new Float32Array(E*3*3),l=x.getUint8(B+6)/255,D=x.getUint8(B+7)/255,F=x.getUint8(B+8)/255,M=x.getUint8(B+9)/255);const A=84,h=50,w=new vi,f=new Float32Array(E*3*3),v=new Float32Array(E*3*3),I=new Rt;for(let B=0;B<E;B++){const W=A+B*h,q=x.getFloat32(W,!0),O=x.getFloat32(W+4,!0),$=x.getFloat32(W+8,!0);if(y){const K=x.getUint16(W+48,!0);(K&32768)===0?(m=(K&31)/31,b=(K>>5&31)/31,P=(K>>10&31)/31):(m=l,b=D,P=F)}for(let K=1;K<=3;K++){const J=W+K*12,oe=B*3*3+(K-1)*3;f[oe]=x.getFloat32(J,!0),f[oe+1]=x.getFloat32(J+4,!0),f[oe+2]=x.getFloat32(J+8,!0),v[oe]=q,v[oe+1]=O,v[oe+2]=$,y&&(I.setRGB(m,b,P,ao),p[oe]=I.r,p[oe+1]=I.g,p[oe+2]=I.b)}}return w.setAttribute("position",new ti(f,3)),w.setAttribute("normal",new ti(v,3)),y&&(w.setAttribute("color",new ti(p,3)),w.hasColors=!0,w.alpha=M),w}function o(_){const x=new vi,E=/solid([\s\S]*?)endsolid/g,m=/facet([\s\S]*?)endfacet/g,b=/solid\s(.+)/;let P=0;const y=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,p=new RegExp("vertex"+y+y+y,"g"),l=new RegExp("normal"+y+y+y,"g"),D=[],F=[],M=[],A=new Ie;let h,w=0,f=0,v=0;for(;(h=E.exec(_))!==null;){f=v;const I=h[0],B=(h=b.exec(I))!==null?h[1]:"";for(M.push(B);(h=m.exec(I))!==null;){let O=0,$=0;const K=h[0];for(;(h=l.exec(K))!==null;)A.x=parseFloat(h[1]),A.y=parseFloat(h[2]),A.z=parseFloat(h[3]),$++;for(;(h=p.exec(K))!==null;)D.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),F.push(A.x,A.y,A.z),O++,v++;$!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+P),O!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+P),P++}const W=f,q=v-f;x.userData.groupNames=M,x.addGroup(W,q,w),w++}return x.setAttribute("position",new qa(D,3)),x.setAttribute("normal",new qa(F,3)),x}function r(_){return typeof _!="string"?new TextDecoder().decode(_):_}function g(_){if(typeof _=="string"){const x=new Uint8Array(_.length);for(let E=0;E<_.length;E++)x[E]=_.charCodeAt(E)&255;return x.buffer||x}else return _}const R=g(n);return t(R)?a(R):o(r(n))}}const ol=3,mg="face-skin-v2-ear-safe",Ka=1e-6,rc=Object.freeze([10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]),oc=.018,_g=.025,gg=.12,vg=Object.freeze([10,33,263,1,152,234,454,172,397]),sc=Object.freeze({diamond:"diamante",heart:"coracao",oblong:"retangular",oval:"oval",round:"redondo",square:"quadrado",triangle:"triangular"});function ei(e,n,t){return Math.max(n,Math.min(t,e))}function eo(e){if(!e.length)return 0;const n=[...e].sort((i,a)=>i-a),t=Math.floor(n.length/2);return n.length%2?n[t]:(n[t-1]+n[t])*.5}function gi(e,n,t,i){const a=e?.[n];return a?{x:a.x*t,y:a.y*i}:null}function sl(e,n,t){const i=gi(e,33,n,t),a=gi(e,263,n,t),o=gi(e,152,n,t);if(!i||!a||!o)return null;const r=a.x-i.x,g=a.y-i.y,R=Math.hypot(r,g);if(R<Ka)return null;const _={x:r/R,y:g/R};let x={x:-_.y,y:_.x};const E={x:(i.x+a.x)*.5,y:(i.y+a.y)*.5},m={x:o.x-E.x,y:o.y-E.y};m.x*x.x+m.y*x.y<0&&(x={x:-x.x,y:-x.y});const b=y=>{const p=y.x-E.x,l=y.y-E.y;return{x:p*_.x+l*_.y,y:p*x.x+l*x.y}},P=y=>({x:E.x+y.x*_.x+y.y*x.x,y:E.y+y.x*_.y+y.y*x.y});return{origin:E,horizontal:_,vertical:x,eyeDistance:R,rollDegrees:Math.atan2(g,r)*180/Math.PI,project:b,unproject:P}}function ln(e,n,t,i,a){const o=gi(n,t,i,a);return o?e.project(o):null}function to(e,n,t,i,a,o){const r=i.unproject({x:a,y:o}),g=Math.round(r.x),R=Math.round(r.y);return g<0||R<0||g>=n||R>=t?0:Number(e[R*n+g])||0}function Vr(e,n,t,i,a,o,r,g,R){const _=[],x=[];for(let E=-R;E<=R;E+=1){let m=Number.POSITIVE_INFINITY,b=Number.NEGATIVE_INFINITY;for(let P=Math.floor(o);P<=Math.ceil(r);P+=1)to(e,n,t,i,P,a+E)<g||(m=Math.min(m,P),b=Math.max(b,P));Number.isFinite(m)&&b>m&&(_.push(m),x.push(b))}return _.length?{left:eo(_),right:eo(x)}:null}function cl(e,n){const t=[];for(let i=0;i<e.length;i+=1){const a=e[i],o=e[(i+1)%e.length];if(!a||!o||!(a.y<=n&&n<o.y||o.y<=n&&n<a.y))continue;const r=(n-a.y)/(o.y-a.y);t.push(a.x+r*(o.x-a.x))}return t.length<2?null:{left:Math.min(...t),right:Math.max(...t)}}function cc(e,n,t,i,a){const o=cl(n,t);if(!e||!o)return e;const r=i*a;return{left:Math.max(e.left,o.left-r),right:Math.min(e.right,o.right+r)}}function Sg(e,n){if(!e||n<e.fromY||n>e.toY)return null;const t=cl(e.oval,n);return t?{left:t.left-e.margin,right:t.right+e.margin}:null}function lc({mask:e,width:n,height:t,frame:i,centerX:a,radius:o,yMinimum:r,yMaximum:g,threshold:R,findTop:_}){const x=[];for(let E=Math.round(a-o);E<=Math.round(a+o);E+=1){let m=null;if(_){for(let b=Math.floor(r);b<=Math.ceil(g);b+=1)if(to(e,n,t,i,E,b)>=R){m=b;break}}else for(let b=Math.ceil(g);b>=Math.floor(r);b-=1)if(to(e,n,t,i,E,b)>=R){m=b;break}m!=null&&x.push(m)}return x.length?eo(x):null}function Eg(e,n,t){const i={x:e.x-n.x,y:e.y-n.y},a={x:t.x-n.x,y:t.y-n.y},o=Math.hypot(i.x,i.y)*Math.hypot(a.x,a.y);if(o<Ka)return 0;const r=ei((i.x*a.x+i.y*a.y)/o,-1,1);return Math.acos(r)*180/Math.PI}function hi(e,n,t){return Math.max(0,1-Math.abs(e-n)/t)}function mi(e,n,t){return ei((n-e)/t,0,1)}function Li(e,n,t){return ei((e-n)/t,0,1)}function xg(e,n){const t=e.lengthToCheek,i=e.foreheadToCheek,a=e.jawToCheek,o=e.jawToForehead,r=e.chinAngleDegrees,g={oval:.4*hi(t,1.38,.28)+.3*hi(i,.91,.18)+.3*hi(a,.82,.18),round:.45*mi(t,1.24,.25)+.3*hi(i,.94,.16)+.25*Li(r,105,35),square:.35*mi(t,1.34,.24)+.35*hi(a,.94,.15)+.3*mi(r,105,35),oblong:.6*Li(t,1.38,.28)+.2*hi(i,.94,.16)+.2*hi(a,.88,.16),heart:.35*Li(i,.94,.16)+.4*mi(o,.88,.2)+.25*mi(r,100,35),diamond:.45*mi(i,.9,.18)+.4*mi(a,.84,.18)+.15*Li(t,1.25,.28),triangle:.65*Li(o,1.02,.22)+.35*Li(a,.9,.16)},R=Object.fromEntries(Object.entries(g).map(([y,p])=>[y,Math.max(p,.001)**2])),_=Object.values(R).reduce((y,p)=>y+p,0),x=Object.fromEntries(Object.entries(R).map(([y,p])=>[y,p/_])),E=Object.entries(x).sort((y,p)=>p[1]-y[1]),[m,b]=E[0],P=b-(E[1]?.[1]||0);return{label:m,appLabel:sc[m]||"indefinido",scores:g,probabilities:x,appProbabilities:Object.fromEntries(Object.entries(x).map(([y,p])=>[sc[y],p])),confidence:ei((b*.7+P*.3)*n,0,1)}}function ll(e,n,t=null){const i=Number(n?.width)||0,a=Number(n?.height)||0,o=sl(e,i,a);if(!o||e.length<=454)return{eligible:!1,poseQuality:0,motion:Number.POSITIVE_INFINITY};const r=ln(o,e,1,i,a),g=ln(o,e,152,i,a),R=ln(o,e,234,i,a),_=ln(o,e,454,i,a),x=Math.abs(_.x-R.x),E=Math.abs(r.x)/Math.max(o.eyeDistance,Ka),m=x/Math.max(1,Math.min(i,a)),b=g.y/Math.max(x,Ka),P=1-ei((Math.abs(o.rollDegrees)-2)/8,0,1),y=1-ei((E-.035)/.15,0,1),p=1-ei(Math.abs(b-.82)/.42,0,1),l=ei(.38*y+.32*P+.3*p,0,1);let D=0;if(t?.length>454){let F=0,M=0;for(const A of vg){const h=e[A],w=t[A];!h||!w||(F+=(h.x-w.x)**2+(h.y-w.y)**2,M+=1)}D=M?Math.sqrt(F/M):Number.POSITIVE_INFINITY}return{eligible:l>=.72&&Math.abs(o.rollDegrees)<=9&&E<=.16&&m>=.24&&b>=.42&&b<=1.25&&(!t||D<=.008),poseQuality:l,motion:D,rollDegrees:o.rollDegrees,yawProxy:E,faceScale:m,eyeToChin:b}}function ul({landmarks:e,faceSkinMask:n,width:t,height:i,threshold:a=.35,poseQuality:o=1}){if(!Array.isArray(e)||e.length<=454)throw new Error("Landmarks insuficientes para medir o rosto.");if(!n||n.length!==t*i)throw new Error("A máscara face-skin não corresponde às dimensões informadas.");const r=sl(e,t,i);if(!r)throw new Error("Não foi possível construir o sistema local do rosto.");const g=rc.map(se=>ln(r,e,se,t,i)),R=g.map(se=>se.x),_=Math.max(...R)-Math.min(...R),x=ln(r,e,1,t,i),E=ln(r,e,152,t,i),m=ln(r,e,10,t,i),b=(x.x+E.x)*.5,P=Math.max(2,Math.round(_*.035)),y=lc({mask:n,width:t,height:i,frame:r,centerX:b,radius:P,yMinimum:-_*.62,yMaximum:m.y+_*.12,threshold:a,findTop:!0}),p=lc({mask:n,width:t,height:i,frame:r,centerX:E.x,radius:P,yMinimum:E.y-_*.12,yMaximum:E.y+_*.14,threshold:a,findTop:!1});if(y==null||p==null||p<=y)throw new Error("A máscara não contém extremos válidos de testa e queixo.");const l=p-y,D=Math.max(1,Math.round(l*.009)),F=ln(r,e,55,t,i),M=ln(r,e,285,t,i),A=ln(r,e,93,t,i),h=ln(r,e,323,t,i),w=ln(r,e,172,t,i),f=ln(r,e,397,t,i),v=(F.y+M.y)*.5,I={forehead:y+(v-y)*.48,cheek:(A.y+h.y)*.5,jaw:(w.y+f.y)*.5},B=b-_*.68,W=b+_*.68,q=Vr(n,t,i,r,I.forehead,B,W,a,D),O=cc(Vr(n,t,i,r,I.cheek,B,W,a,D),g,I.cheek,_,-oc),$=cc(Vr(n,t,i,r,I.jaw,B,W,a,D),g,I.jaw,_,_g);if(!q||!O||!$)throw new Error("Não foi possível medir testa, maçãs do rosto e mandíbula.");const K={forehead:q.right-q.left,cheek:O.right-O.left,jaw:$.right-$.left};if(Math.min(...Object.values(K))<=0)throw new Error("A segmentação produziu larguras faciais inválidas.");const J=Eg({x:$.left,y:I.jaw},{x:E.x,y:p},{x:$.right,y:I.jaw}),oe={lengthToCheek:l/K.cheek,foreheadToCheek:K.forehead/K.cheek,jawToCheek:K.jaw/K.cheek,jawToForehead:K.jaw/K.forehead,chinAngleDegrees:J};return{...xg(oe,o),version:mg,poseQuality:o,rollDegrees:r.rollDegrees,faceBounds:{oval:rc.map(se=>gi(e,se,t,i)),margin:-_*oc,fromY:Math.min(gi(e,162,t,i).y,gi(e,389,t,i).y),toY:r.unproject({x:0,y:I.cheek+_*gg}).y},measurements:{faceLength:l,...K},ratios:oe,levels:I,points:{hairline:r.unproject({x:b,y}),chin:r.unproject({x:E.x,y:p}),foreheadLeft:r.unproject({x:q.left,y:I.forehead}),foreheadRight:r.unproject({x:q.right,y:I.forehead}),cheekLeft:r.unproject({x:O.left,y:I.cheek}),cheekRight:r.unproject({x:O.right,y:I.cheek}),jawLeft:r.unproject({x:$.left,y:I.jaw}),jawRight:r.unproject({x:$.right,y:I.jaw})}}}const Mg="/face_landmarker.task",Tg=512;function bg(e,n){const t={diamante:"quadrado",retangular:"oval"},i={};for(const[r,g]of Object.entries(e||{})){const R=Object.prototype.hasOwnProperty.call(t,r)?t[r]:r;Object.prototype.hasOwnProperty.call(n,R)&&(i[R]=(i[R]||0)+g)}const a=Object.values(i).reduce((r,g)=>r+g,0);if(!a)return{};const o={};for(const r of Object.keys(n))o[r]=Math.round((i[r]||0)/a*100);return o}function dl(e,n,t,i,a){const o=document.createElement("canvas");o.width=i,o.height=a;const r=o.getContext("2d");r.drawImage(e,0,0,i,a);const g=document.createElement("canvas");g.width=i,g.height=a;const R=g.getContext("2d"),_=R.createImageData(i,a),x=Object.values(n.points),E=Math.max(0,Math.floor(Math.min(...x.map(h=>h.x))-i*.01)),m=Math.min(i-1,Math.ceil(Math.max(...x.map(h=>h.x))+i*.01)),b=Math.max(0,Math.floor(n.points.hairline.y-a*.025)),P=Math.min(a-1,Math.ceil(n.points.chin.y+a*.025)),y=(h,w)=>{for(let f=-1;f<=1;f+=1){const v=Math.round(h+f),I=Math.round(w);if(v<0||v>=i||I<0||I>=a)continue;const B=(I*i+v)*4;_.data[B]=24,_.data[B+1]=235,_.data[B+2]=226,_.data[B+3]=245}},p=new Map,l=h=>(p.has(h)||p.set(h,Sg(n.faceBounds,h)),p.get(h)),D=(h,w)=>{if(t[w*i+h]<.35)return!1;const f=l(w);return!f||h>=f.left&&h<=f.right};for(let h=b;h<=P;h+=1){let w=-1,f=-1;for(let v=E;v<=m;v+=1)D(v,h)&&(w<0&&(w=v),f=v);w>=0&&f>w&&(y(w,h),y(f,h))}for(let h=E;h<=m;h+=1){let w=-1,f=-1;for(let v=b;v<=P;v+=1)D(h,v)&&(w<0&&(w=v),f=v);w>=0&&f>w&&(y(h,w),y(h,f))}R.putImageData(_,0,0),r.drawImage(g,0,0);const F=Math.max(2,i/220),M=(h,w,f)=>{r.save(),r.strokeStyle="rgba(0, 0, 0, 0.72)",r.lineWidth=F+3,r.beginPath(),r.moveTo(h.x,h.y),r.lineTo(w.x,w.y),r.stroke(),r.strokeStyle=f,r.lineWidth=F,r.beginPath(),r.moveTo(h.x,h.y),r.lineTo(w.x,w.y),r.stroke(),r.fillStyle=f;for(const v of[h,w])r.beginPath(),r.arc(v.x,v.y,F*1.8,0,Math.PI*2),r.fill();r.restore()},A=n.points;return M(A.hairline,A.chin,"#ffd429"),M(A.foreheadLeft,A.foreheadRight,"#ef5bff"),M(A.cheekLeft,A.cheekRight,"#39e36d"),M(A.jawLeft,A.jawRight,"#ff9b35"),r.save(),r.strokeStyle="#47a7ff",r.lineWidth=F,r.beginPath(),r.moveTo(A.jawLeft.x,A.jawLeft.y),r.lineTo(A.chin.x,A.chin.y),r.lineTo(A.jawRight.x,A.jawRight.y),r.stroke(),r.restore(),o.toDataURL("image/jpeg",.93)}function Ag(e){return new Promise((n,t)=>{const i=new Image;i.onload=()=>n(i),i.onerror=()=>t(new Error("Não foi possível ler a foto.")),i.src=e})}async function Rg(e){const n=await Ag(e),t=Math.min(1,Tg/Math.max(n.width,n.height)),i=document.createElement("canvas");return i.width=Math.max(1,Math.round(n.width*t)),i.height=Math.max(1,Math.round(n.height*t)),i.getContext("2d",{alpha:!1}).drawImage(n,0,0,i.width,i.height),i}function wg(e,n){let t=null;return e.segment(n,i=>{try{const a=i.confidenceMasks?.[ol];a&&(t={dados:a.getAsFloat32Array().slice(),width:a.width,height:a.height})}finally{i.close?.()}}),t}async function Cg(e,n){return Zr.createFromOptions(e,{baseOptions:{modelAssetBuffer:await Zc(Mg,n),delegate:"CPU"},runningMode:"IMAGE",numFaces:1})}async function Pg(e,n,t){const i=await Rg(e),a=n.detect(i).faceLandmarks?.[0];if(!a)throw new Error("Nenhum rosto encontrado na foto.");const o=ll(a,{width:i.width,height:i.height});if(!o.eligible||o.yawProxy>.11||Math.abs(o.rollDegrees)>7)throw new Error("Mantenha o rosto totalmente de frente, reto e com as duas orelhas na mesma proporção.");const r=wg(t,i);if(!r)throw new Error("O segmentador não retornou a classe face-skin.");const g=ul({landmarks:a,faceSkinMask:r.dados,width:r.width,height:r.height,threshold:.35,poseQuality:o.poseQuality});return{ready:!0,image:dl(i,g,r.dados,r.width,r.height),details:g}}const yg={redondo:{x:21.2,y:27.6,w:257.7,h:364.9},quadrado:{x:22.8,y:19,w:254.5,h:382},coracao:{x:10.1,y:14.5,w:279.8,h:391},triangular:{x:28.7,y:10.3,w:242.5,h:399.4},oval:{x:19.2,y:13.7,w:261.6,h:392.6}},Lg={redondo:"M154.7,27.6c41,0,95.2,20.4,112.7,77.9c21,69.1,9.3,153.6-3,190.6c-11.5,34.6-62.2,96.4-122,96.4c-27.9,0-69.5-19-109.8-109.7c-11.4-25.6-21-128.4,6.3-195.2C62,30.8,130.2,27.9,143.7,27.9c0.8,0,1.3,0,1.4,0l0.6,0l0.6,0C148.9,27.7,151.7,27.6,154.7,27.6z",quadrado:"M264.7,94.6C249.3,32.9,176.4,19,152,19l-1.1,0v0c-0.1,0-0.3,0-0.4,0l-0.5,0l-0.5,0c-0.1,0-0.3,0-0.4,0v0l-1.1,0c-24.3,0-97.2,13.9-112.6,75.6c-15.5,62-18.1,176.7,0.3,213.6c18.2,36.4,73.9,89.5,76.2,91.6l1.2,1.1l36,0.1v0l1,0l1,0v0l36-0.1l1.2-1.1c2.4-2.1,58-55.1,76.2-91.6C282.8,271.3,280.2,156.6,264.7,94.6z",coracao:"M289.8,214.2c-5.9-82.9-9.5-133-34.3-159.2C232.1,30.3,189.1,13.9,150,14.5C110.9,13.9,67.9,30.3,44.5,55c-24.8,26.2-28.4,76.2-34.3,159.2l-0.1,0.9l0.3,0.9C42.2,305.7,98.9,407,150,405.5c51.1,1.5,107.8-99.9,139.6-189.5l0.3-0.9L289.8,214.2z",triangular:"M264.7,101C255,52.4,204.6,12.7,151,10.4v-0.1c-0.3,0-0.7,0-1,0c-0.3,0-0.7,0-1,0v0.1C95.4,12.7,45,52.4,35.3,101c-7.4,37-6.8,100.2-6.3,150.9c0.1,11.9,0.2,23.2,0.2,33.5v0.6l0.2,0.6c14.3,48.7,74.8,115.3,119.6,122.8v0.3c0.3,0,0.7-0.1,1-0.2c0.3,0,0.7,0.1,1,0.2v-0.3c44.8-7.5,105.3-74.1,119.6-122.8l0.2-0.6v-0.6c0-10.2,0.1-21.5,0.2-33.5C271.5,201.2,272.1,138.1,264.7,101z",oval:"M280.7,173.8c-13.1-65.3-32.8-109.4-60.4-134.8c-24.7-22.7-51.4-25.6-70.3-25.3c-18.9-0.3-45.6,2.6-70.3,25.3c-27.6,25.3-47.3,69.4-60.4,134.8l-0.1,0.5l0,0.5c1.5,68.2,15.3,97.7,36.1,142.3l0.4,0.9c26.2,56.1,60,88.3,92.8,88.3c0.5,0,1,0,1.5,0c0.5,0,1,0,1.5,0c32.8,0,66.6-32.2,92.8-88.3l0.4-0.9c20.8-44.6,34.6-74.1,36.1-142.3l0-0.5L280.7,173.8z"},kr={};function Ng(e){const n=Lg[e];return n?(kr[e]||(kr[e]=new Path2D(n)),kr[e]):null}function Mt(e,n=0){const t=Number(e);return Number.isFinite(t)?t:n}function Dg({userAgent:e="",platform:n="",maxTouchPoints:t=0}={}){const i=String(e||""),a=String(n||""),o=Math.max(0,Mt(t)),r=/Android|iPhone|iPad|iPod/i.test(i),g=a==="MacIntel"&&o>1;return{isPhysicalMobile:r||g,isIPadLike:/iPad/i.test(i)||g,reason:g?"ipad-touch-desktop-identity":r?"mobile-user-agent":"desktop"}}function Ig({viewportWidth:e=0,viewportHeight:n=0,orientationType:t=""}={}){const i=Mt(e),a=Mt(n),o=String(t||"").toLowerCase();return(i>0&&a>0&&i!==a?i>a:o.startsWith("landscape"))?{key:"landscape",width:1280,height:720,aspectRatio:16/9}:{key:"portrait",width:720,height:1280,aspectRatio:9/16}}function Ug({isPhysicalMobile:e=!1,viewportWidth:n=0,viewportHeight:t=0,rawContentRotation:i=0,deviceGamma:a=null,deviceOrientationAgeMs:o=Number.POSITIVE_INFINITY,deviceLandscapeStableMs:r=0,sensorFreshForMs:g=2500,sensorMinimumStableMs:R=600}={}){const _=Mt(n),x=Mt(t),E=_>0&&x>0&&_>x,m=_>0&&x>0&&x>_,b=ni(i),P=Math.abs(b)===90,y=Number(a),p=Number.isFinite(y)&&Number.isFinite(Number(o))&&Number(o)>=0&&Number(o)<=Math.max(0,Mt(g,2500)),l=p&&Math.abs(y)>=45&&Mt(r)>=Math.max(0,Mt(R,600)),D=P||l;return{mismatch:!!(e&&m&&D),viewportLandscape:E,viewportPortrait:m,physicalLandscape:D,cameraLandscape:P,sensorLandscape:l,sensorFresh:p,evidence:P&&l?"camera+sensor":P?"camera":l?"sensor":"none",rawContentRotation:b}}function co(e){let n=Mt(e);for(;n>90;)n-=180;for(;n<-90;)n+=180;return n}function no(e){const n=e?.[33],t=e?.[263];if(!n||!t)return null;const i=Mt(t.x,NaN)-Mt(n.x,NaN),a=Mt(t.y,NaN)-Mt(n.y,NaN);return!Number.isFinite(i)||!Number.isFinite(a)||Math.hypot(i,a)<1e-6?null:co(Math.atan2(a,i)*180/Math.PI)}function uc(e,n=65){const t=no(e),i=e?.[33],a=e?.[263],o=e?.[1];if(!Number.isFinite(t)||!o)return 0;const r=(Mt(i.x)+Mt(a.x))/2,g=(Mt(i.y)+Mt(a.y))/2,R=Mt(o.x,NaN)-r,_=Mt(o.y,NaN)-g;if(!Number.isFinite(R)||!Number.isFinite(_))return 0;const x=Math.hypot(Mt(a.x)-Mt(i.x),Mt(a.y)-Mt(i.y));return Math.abs(t)>=n?-R>=R?-90:90:_<-Math.max(x*.08,.005)?180:0}function dc({calculatedRotation:e=0,eyeLineAngleDeg:n=null,activeRotation:t=null,initialFlatMaximumDeg:i=28,initialQuarterMinimumDeg:a=78,switchToFlatMaximumDeg:o=30,switchToQuarterMinimumDeg:r=78}={}){const g=Number(n);if(!Number.isFinite(g))return null;const R=ni(e),_=Number(t),E=t!=null&&t!==""&&[0,-90,90,180,-180].includes(_)?ni(_):null,m=Math.abs(co(g)),b=Math.abs(R)===90;return E===null?(b?m>=Mt(a,78):m<=Mt(i,28))?R:null:(Math.abs(E)===90?b||m<=Mt(o,30):!b||m>=Mt(r,78))?R:null}function Fg(e,{minimumSamples:n=6,requiredRatio:t=.75}={}){const i=(Array.isArray(e)?e:[]).map(Number).filter(Number.isFinite);if(i.length<n)return null;const a=i.reduce((r,g)=>{const R=g===-90||g===90||Math.abs(g)===180?g:0,_=Math.abs(R)===180?180:R;return r[_]+=1,r},{"-90":0,0:0,90:0,180:0}),o=[0,-90,90,180].sort((r,g)=>a[g]-a[r])[0];return a[o]/i.length>=t?o:null}function ni(e){const n=Number(e);return Math.abs(n)===180?180:n===-90||n===90?n:0}function Ga(e,n=!1){const t=ni(e);return n&&Math.abs(t)===90?-t:t}function Og(e,n=0){return co(Mt(e)-ni(n))}function Bg({initialRotation:e=0,minimumSamples:n=14,minimumStableMs:t=650,requiredRatio:i=.82,maximumSamples:a=24,maximumGapMs:o=350,cooldownMs:r=1500,reportCandidateAfterSamples:g=5,rejectionSamples:R=4}={}){let _=ni(e),x=null,E=[],m=!1,b=0,P=Number.NEGATIVE_INFINITY,y=Number.NEGATIVE_INFINITY;function p(){x=null,E=[],m=!1,b=0}function l(D){const F=E.filter(h=>h.rotation===x),M=F.length>1?D-F[0].at:0,A=E.length?F.length/E.length:0;return{candidateRotation:x,sampleCount:F.length,windowSamples:E.length,stableMs:Math.max(0,M),confidence:A}}return{reset(D=_,F=Number.NEGATIVE_INFINITY){return _=ni(D),P=Number(F),p(),_},observe(D,F=performance.now()){const M=Number.isFinite(Number(F))?Number(F):0,A=ni(D);let h=null;if(M-P>o&&x!==null){const W=l(P);W.sampleCount>=g&&(h=W),p()}if(P=M,A===_){if(x===null)return{changed:!1,candidateStarted:!1,rejected:h,activeRotation:_};E.push({rotation:A,at:M}),E=E.slice(-a),b+=1;const W=l(M);return b>=R&&(W.sampleCount>=g&&(h=W),p()),{changed:!1,candidateStarted:!1,rejected:h,activeRotation:_,...h?{}:W}}if(x!==A){if(x!==null){const W=l(M);W.sampleCount>=g&&(h=W)}x=A,E=[],m=!1}b=0,E.push({rotation:A,at:M}),E=E.slice(-a);const w=l(M),f=!m&&w.sampleCount>=g;f&&(m=!0);const v=w.sampleCount>=n&&w.stableMs>=t&&w.confidence>=i,I=M-y>=r;if(!v||!I)return{changed:!1,candidateStarted:f,rejected:h,activeRotation:_,...w};const B=_;return _=x,y=M,p(),{changed:!0,candidateStarted:f,rejected:h,previousRotation:B,activeRotation:_,...w}},getState(){return{activeRotation:_,candidateRotation:x,candidateSamples:E.length,lastAppliedAt:y}}}}function fc(e){const n=Math.round(Number(e)||0);return Math.max(0,n)}function ai(e){const n=Number(e);return n===90||n===-90?n:Math.abs(n)===180?180:0}function pc(e,n,t=0){const i=fc(e),a=fc(n),o=ai(t),r=Math.abs(o)===90;return{width:r?a:i,height:r?i:a,rotationDeg:o}}function Gg(e,n=0){const t=Number(e?.x)||0,i=Number(e?.y)||0;switch(ai(n)){case 90:return{...e,x:i,y:1-t};case-90:return{...e,x:1-i,y:t};case 180:return{...e,x:1-t,y:1-i};default:return{...e,x:t,y:i}}}function Hg(e,n=0){if(!Array.isArray(e))return[];const t=ai(n);return t?e.map(i=>Gg(i,t)):e}const io=Object.freeze([0,90,-90,180]);function hc(e){const n=Number(e);return Number.isFinite(n)&&n>0?n:0}function mc(e,n,t=.08){const i=hc(e),a=hc(n);if(!i||!a)return"unknown";const o=i/a;return Math.abs(o-1)<=Math.max(0,Number(t)||0)?"square":o>1?"landscape":"portrait"}function fl(e){return e.reduce((n,t)=>{const i=ai(t);return n.includes(i)||n.push(i),n},[])}function Vg({sourceWidth:e=0,sourceHeight:n=0,viewportWidth:t=0,viewportHeight:i=0,preferredRotation:a=null}={}){const o=mc(e,n),r=mc(t,i),_=!["unknown","square"].includes(o)&&!["unknown","square"].includes(r)&&o!==r?[90,-90,0,180]:[0,180,90,-90],x=a!=null;return fl([...x?[a]:[],..._,...io])}function kg({minimumFramesWithoutFace:e=24,minimumMsWithoutFace:n=700,maximumMsUnconfirmedFace:t=1800,retryPauseMs:i=3500,maximumTotalMs:a=0}={}){const o=Math.max(1,Number(e)||1),r=Math.max(0,Number(n)||0),g=Math.max(r,Number(t)||0),R=Math.max(r,Number(i)||0),_=Math.max(0,Number(a)||0);let x=null;function E(F={}){return x?{active:x.active,confirmed:x.confirmed,phase:x.phase,candidates:[...x.candidates],candidateIndex:x.candidateIndex,candidateRotation:x.candidates[x.candidateIndex],round:x.round,...F}:{active:!1,phase:"idle",...F}}function m({candidates:F=io,processedFrames:M=0,now:A=0}={}){return x={active:!0,confirmed:!1,phase:"probing",candidates:fl([...Array.isArray(F)?F:[],...io]),candidateIndex:0,candidateStartedFrame:Number(M)||0,candidateStartedAt:Number(A)||0,startedAt:Number(A)||0,lastFaceAt:Number.NEGATIVE_INFINITY,round:0},E({changed:!0,reason:"started"})}function b(F,M){if(!x?.active||!_)return null;const A=M-x.startedAt;return A<_?null:(x.active=!1,x.confirmed=!1,x.phase="fallback",x.candidateIndex=0,x.candidateStartedFrame=F,x.candidateStartedAt=M,E({changed:!0,fallback:!0,reason:"time_budget",elapsedTotalMs:A}))}function P({currentFrame:F,currentTime:M,reason:A,elapsedMs:h}){const w=x.candidateIndex>=x.candidates.length-1;return w?(x.round+=1,x.candidateIndex=0):x.candidateIndex+=1,x.candidateStartedFrame=F,x.candidateStartedAt=M,x.lastFaceAt=Number.NEGATIVE_INFINITY,E({changed:!0,reason:w?"retry_round":A,elapsedMs:h})}function y({processedFrames:F=0,now:M=0}={}){if(!x?.active)return E();const A=Number(F)||0,h=Number(M)||0,w=b(A,h);if(w)return w;const f=h-x.candidateStartedAt,v=A-x.candidateStartedFrame;return x.lastFaceAt=h,v>=o&&f>=g?P({currentFrame:A,currentTime:h,reason:"face_unconfirmed",elapsedMs:f}):E({faceObserved:!0})}function p({processedFrames:F=0,now:M=0}={}){if(!x?.active)return E();const A=Number(F)||0,h=Number(M)||0,w=b(A,h);if(w)return w;const f=A-x.candidateStartedFrame,v=h-x.candidateStartedAt,I=h-x.lastFaceAt<r,W=x.candidateIndex>=x.candidates.length-1?R:r;return I||f<o||v<W?E({changed:!1,framesWithoutFace:f,elapsedMs:v}):P({currentFrame:A,currentTime:h,reason:"no_face",elapsedMs:v})}function l(F){return x?(x.active=!1,x.confirmed=!0,x.phase="locked",E({changed:!1,rotation:ai(F)})):{active:!1,confirmed:!0,phase:"locked",rotation:ai(F)}}function D(){x=null}return{reset:m,observeFace:y,observeNoFace:p,confirm:l,stop:D,snapshot:E}}function Wg(e){const n=Number(e);return Number.isFinite(n)?Math.max(0,n):0}function Wr(e=[],n=0){return e.map((i,a)=>({rotation:ai(i?.rotation),score:Wg(i?.score),detections:Math.max(0,Number(i?.detections)||0),index:a})).filter(i=>i.detections>0).sort((i,a)=>a.detections-i.detections||a.score-i.score||i.index-a.index)[0]||{rotation:ai(n),score:0,detections:0,index:-1}}function Qn(e){const n=Number(e);return Number.isFinite(n)?n:0}function zg({stabilityMs:e=1200,minimumSamples:n=4,dimensionTolerancePx:t=3,cooldownMs:i=2500}={}){const a=Math.max(0,Qn(e)),o=Math.max(1,Qn(n)),r=Math.max(0,Qn(t)),g=Math.max(0,Qn(i));let R="",_=null,x=Number.NEGATIVE_INFINITY;function E(y=""){R=String(y||""),_=null,x=Number.NEGATIVE_INFINITY}function m(y,p=0){R=String(y||""),_=null,x=Qn(p)+g}function b({key:y="",width:p=0,height:l=0,now:D=0}={}){const F=String(y||""),M=Qn(p),A=Qn(l),h=Qn(D);if(!F||F===R)return _=null,{confirmed:!1,pending:!1,reason:"active_orientation"};_?.key===F&&Math.abs(_.width-M)<=r&&Math.abs(_.height-A)<=r?(_.width=M,_.height=A,_.samples+=1):_={key:F,width:M,height:A,firstSeenAt:h,samples:1};const f=Math.max(0,h-_.firstSeenAt),v={key:_.key,width:_.width,height:_.height,samples:_.samples,stableMs:f,confirmed:!1,pending:!0};return h<x?{...v,reason:"restart_cooldown"}:_.samples<o||f<a?{...v,reason:"collecting_stability"}:{...v,confirmed:!0,pending:!1,reason:"stable_viewport"}}function P(){return{activeKey:R,candidate:_?{..._}:null,cooldownUntil:x}}return{reset:E,confirm:m,observe:b,snapshot:P}}function ja(e,n=0){const t=Number(e);return Number.isFinite(t)?t:n}function Vn(e,n,t,i){const a=e?.[n];return a?{x:ja(a.x,.5)*t,y:ja(a.y,.5)*i}:null}function Xg(e,n){const t=Math.hypot(e,n);return!Number.isFinite(t)||t<1e-6?null:{x:e/t,y:n/t}}function qg(e,n,t,i,a){return{x:e.x+n.x*i+t.x*a,y:e.y+n.y*i+t.y*a}}function Yg(e,n,t){const i=Math.max(1,ja(n,1)),a=Math.max(1,ja(t,1)),o=Vn(e,33,i,a),r=Vn(e,263,i,a),g=Vn(e,152,i,a);if(!o||!r||!g)return null;const R={x:(o.x+r.x)/2,y:(o.y+r.y)/2},_=Xg(r.x-o.x,r.y-o.y);if(!_)return null;let x={x:-_.y,y:_.x};const E={x:g.x-R.x,y:g.y-R.y};x.x*E.x+x.y*E.y<0&&(x={x:-x.x,y:-x.y});const m=b=>({horizontal:(b.x-R.x)*_.x+(b.y-R.y)*_.y,vertical:(b.x-R.x)*x.x+(b.y-R.y)*x.y});return{width:i,height:a,origin:R,horizontal:_,vertical:x,horizontalAngleRad:Math.atan2(_.y,_.x),project:m,pointAt:(b,P)=>qg(R,_,x,b,P)}}function _c(e,n,t,{sideScale:i=1.12,sidePaddingPx:a=24,hairlineLift:o=.4}={}){const r=Yg(e,n,t);if(!r)return null;const g=Vn(e,10,r.width,r.height),_=[46,53,52,65,55,276,283,282,295,285].map(q=>Vn(e,q,r.width,r.height)),x=Vn(e,2,r.width,r.height),E=Vn(e,152,r.width,r.height),m=Vn(e,127,r.width,r.height),b=Vn(e,356,r.width,r.height);if(!g||_.some(q=>!q)||!x||!E)return null;const P=r.project(g),y=_.map(q=>r.project(q).vertical).reduce((q,O)=>q+O,0)/_.length,p=r.project(x),l=r.project(E),F=[P.vertical-Math.max(0,y-P.vertical)*o,y,p.vertical,l.vertical],M=[F[1]-F[0],F[2]-F[1],F[3]-F[2]],A=M.reduce((q,O)=>q+O,0);if(!M.every(q=>Number.isFinite(q)&&q>0)||A<=0)return null;const h=[m,b].filter(Boolean).map(q=>r.project(q).horizontal),w=Math.max(40,Math.hypot(b?.x-m?.x||r.width*.3,b?.y-m?.y||0)/2),f=h.length?Math.min(...h):-w,v=h.length?Math.max(...h):w,I=Math.max(Math.abs(f),Math.abs(v))*i+a,B=-I,W=I;return{frame:r,levels:F,segments:M,percentages:M.map(q=>q/A*100),midLevels:[(F[0]+F[1])/2,(F[1]+F[2])/2,(F[2]+F[3])/2],horizontalStart:B,horizontalEnd:W,lines:F.map(q=>({start:r.pointAt(B,q),end:r.pointAt(W,q)}))}}const Kg={key:0,class:"orientation-gate",role:"alert","aria-live":"assertive"},jg={class:"orientation-gate__card"},$g={key:1,class:"orientation-gate__hint"},Zg={key:0,class:"camera-adjusting",role:"status","aria-live":"polite"},Qg={key:0,class:"ui"},Jg={class:"metrics"},gc=30,ev=42,tv=24,nv=900,zr="__optifaceLandscapeLockOwned",Ha="/face_landmarker.task",ua="/mediapipe/wasm",vc="/selfie_multiclass_256x256.tflite",iv=15e3,Sc=8,av=512,Xr=10,Ec=468,rv=.84,ov=.14,sv=.032,cv=.105,xc=.08,Mc=.42,Tc=8,lv=24,uv=.38,dv=65,bc="/models",Ac="/vendor/face-api.min.js",Rc=8e3,qr=12e3,fv=6e4,pv=1800,hv=450,Va=160,wc=.5,mv=3500,_v=900,gv=60,vv=1.25,da="/models3d/wrap.stl",Sv={__name:"VisagismoVideoRA",props:{initialModel:{type:String,default:"wrap"},initialColor:{type:[String,Number],default:"#000000"},anchorUpperIdx:{type:Number,default:9},anchorLowerIdx:{type:Number,default:1},anchorBlendT:{type:Number,default:.35},smoothing:{type:Number,default:1},anchorFracX:{type:Number,default:0},anchorFracY:{type:Number,default:0},anchorFracZ:{type:Number,default:0},localOffXFrac:{type:Number,default:0},localOffYFrac:{type:Number,default:0},localOffZFrac:{type:Number,default:0},rotOffsetDeg:{type:Object,default:()=>({yaw:0,pitch:0,roll:0})},stlPreRotateDeg:{type:Object,default:()=>({x:0,y:0,z:0})},initialDepthOffset:{type:Number,default:.011},initialScaleInIPD:{type:Number,default:1.63},hastesOpenDeg:{type:Number,default:0},initialCameraFovDeg:{type:Number,default:60},autoCalibrate:{type:Boolean,default:!0},calibFrames:{type:Number,default:12},targetWidthInIPD:{type:Number,default:2.1},developerMode:{type:Boolean,default:!0},previewMirror:{type:Boolean,default:!0},trackingQuality:{type:String,default:""},rotGlobalGain:{type:Number,default:.9},yawRotGain:{type:Number,default:1},pitchGain:{type:Number,default:1},rollGain:{type:Number,default:1}},setup(e,{expose:n}){const t=Dg({userAgent:navigator.userAgent,platform:navigator.platform,maxTouchPoints:navigator.maxTouchPoints}),i=t.isPhysicalMobile,a=i&&!1,o=Object.freeze({balanced:{desktopInputWidth:448,desktopInputWidths:Object.freeze([320,352,384,416,448]),mobileInputWidths:Object.freeze([320,352,384,416,448]),mobileDefaultInputWidth:384,minFaceDetectionConfidence:.55,minFacePresenceConfidence:.55,minTrackingConfidence:.55},high:{desktopInputWidth:448,desktopInputWidths:Object.freeze([352,384,448,512,640]),mobileInputWidths:Object.freeze([352,384,448,512,640]),mobileDefaultInputWidth:448,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.5,minTrackingConfidence:.5}}),r=Object.freeze([33,133,159,145]),g=Object.freeze([263,362,386,374]),R=Object.freeze([10,9,168,151]),_=Object.freeze([152,13,14,17]),x=Object.freeze([1,4,6,197]),E=e,m={x:E.stlPreRotateDeg.x,y:E.stlPreRotateDeg.y,z:E.stlPreRotateDeg.z};n({startAR:Ji,suspendAR:vu,resumeAR:Su,btnArmacao:mu,btnCor:_u,btnCaptura:Vo,btnCapturaBase:gu,calcularFoto:bl,getFaceShapeReport:fu,resetFaceShapeReport:pu,trackFaceShapeReportEvent:Ci,requestFaceShapeReanalysis:hu,setProfundidad:ko,setEscala:Mr,ajustarEscala:Eu,setCameraFov:Wo,btnProporcoes:Uo,btnMarcadores:Io,setTrackingMode:ur,requestLandscapeOrientation:xo});const b=vt(E.initialDepthOffset),P=vt(E.initialScaleInIPD),y=vt(At.clamp(Number(E.initialCameraFovDeg)||60,35,95)),p=vt(E.developerMode),l=vt(it(E.trackingQuality||"high")),D=vt(0);let F=!1,M=!1;const A=vt({x:0,y:0}),h=vt(0),w=vt(0),f=vt(0),v=vt({width:0,height:0,frameRate:0,aspectRatio:0,facingMode:"",resizeMode:""}),I=vt({width:0,height:0}),B=vt("aguardando"),W=vt("Aguardando"),q=vt(0),O=vt(!1),$=vt(""),K=vt(!1),J=vt(!1),oe=window.matchMedia?.("(display-mode: standalone)")?.matches||!!navigator.standalone,ie=oa(()=>oe&&typeof window.screen?.orientation?.lock=="function"),se=Object.freeze({oval:"Oval",redondo:"Redondo",quadrado:"Quadrado",retangular:"Retangular",diamante:"Diamante",coracao:"Coração",triangular:"Triangular",indefinido:"Indefinido",aguardando:"Aguardando"}),ce=oa(()=>se[B.value]||B.value||"Aguardando"),Ye=oa(()=>{const c=Number(q.value)||0;return c>0?`${W.value} · ${(c*100).toFixed(0)}%`:W.value}),Ve=vt(null),ct=vt(null),Re=vt(null),Be=vt(null),Y=vt(null),ne=vt(null);let xe=null,ze=null,fe=null,Ae=null,rt=null,ke=null,Ze=null,Ke=null,je=null,dt=null,lt=null,Yt=.25,Et=0;const mt=new Ie(0,0,0);let N=null;const Gt=new Ie,ft=new Ie,T=new Ie,s=new Ie,G=new ii,X=new Ie,j=new Ie,ue=new Ie,_e=new Ie,Z=new Ie,te=new Ie,ge=new Ie,Oe=new Ie,ve=new Ie,me=new Ie,Ne=new Ie,Ge=new ii,$e=new Ie,L=new Ie,pe=new fi,Q={pos:new Ie,quat:new fi,scale:1};let he=!1;const Me=new fi;function ae(){const c=At.degToRad,{yaw:u=0,pitch:S=0,roll:U=0}=E.rotOffsetDeg||{};Me.setFromEuler(new Fa(c(S),c(u),c(U),"YXZ"))}function De(c,u=1){const S=Number(c);return Number.isFinite(S)?S:u}function Ue(c,u=1){return At.clamp(De(c,u),0,1)}function ht(c){return At.clamp(De(c,E.initialCameraFovDeg||gv),35,95)}function it(c){return c==="high"?"high":"balanced"}function nn(c=l.value){const u=o[it(c)];return u?i?u.mobileDefaultInputWidth:u.desktopInputWidth:448}function dn(c=l.value){const u=o[it(c)];if(!u)return o.balanced;const S=i?Xe||u.mobileDefaultInputWidth:Xe||u.desktopInputWidth;return{...u,inputWidth:S}}function Ei(c=l.value,u="VIDEO"){const S=dn(c);return{runningMode:u,numFaces:1,minFaceDetectionConfidence:S.minFaceDetectionConfidence,minFacePresenceConfidence:S.minFacePresenceConfidence,minTrackingConfidence:S.minTrackingConfidence,outputFaceBlendshapes:!1,outputFacialTransformationMatrixes:!0}}let wt=null,_n=!1,In=null,ri=null,Un=null,an=null,$t=null,mn=null,qn=0,Yn=0,bn=0,Kn=0;const An=document.createElement("canvas"),Hi=An.getContext("2d",{willReadFrequently:!0}),Fn=document.createElement("canvas"),va=Fn.getContext("2d",{willReadFrequently:!0}),gn=document.createElement("canvas"),Sa=gn.getContext("2d",{willReadFrequently:!0});let jn=0,On=0,d=null,C=null,z=!1,H=!1,V=-1,Se=-1,Pe=!1,Ee=0,we=0,Fe=0,Xe=0,Qe=0,ye=null,at=null,Lt=null,_t=null,pt=null,Bt=null,Ce=null,Ht=null,nt=null,Xt=null,Ut=0,rn=0,Rn=!1,qe=null;const Tt=zg();let Je=0,He=0,Jt=0,qt=[],Kt=!1;const vn=kg({minimumFramesWithoutFace:24,minimumMsWithoutFace:700,maximumMsUnconfirmedFace:1800,retryPauseMs:3500,maximumTotalMs:mv});let oi=null,lo=Number.NEGATIVE_INFINITY,Vi=Number.NEGATIVE_INFINITY,ki=Number.NEGATIVE_INFINITY,uo=Number.NEGATIVE_INFINITY,Ja="";const $n=Bg();let Sn=!1,Ea=null,xa=null,Ma=null,fo=!1,po=!1,er=!1,ho=0,En=0,mo=0,_o=0,Wi=0,zi=null,Ta=!1,go=Number.NEGATIVE_INFINITY,tr=0,vo=!1,Xi=0,So=0,Eo=Number.NEGATIVE_INFINITY,nr=0,ir=0,qi=0,si=!1,Yi=!1,xi=0,ci=0,Bn=0,ba=null,Ki=null,Aa="";const le=wu("visagismo-video-ra");function ar(c=0){return new Promise(u=>setTimeout(u,c))}function li(c,u,S,U=null){let k=0,ee=!1;const re=Promise.resolve(c);re.then(Le=>{ee&&U?.(Le)}).catch(()=>{});const de=new Promise((Le,be)=>{k=window.setTimeout(()=>{ee=!0;const We=new Error(`${S} excedeu ${u}ms`);We.name="TimeoutError",be(We)},u)});return Promise.race([re,de]).finally(()=>window.clearTimeout(k))}function Gn(c,{autoRelease:u=!0}={}){rn&&(window.clearTimeout(rn),rn=0),J.value=!!c,c&&u&&(rn=window.setTimeout(()=>{rn=0,J.value=!1},2200))}function Ra(){return Ig({viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,orientationType:window.screen?.orientation?.type||""})}function en(){return{innerWidth:window.innerWidth||0,innerHeight:window.innerHeight||0,visualWidth:window.visualViewport?.width||0,visualHeight:window.visualViewport?.height||0,screenType:window.screen?.orientation?.type||"",screenAngle:window.screen?.orientation?.angle||0}}function pl(){const c=performance.now();return Ug({isPhysicalMobile:i,viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,rawContentRotation:Je,deviceGamma:oi?.gamma,deviceOrientationAgeMs:c-lo,deviceLandscapeStableMs:c-Vi})}function ui(c="state_changed"){const u=pl();O.value=u.mismatch,u.mismatch||($.value="");const S=`${u.mismatch}:${u.evidence}:${u.viewportLandscape}`;if(S!==Ja){const U=Ja;Ja=S,le.track("orientation",u.mismatch?"physical_viewport_mismatch_detected":"physical_viewport_state_resolved",{reason:c,previousKey:U,evidence:u.evidence,physicalLandscape:u.physicalLandscape,cameraLandscape:u.cameraLandscape,sensorLandscape:u.sensorLandscape,sensorFresh:u.sensorFresh,rawContentRotationDeg:Je,displayContentRotationDeg:He,sensor:oi,standalone:oe,orientationLockSupported:ie.value,...en()},u.mismatch?"warn":"info")}return u}async function xo(c="manual"){const u=ui(c);if(!u.mismatch)return!0;if(le.track("orientation","landscape_lock_requested",{reason:c,standalone:oe,supported:ie.value,evidence:u.evidence,...en()}),!oe)return $.value="Abra os atalhos do aparelho e ative a rotação automática.",le.track("orientation","landscape_lock_unavailable",{reason:"browser_tab",...en()},"warn"),!1;if(!ie.value)return $.value="Ative a rotação automática nas configurações do aparelho.",le.track("orientation","landscape_lock_unavailable",{reason:"api_unavailable",...en()},"warn"),!1;K.value=!0,$.value="";try{return await window.screen.orientation.lock("landscape"),window[zr]=!0,le.track("orientation","landscape_lock_succeeded",{reason:c,...en()}),window.setTimeout(()=>ui("landscape_lock_settled"),250),!0}catch(S){return $.value="Não foi possível girar automaticamente. Ative a rotação do aparelho.",le.captureError("orientation","landscape_lock_failed",S,{reason:c,...en()}),!1}finally{K.value=!1}}function hl(c="device_returned_portrait"){if(!window[zr])return!1;window[zr]=!1;try{return window.screen?.orientation?.unlock?.(),le.track("orientation","landscape_lock_released",{reason:c,sensor:oi,...en()}),!0}catch(u){return le.captureError("orientation","landscape_unlock_failed",u,{reason:c,...en()}),!1}}function Mo(c=l.value){we=0,Qe=0,Xe=nn(c)}function To(){return pc(Re.value?.videoWidth||v.value.width||0,Re.value?.videoHeight||v.value.height||0,Je)}function bo(c=0,u=0){const S=c===u?"square":c>u?"landscape":"portrait",U=qe?.key||Ra().key;return`optiface:camera-orientation:v1:${v.value.facingMode||"unknown"}:${U}:${S}`}function rr(c,u){try{const S=sessionStorage.getItem(bo(c,u));if(S===null)return null;const U=Number(S);return[0,90,-90,180].includes(U)?U:null}catch{return null}}function Ao(c,u,S){try{sessionStorage.setItem(bo(u,S),String(c))}catch{}}function Mi(c,u="candidate_selected"){const S=Je;Je=c.candidateRotation,He=Ga(Je,sn.value),qt=[],Kt=!1,$n.reset(He),Gn(!0);const U=wa(u);return Ti(),le.track("camera","orientation_bootstrap_candidate_selected",{reason:c.reason||u,candidateRotationDeg:Je,displayRotationDeg:He,candidateIndex:c.candidateIndex,candidateCount:c.candidates.length,round:c.round,candidates:c.candidates,previousRawRotationDeg:S,sourceWidth:Re.value?.videoWidth||0,sourceHeight:Re.value?.videoHeight||0,processingWidth:Be.value?.width||0,processingHeight:Be.value?.height||0,requestedOrientation:qe?.key||"",...en()}),U||S!==Je}function ml(c="camera_started"){const u=Re.value?.videoWidth||v.value.width||0,S=Re.value?.videoHeight||v.value.height||0,U=rr(u,S),k=Vg({sourceWidth:u,sourceHeight:S,viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,preferredRotation:U}),ee=vn.reset({candidates:k,processedFrames:En,now:performance.now()});return le.track("camera","orientation_bootstrap_started",{reason:c,sourceWidth:u,sourceHeight:S,viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,preferredRotation:U,candidates:k}),Mi(ee,c)}function Ro(c=0){const u=Re.value,S=u?.videoWidth||0,U=u?.videoHeight||0;if(!S||!U||u.readyState<2||!Sa)return!1;const k=pc(S,U,c),re=Math.min(1,Va/Math.max(k.width,k.height));gn.width=Math.max(1,Math.round(k.width*re)),gn.height=Math.max(1,Math.round(k.height*re));const de=Sa;return de.setTransform(1,0,0,1,0,0),de.clearRect(0,0,gn.width,gn.height),de.translate(gn.width/2,gn.height/2),de.rotate(At.degToRad(k.rotationDeg)),de.drawImage(u,-(S*re)/2,-(U*re)/2,S*re,U*re),de.setTransform(1,0,0,1,0,0),!0}async function _l(c="camera_started"){const u=performance.now(),S=vn.snapshot(),U=S.candidateRotation??0,k=Re.value?.videoWidth||v.value.width||0,ee=Re.value?.videoHeight||v.value.height||0,re=rr(k,ee),de=[];let Le=!1,be=!1;try{Le=await li(Lo(),pv,"Carregamento do detector de orientação")}catch(ot){le.captureError("camera","orientation_probe_load_failed",ot,{reason:c,fallbackRotation:U})}if(Le&&globalThis.faceapi)for(let ot=0;ot<S.candidates.length;ot+=1){const xt=S.candidates[ot],bt=performance.now();let Vt=0,Ft=0,Qt=0;for(let Pt=0;Pt<2;Pt+=1)if(Ro(xt)){try{const jt=globalThis.faceapi,wn=await li(jt.detectSingleFace(gn,new jt.TinyFaceDetectorOptions({inputSize:Va,scoreThreshold:.35})),hv,"Amostra do detector de orientação");wn&&(Ft+=1,Vt+=Number(wn.score)||0)}catch(jt){Qt+=1,le.captureError("camera","orientation_probe_sample_failed",jt,{rotation:xt,sample:Pt})}await ar(20)}de.push({rotation:xt,detections:Ft,score:Ft?Vt/Ft:0,failedSamples:Qt,durationMs:Number((performance.now()-bt).toFixed(1))});const kt=Wr(de,U),It=re!==null&&ot===0&&kt.detections>0&&kt.score>=wc,Nt=ot%2===1&&kt.detections>0&&kt.score>=wc;if(It||Nt){be=ot<S.candidates.length-1;break}}const We=Wr(de,U),et=vn.reset({candidates:[We.rotation,...S.candidates.filter(ot=>ot!==We.rotation)],processedFrames:En,now:performance.now()});return Mi({...et,reason:We.detections?"visual_probe":"priority_fallback"},"orientation_probe_completed"),le.track("camera","orientation_probe_completed",{reason:c,selectedRotationDeg:We.rotation,selectedScore:Number(We.score.toFixed(4)),selectedDetections:We.detections,detectorAvailable:Le,fallbackUsed:We.detections===0,preferredRotation:re,stoppedEarly:be,testedCandidates:de.length,inputSize:Va,durationMs:Number((performance.now()-u).toFixed(1)),results:de},We.detections?"info":"warn"),We.rotation}async function gl(c="camera_started"){const u=performance.now(),S=vn.snapshot(),U=S.candidateRotation??0,k=Re.value?.videoWidth||v.value.width||0,ee=Re.value?.videoHeight||v.value.height||0,re=rr(k,ee),de=[];for(let We=0;We<S.candidates.length;We+=1){const et=S.candidates[We],ot=performance.now();let xt=0,bt=0,Vt=0;for(let Ft=0;Ft<2;Ft+=1)if(Ro(et)){try{const kt=(await wt.detectForVideo(gn,fr(performance.now())))?.result?.faceLandmarks?.[0];if(kt){bt+=1;const It=uc(kt),Nt=no(kt);dc({calculatedRotation:It,eyeLineAngleDeg:Nt,activeRotation:null})===0&&(xt+=1)}}catch(Qt){Vt+=1,le.captureError("camera","orientation_worker_probe_sample_failed",Qt,{rotation:et,sample:Ft})}await ar(20)}if(de.push({rotation:et,detections:xt,score:xt/2,faces:bt,failedSamples:Vt,durationMs:Number((performance.now()-ot).toFixed(1))}),xt===2)break}const Le=Wr(de,U),be=vn.reset({candidates:[Le.rotation,...S.candidates.filter(We=>We!==Le.rotation)],processedFrames:En,now:performance.now()});return Mi({...be,reason:Le.detections?"worker_landmarks_probe":"priority_fallback"},"orientation_worker_probe_completed"),await Po("orientation_worker_probe_completed"),le.track("camera","orientation_probe_completed",{reason:c,selectedRotationDeg:Le.rotation,selectedDetections:Le.detections,detectorAvailable:!0,detectorContext:"worker",fallbackUsed:Le.detections===0,preferredRotation:re,testedCandidates:de.length,inputSize:Va,durationMs:Number((performance.now()-u).toFixed(1)),results:de},Le.detections?"info":"warn"),Le.rotation}function vl(){const c=Re.value?.videoWidth||v.value.width||0,u=Re.value?.videoHeight||v.value.height||0,S=vn.confirm(Je);Ao(Je,c,u),Gn(!1),le.track("camera","orientation_bootstrap_confirmed",{rotationDeg:Je,displayRotationDeg:He,validationSource:"face_landmarks",validationSamples:qt.length,candidateIndex:S.candidateIndex??-1,round:S.round||0,sourceWidth:c,sourceHeight:u,processingWidth:Be.value?.width||0,processingHeight:Be.value?.height||0,detectorMode:$t||""})}function wo(c,u){Mi(c,u),Kt=!0,qt=[],$n.reset(He,performance.now()),Gn(!1),le.track("camera","orientation_bootstrap_fallback_accepted",{reason:c.reason||u,elapsedTotalMs:Number((c.elapsedTotalMs||0).toFixed(1)),rotationDeg:Je,displayRotationDeg:He,candidateCount:c.candidates?.length||0,sourceWidth:Re.value?.videoWidth||0,sourceHeight:Re.value?.videoHeight||0},"warn")}function wa(c="orientation_changed"){const u=To();if(!u.width||!u.height||!ct.value)return!1;const S=Number(ct.value.dataset.nw||0),U=Number(ct.value.dataset.nh||0),k=Jt,ee=S!==u.width||U!==u.height||k!==u.rotationDeg;return Jt=u.rotationDeg,ct.value.style.width=`${u.width}px`,ct.value.style.height=`${u.height}px`,ct.value.dataset.nw=String(u.width),ct.value.dataset.nh=String(u.height),[Be.value,ne.value].forEach(re=>{re&&(re.width!==u.width&&(re.width=u.width),re.height!==u.height&&(re.height=u.height),re.style.width="100%",re.style.height="100%")}),Y.value&&(Y.value.style.width="100%",Y.value.style.height="100%",xe?xe.setSize(u.width,u.height,!1):(Y.value.width=u.width,Y.value.height=u.height)),ji(l.value),fe&&$i(u.width,u.height),ee&&(he=!1,on=null,Zt.collecting=E.autoCalibrate,Zt.samples=[],Zt.ipd0Ndc=null,Ae&&(Ae.visible=!1),Pa(),le.track("camera","processing_frame_normalized",{reason:c,sourceWidth:Re.value?.videoWidth||0,sourceHeight:Re.value?.videoHeight||0,processingWidth:u.width,processingHeight:u.height,rawRotationDeg:Je,displayRotationDeg:He,previousRotationDeg:k})),wi(),ee}function Ti(){const c=Re.value,u=Be.value;if(!c||!u||c.readyState<2||!u.width||!u.height)return;const S=u.getContext("2d",{alpha:!1});if(!S)return;const U=c.videoWidth,k=c.videoHeight;S.setTransform(1,0,0,1,0,0),S.clearRect(0,0,u.width,u.height),S.translate(u.width/2,u.height/2),S.rotate(At.degToRad(Jt)),S.drawImage(c,-U/2,-k/2,U,k),S.setTransform(1,0,0,1,0,0)}function ji(c=l.value){const u=Be.value?.width||0,S=Be.value?.height||0;if(!u||!S)return;const U=Math.min(u,dn(c).inputWidth),k=Math.max(1,Math.round(U*S/u));jn===U&&On===k||(An.width=U,An.height=k,jn=U,On=k,I.value={width:U,height:k})}function Sl(c,u=l.value){if(!Number.isFinite(c))return;we=we?At.lerp(we,c,.22):c;const S=performance.now();if(S-Qe<nv)return;const U=o[it(u)],k=i?U?.mobileInputWidths||[]:U?.desktopInputWidths||[];if(!k.length)return;const ee=Xe||nn(u),re=k.indexOf(ee);if(!(re<0)){if(we>ev&&re>0){Xe=k[re-1],Qe=S,ji(u);return}we<tv&&re<k.length-1&&(Xe=k[re+1],Qe=S,ji(u))}}function $i(c=0,u=0){if(!fe)return;const S=Number(c)||Be.value?.width||1,U=Number(u)||Be.value?.height||1;fe.fov=ht(y.value),fe.aspect=S/Math.max(1,U),fe.updateProjectionMatrix()}function El(c=d){const u=c?.getVideoTracks?.()?.[0],S=u?.getSettings?.()||{},U=Number(S.width)||Re.value?.videoWidth||0,k=Number(S.height)||Re.value?.videoHeight||0,ee=Number(S.frameRate)||0,re=Number(S.aspectRatio)||(U&&k?U/k:0),de=S.facingMode||"",Le=S.resizeMode||"";v.value={width:U,height:k,frameRate:ee,aspectRatio:re,facingMode:de,resizeMode:Le},le.track("camera","stream_settings_resolved",{settings:v.value,constraints:u?.getConstraints?.()||{},capabilities:u?.getCapabilities?.()||{},previewMirrored:sn.value,physicalMobile:i,physicalMobileReason:t.reason,ipadLike:t.isIPadLike,requestedOrientation:qe?.key||"",requestedAspectRatio:qe?.aspectRatio||0}),u&&console.info("[VideoRA] Active camera track",{settings:S,constraints:u.getConstraints?.()||{}})}async function xl(c){if(!i)return;const u=c?.getVideoTracks?.()?.[0],S=u?.getCapabilities?.()||{},U=Number(S?.zoom?.min);if(!(!u||!Number.isFinite(U)))try{await u.applyConstraints({advanced:[{zoom:U}]})}catch(k){console.warn("[VideoRA] Não foi possível aplicar o zoom mínimo no celular.",k)}}function Ca(){const c=Re.value?.srcObject||d;try{c?.getTracks?.().forEach(u=>u.stop())}catch{}try{Re.value?.pause?.()}catch{}Re.value&&(Re.value.srcObject=null),d=null,v.value={width:0,height:0,frameRate:0,aspectRatio:0,facingMode:"",resizeMode:""}}async function Ml(){if(!navigator?.mediaDevices?.getUserMedia)throw new Error("getUserMedia indisponível");const c=mf(),u=Ra();qe=u,le.track("camera","orientation_profile_requested",{profile:u.key,width:u.width,height:u.height,aspectRatio:u.aspectRatio,...en()});const S=_f({deviceId:c.deviceId,facingMode:c.facingMode,width:u.width,height:u.height,mobile:i}).map(k=>!k?.video||typeof k.video!="object"?k:i?{...k,video:{...k.video,resizeMode:"none",aspectRatio:{ideal:u.aspectRatio},frameRate:{ideal:gc,max:gc}}}:{...k,video:{...k.video,frameRate:{ideal:60,max:60}}});let U=null;for(let k=0;k<S.length;k++)try{le.track("camera","get_user_media_attempt",{attempt:k+1,total:S.length,constraints:S[k]});const ee=await navigator.mediaDevices.getUserMedia(S[k]);return le.track("camera","stream_opened",{attempt:k+1}),ee}catch(ee){U=ee,le.track("camera","get_user_media_failed",{attempt:k+1,tipo:ee?.name||"Error",mensagem:ee?.message||String(ee)},"warn"),await ar(120)}throw U||new Error("Não foi possível iniciar a câmera")}function or(c=""){const u=wt;wt=null,_n=!1,$t=null,window.__vra_fl===u&&(window.__vra_fl=null,window.__vra_vf=null,window.__vra_fl_mode=null);try{u?.workerMode?c==="tracking_graph_failure"&&Fs(u):u?.close?.()}catch{}c&&le.track("mediapipe","landmarker_disposed",{reason:c},"warn")}function Tl(){In?.then(u=>u.close()).catch(()=>{}),In=null;const c=ri;ri=null,Un=null;try{c?.close?.()}catch{}}function sr(){Bn+=1,si=!1,Yi=!1,xi=0,ci=0,ba=null,Ki=null,Aa="",B.value="aguardando",qi=0;const c=gt?.visagismo;c?.rostoProbabilidades&&(c.rostoProbabilidades.value={})}async function bl(c){const u=performance.now();let S="segmentador";try{const U=await li(cr(),42e3,S);S="detector",In??=Cg(an,Ci).catch(re=>{throw In=null,re});const k=await li(In,42e3,S);if(Sn)throw new Error("Tela fechada");S="analise";const ee=await Pg(c,k,U);return Bn++,Yi=!0,si=!1,Ci("face_photo_completed",{durationMs:Math.round(performance.now()-u),version:ee.details.version,faceShape:ee.details.appLabel,confidence:ee.details.confidence}),ee}catch(U){throw Ci("face_photo_failed",{etapa:S,motivo:U.name,durationMs:Math.round(performance.now()-u)},"warn"),S!=="analise"?new Error("Não foi possível preparar os modelos faciais. Verifique a conexão e tente novamente.",{cause:U}):U}}async function cr(){return ri||Un||(Un=(async()=>{an=an||await li(Us.forVisionTasks(ua),iv,"Inicialização do runtime de segmentação facial");const c=await ff.createFromOptions(an,{baseOptions:{modelAssetBuffer:await Zc(vc,Ci),delegate:"CPU"},runningMode:"IMAGE",outputConfidenceMasks:!0,outputCategoryMask:!1});if(Sn)throw c.close?.(),new Error("Componente desmontado durante a inicialização do segmentador.");return ri=c,le.track("analysis","face_segmenter_ready",{modelPath:vc,delegate:"CPU"}),c})().catch(c=>{throw Un=null,c}),Un)}async function lr({forceRecreate:c=!1,preferCpu:u=!1,allowWorker:S=!0}={}){if(c&&or("forced_recreate"),!wt&&S&&pf()){const k=hf(),ee=performance.now();try{le.track("mediapipe","worker_initialization_started",{wasmPath:ua,modelPath:Ha,trackingMode:l.value});const re=await k.init({wasmPath:ua,modelPath:Ha,options:Ei(l.value,"VIDEO"),timeoutMs:fv,delegate:u||Ta?"CPU":"GPU"});return wt=k,_n=!0,$t="VIDEO",le.track("mediapipe","landmarker_ready",{delegate:re.delegate||k.delegate||"",executionContext:"worker",reused:!!re.reused,durationMs:Number((performance.now()-ee).toFixed(1))}),wt}catch(re){throw Fs(k),le.captureError("mediapipe","worker_initialization_failed",re,{fallback:"camera_only"}),re.workerInitializationFailed=!0,re}}if(!wt&&window.__vra_fl&&(wt=window.__vra_fl,an=window.__vra_vf??an,$t=window.__vra_fl_mode||null,le.track("mediapipe","cached_instance_reused")),wt)if($t!=="VIDEO")or("cached_non_video_instance");else return wt;le.track("mediapipe","initialization_started",{wasmPath:ua,modelPath:Ha,trackingMode:l.value}),an=an||await li(Us.forVisionTasks(ua),qr,"Inicialização do runtime MediaPipe"),le.track("mediapipe","wasm_fileset_ready");const U=(k,ee)=>{const re=Zr.createFromOptions(an,{baseOptions:{modelAssetPath:Ha,delegate:k},...Ei(l.value,"VIDEO")});return li(re,ee,`Inicialização do FaceLandmarker (${k})`,de=>{try{de?.close?.()}catch{}})};if(u||Ta)wt=await U("CPU",qr),le.track("mediapipe","landmarker_ready",{delegate:"CPU"});else try{wt=await U("GPU",Rc),le.track("mediapipe","landmarker_ready",{delegate:"GPU"})}catch(k){console.warn("[VideoRA] GPU delegate indisponível, usando CPU.",k),le.track("mediapipe","gpu_delegate_failed",{tipo:k?.name||"Error",mensagem:k?.message||String(k)},"warn"),k?.name==="TimeoutError"&&le.track("mediapipe","landmarker_initialization_timeout",{delegate:"GPU",timeoutMs:Rc},"warn"),wt=await U("CPU",qr),le.track("mediapipe","landmarker_ready",{delegate:"CPU"})}return window.__vra_fl=wt,window.__vra_vf=an,$t="VIDEO",window.__vra_fl_mode="VIDEO",wt}function Al(c){const u=String(c?.message||c||"");return/CalculatorGraph|FaceGeometryPipelineCalculator|Graph has errors|design_matrix\.norm/i.test(u)}async function Co(c){return zi||(zi=(async()=>{le.captureError("mediapipe","landmarker_recovery_started",c,{consecutiveTrackingErrors:Wi}),Ai(),Ta=!0,or("tracking_graph_failure"),await lr({preferCpu:!0,allowWorker:!1}),Wi=0,Se=-1,z&&d?.active&&No(),le.track("mediapipe","landmarker_recovery_completed",{delegate:"CPU"})})().catch(u=>{le.captureError("mediapipe","landmarker_recovery_failed",u)}).finally(()=>{zi=null}),zi)}async function ur(c){const u=it(c);if(l.value=u,Mo(u),ji(u),!wt)return l.value;H=!0;try{await wt.setOptions(Ei(u,"VIDEO"))}finally{H=!1}return l.value}function Po(c="orientation_recalibrated"){return wt?mn||(mn=(async()=>(H=!0,await wt.setOptions(Ei(l.value,"VIDEO")),Se=-1,le.track("mediapipe","temporal_tracking_reset",{reason:c,runningMode:"VIDEO"}),!0))().catch(u=>(le.captureError("mediapipe","temporal_tracking_reset_failed",u,{reason:c}),queueMicrotask(()=>{Co(u)}),!1)).finally(()=>{H=!1,mn=null}),mn):Promise.resolve(!1)}function dr(){qn&&(cancelAnimationFrame(qn),qn=0)}function bi(){Yn&&(cancelAnimationFrame(Yn),Yn=0)}function Rl(){bi();const c=()=>{Re.value?.readyState>=2&&Ti(),Yn=requestAnimationFrame(c)};Yn=requestAnimationFrame(c),le.track("camera","preview_loop_started",{phase:"model_initialization"})}function Ai(){bn&&(cancelAnimationFrame(bn),bn=0),Kn&&Re.value?.cancelVideoFrameCallback&&(Re.value.cancelVideoFrameCallback(Kn),Kn=0),H=!1,V=-1,we=0}async function yo(c,u){if(!wt||H||mn)return;H=!0;const S=performance.now(),U=c?.width||0,k=c?.height||0;try{if($t!=="VIDEO")return;const ee=_n?await wt.detectForVideo(c,u):null,re=ee?.result||wt.detectForVideo(c,u);Wi=0,Fe=_n&&Number(ee?.inferenceMs)||0,D.value=performance.now()-S,En+=1,Sl(D.value),su(re),gt?.app?.metricas?.value&&yl(c),wl()}catch(ee){_o+=1,Wi+=1;const re=performance.now();re-go>=5e3?(le.captureError("tracking","detect_for_video_failed",ee,{timestampMs:u,processedFrames:En,suppressedSinceLastReport:tr,inputWidth:U,inputHeight:k,videoTime:Re.value?.currentTime||0}),go=re,tr=0):tr+=1,Wi>=3&&Al(ee)&&queueMicrotask(()=>{Co(ee)})}finally{H=!1}}function fr(c){const u=Number.isFinite(c)?c:performance.now(),S=u>Se?u:Se+1;return Se=S,S}function wl(){const c=performance.now();c-So<15e3||(So=c,le.track("tracking","metrics",{processedFrames:En,detectedFrames:mo,trackingErrors:_o,latencyMs:Number(D.value.toFixed(2)),workerInferenceMs:Number(Fe.toFixed(2)),executionContext:_n?"worker":"main_thread",trackingMode:l.value,inputWidth:jn,inputHeight:On,camera:v.value,pose:{yawDeg:Number(h.value.toFixed(2)),pitchDeg:Number(w.value.toFixed(2)),rollDeg:Number(f.value.toFixed(2)),rawRollDeg:Number(nr.toFixed(2)),renderedRollDeg:Number(ir.toFixed(2))},orientation:{requested:qe?.key||"",screenType:window.screen?.orientation?.type||"",screenAngle:window.screen?.orientation?.angle||0,contentRotationDeg:He,rawContentRotationDeg:Je,frameNormalized:Kt,processingRotationDeg:Jt,processingWidth:Be.value?.width||0,processingHeight:Be.value?.height||0,resolverPhase:vn.snapshot().phase,detectorMode:$t||""},analysis:{faceShape:B.value,faceShapePoseQuality:Number(qi.toFixed(3)),orientationNormalized:Kt}}))}async function Lo(){if(fo)return!0;const c=await Pl();return c?(Ea||(Ea=c.nets.tinyFaceDetector.loadFromUri(bc).then(()=>(fo=!0,!0)).catch(u=>(console.warn("[VideoRA] Não foi possível carregar o detector facial leve.",u),Ea=null,!1))),Ea):!1}async function Cl(){if(po)return!0;const c=await Lo(),u=globalThis.faceapi;return!c||!u?!1:(xa||(xa=u.nets.ageGenderNet.loadFromUri(bc).then(()=>(po=!0,!0)).catch(S=>(console.warn("[VideoRA] Não foi possível carregar o modelo de gênero.",S),W.value="Indisponível",q.value=0,xa=null,!1))),xa)}function Pl(){return globalThis.faceapi?Promise.resolve(globalThis.faceapi):Ma||(Ma=new Promise(c=>{const u=document.querySelector(`script[src="${Ac}"]`);if(u){u.addEventListener("load",()=>c(globalThis.faceapi||null),{once:!0}),u.addEventListener("error",()=>c(null),{once:!0});return}const S=document.createElement("script");S.src=Ac,S.async=!0,S.onload=()=>c(globalThis.faceapi||null),S.onerror=()=>{console.warn("[VideoRA] Não foi possível carregar face-api.js."),c(null)},document.head.appendChild(S)}),Ma)}function yl(c){if(!gt?.app?.metricas?.value||er)return;const u=performance.now();u-ho<_v||(ho=u,!(!c?.width||!c?.height||!va)&&(Fn.width=c.width,Fn.height=c.height,va.drawImage(c,0,0,Fn.width,Fn.height),er=!0,(async()=>{try{if(!await Cl())return;const U=globalThis.faceapi;if(!U)return;const k=await U.detectSingleFace(Fn,new U.TinyFaceDetectorOptions({inputSize:224,scoreThreshold:.5})).withAgeAndGender();if(!k){W.value="Não detectado",q.value=0;return}W.value=k.gender==="male"?"Masculino":"Feminino",q.value=k.genderProbability||0}catch(S){console.warn("[VideoRA] Erro na predição de gênero.",S),W.value="Indisponível",q.value=0}finally{er=!1}})()))}function Ll(){const c=()=>{if(bn=requestAnimationFrame(c),!(Re.value?.readyState>=2))return;const u=Re.value.currentTime;u!==V&&(V=u,Ti(),!H&&(Hi.drawImage(Be.value,0,0,jn,On),yo(An,fr(performance.now()))))};bn=requestAnimationFrame(c)}function No(){if(Ai(),ji(l.value),typeof Re.value?.requestVideoFrameCallback=="function"){const c=(u,S)=>{if(!z||(Kn=Re.value.requestVideoFrameCallback(c),!(Re.value?.readyState>=2))||(Ti(),H))return;Hi.drawImage(Be.value,0,0,jn,On);const U=fr(u);Pe||(Pe=!0,le.track("tracking","timestamp_source_selected",{callbackNow:Number.isFinite(u)?Number(u.toFixed(3)):null,mediaTimeMs:Number.isFinite(S?.mediaTime)?Number((S.mediaTime*1e3).toFixed(3)):null,timestampMs:Number(U.toFixed(3)),source:"callback_now_monotonic"})),yo(An,U)};Kn=Re.value.requestVideoFrameCallback(c);return}Ll()}const Zt={collecting:E.autoCalibrate,samples:[],ipd0Ndc:null};function Nl(c){const u=[...c].sort((U,k)=>U-k),S=u.length;return S?S&1?u[(S-1)/2]:(u[S/2-1]+u[S/2])*.5:0}const gt=Bu()?.appContext?.config?.globalProperties?.$db,pr=Number(gt?.visagismo?.armacaoEscala?.value)||0;pr&&pr!==Number(E.initialScaleInIPD)&&(P.value=pr,M=!0);const hr=vt(!1),mr=vt(!1),Do=vt(!1);let on=null;const Dl=vt(!0),Ri=oa(()=>gt?.visagismo?.molduraRosto?.value??Do.value?!1:gt?.visagismo?.armacaoVisivel?.value!==void 0?gt.visagismo.armacaoVisivel.value:Dl.value),sn=oa(()=>!!E.previewMirror);ia(sn,(c,u)=>{const S=He;He=Ga(Je,c),$n.reset(He,performance.now()),wi(),le.track("camera","preview_mirror_changed",{mirrored:c,previous:!!u,facingMode:v.value.facingMode||"",rawRotation:Je,previousDisplayRotation:S,displayRotation:He})},{immediate:!0}),ia(Ri,c=>{rt&&(rt.visible=!!c&&!!Ae?.visible),Ke&&(Ke.visible=!!c&&!!Ae?.visible),vr(h.value||0,f.value||0)},{immediate:!0}),ia(()=>E.developerMode,c=>{p.value=!!c,ou()}),ia(()=>E.trackingQuality,c=>{ur(c)}),ia(y,()=>{$i()});function Io(){le.track("ui","landmarks_toggled"),gt?.visagismo?gt.visagismo.marcadores.value=!gt.visagismo.marcadores.value:hr.value=!hr.value}function Uo(){le.track("ui","proportions_toggled"),gt?.visagismo?gt.visagismo.proporcoes.value=!gt.visagismo.proporcoes.value:mr.value=!mr.value}function Il(){const c=l.value==="high"?"balanced":"high";ur(c)}function _r(c){return new tn(c.x*2-1,1-c.y*2)}function Ul(c){const u=c[E.anchorUpperIdx]||c[9],S=c[E.anchorLowerIdx]||c[1],U=Math.max(0,Math.min(1,E.anchorBlendT));return _r({x:u.x*(1-U)+S.x*U,y:u.y*(1-U)+S.y*U})}function Fl(c){const u=new Ie(c.x,c.y,-1).unproject(fe),S=new Ie(c.x,c.y,1).unproject(fe);return{origin:fe.position.clone(),dir:S.sub(u).normalize()}}function gr(c,u){const{origin:S,dir:U}=Fl(c);return S.add(U.multiplyScalar(u))}function Ol(c,u,S,U){return Gt.set(c,u,-1).unproject(fe),ft.set(c,u,1).unproject(fe),U.copy(fe.position).add(ft.sub(Gt).normalize().multiplyScalar(S))}function Bl(){const c=ne.value?.width||0,u=ne.value?.height||0;return c>0&&u>c?u/c:1}function Gl(c,u=new Ie){const S=Bl();return u.set((c.x??.5)-.5,(.5-(c.y??.5))*S,-(c.z||0))}function Zi(c,u,S){S.set(0,0,0);let U=0;for(let k=0;k<u.length;k++){const ee=c[u[k]];ee&&(Gl(ee,te),S.add(te),U+=1)}return U?S.multiplyScalar(1/U):null}function Hl(c){const u=c?.data;if(!Array.isArray(u)||u.length!==16)return null;Ge.fromArray(u),Ge.decompose($e,pe,L);const S=pe.x+pe.y+pe.z+pe.w;return Number.isFinite(S)?pe.clone().normalize():null}function Vl(c,u=null){const S=Zi(c,r,X),U=Zi(c,g,j),k=Zi(c,R,ue),ee=Zi(c,_,_e),re=Zi(c,x,Z);if(!S||!U||!k||!ee||!re)return new fi;ve.subVectors(U,S).normalize(),me.subVectors(k,ee).normalize(),Ne.crossVectors(ve,me).normalize(),ge.addVectors(S,U).multiplyScalar(.5),Oe.subVectors(re,ge).normalize(),Ne.dot(Oe)<0&&Ne.negate(),me.crossVectors(Ne,ve).normalize();const de=new fi().setFromRotationMatrix(Ge.makeBasis(ve,me,Ne)),Le=Hl(u);if(!Le)return de;const be=At.radToDeg(de.angleTo(Le));return!Number.isFinite(be)||be>dv?de:de.slerp(Le,uv)}function kl(c,u){const S=c.clone().applyMatrix4(fe.matrixWorldInverse);return S.z+=u,S.applyMatrix4(fe.matrixWorld)}function Wl(c,u){return c.applyMatrix4(fe.matrixWorldInverse),c.z+=u,c.applyMatrix4(fe.matrixWorld)}function Fo(c,u){return u>.76*c+5.8}function vr(c,u){if(!ke&&!Ze)return;const S=!!Ri.value&&!!Ae?.visible,U=Fo(u,c),k=Fo(-u,-c);ke&&(ke.visible=S&&U),Ze&&(Ze.visible=S&&k)}function Pa(){const c=ne.value;if(!c)return;c.getContext("2d").clearRect(0,0,c.width,c.height)}function zl(c){const u=ne.value;if(!u)return;const S=u.getContext("2d"),U=u.width,k=u.height;S.fillStyle="cyan";for(let ee=0;ee<c.length;ee++){const re=c[ee].x*U,de=c[ee].y*k;S.beginPath(),S.arc(re,de,1,0,Math.PI*2),S.fill()}}function Xl(c){const u=ne.value;if(!u)return;const S=u.getContext("2d"),U=u.width,k=u.height,ee=_c(c,U,k);if(!ee)return;const re=performance.now();re-Eo>=1e4&&(Eo=re,le.track("analysis","facial_thirds_geometry",{percentages:ee.percentages.map(bt=>Number(bt.toFixed(2))),faceAxisAngleDeg:Number(At.radToDeg(ee.frame.horizontalAngleRad).toFixed(2)),streamWidth:U,streamHeight:k,rawContentRotationDeg:Je,displayContentRotationDeg:He}));const de=getComputedStyle(document.documentElement),Le=de.getPropertyValue("--primary").trim()||"#1eebe2",be=de.getPropertyValue("--primary").trim()||"#1eebe2";S.save(),S.strokeStyle=Le,S.lineWidth=1.5,ee.lines.forEach(bt=>{S.beginPath(),S.moveTo(bt.start.x,bt.start.y),S.lineTo(bt.end.x,bt.end.y),S.stroke()}),S.restore();const We=19,et=8,ot=7;S.font=`bold ${We}px monospace`;const xt=bt=>({x:sn.value?U-bt.x:bt.x,y:bt.y});ee.percentages.forEach((bt,Vt)=>{const Ft=`${bt.toFixed(0)}%`,kt=S.measureText(Ft).width+et*2,It=We+ot*2,Nt=[ee.horizontalStart,ee.horizontalEnd].map(jt=>ee.frame.pointAt(jt,ee.midLevels[Vt])),Pt=xt(Nt[0]).x>xt(Nt[1]).x?Nt[0]:Nt[1];S.save(),S.translate(Pt.x,Pt.y),sn.value&&S.scale(-1,1),S.translate(8,-It/2),S.fillStyle="rgba(0, 0, 0, 0.72)",S.roundRect?(S.beginPath(),S.roundRect(0,0,kt,It,9),S.fill()):S.fillRect(0,0,kt,It),S.fillStyle=be,S.textBaseline="middle",S.fillText(Ft,et,It/2),S.restore()})}function ql(c,u,S,U){if(!c)return!1;const k=c[10],ee=c[152],re=c[234],de=c[454];if(!k||!ee||!re||!de)return!1;const Le=(re.x+de.x)/2*u,be=(k.y+ee.y)/2*S,We=Le-U.centerX,et=be-U.centerY,xt=Math.hypot((ee.x-k.x)*u,(ee.y-k.y)*S)/(U.radiusY*2);return(We/U.radiusX)**2+(et/U.radiusY)**2<=.6&&xt>=.6&&xt<=1.2}function Oo(c){const u=ne.value;if(!u)return;const S=u.getContext("2d"),U=u.width,k=u.height,ee=k*.22,re=Math.min(ee*.72,U*.4),de={centerX:U/2,centerY:k/2,radiusX:re,radiusY:ee};S.clearRect(0,0,U,k),S.fillStyle="rgba(0, 0, 0, 0.58)",S.fillRect(0,0,U,k),S.globalCompositeOperation="destination-out",S.beginPath(),S.ellipse(de.centerX,de.centerY,de.radiusX,de.radiusY,0,0,Math.PI*2),S.fill(),S.globalCompositeOperation="source-over";const be=ql(c,U,k,de)?"#4CAF50":"rgba(0, 188, 212, 0.92)";S.strokeStyle=be,S.lineWidth=6,S.beginPath(),S.ellipse(de.centerX,de.centerY,de.radiusX,de.radiusY,0,0,Math.PI*2),S.stroke(),Yl(S,de,be)}function Yl(c,u,S){const k=[{angulo:-Math.PI/2,nx:0,ny:-1},{angulo:Math.PI/2,nx:0,ny:1},{angulo:Math.PI,nx:-1,ny:0},{angulo:0,nx:1,ny:0}];c.strokeStyle=S,c.lineWidth=3,c.lineCap="round",k.forEach(({angulo:ee,nx:re,ny:de})=>{const Le=u.centerX+u.radiusX*Math.cos(ee),be=u.centerY+u.radiusY*Math.sin(ee);c.beginPath(),c.moveTo(Le-re*18/2,be-de*18/2),c.lineTo(Le+re*18/2,be+de*18/2),c.stroke()})}function Kl(c){const u=ne.value;if(!u)return;const S=gt?.visagismo?.rosto.value||"redondo",U=Ng(S);if(!U)return;const k=yg[S]||{h:360},ee=u.getContext("2d"),re=u.width,de=u.height;let Le=re/2,be=de*.45,We=Math.min(re,de)*.8/k.h,et=0;if(c&&c.length>0){const xt=_c(c,re,de);if(!xt)return;const bt=xt.levels[0],Vt=xt.levels[3],Ft=Math.max(.06*Math.min(re,de),Vt-bt),Qt=xt.frame.pointAt(0,(bt+Vt)/2),It={cx:Qt.x,cy:Qt.y,scale:Ft*1.12/k.h,rot:xt.frame.horizontalAngleRad};on?(on.cx+=(It.cx-on.cx)*.6,on.cy+=(It.cy-on.cy)*.6,on.scale+=(It.scale-on.scale)*.6,on.rot+=(It.rot-on.rot)*.6):on=It;const Nt=on;Le=Nt.cx,be=Nt.cy,We=Nt.scale,et=Nt.rot}const ot=getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()||"#18ffff";ee.save(),ee.fillStyle="rgba(0, 0, 0, 0.58)",ee.fillRect(0,0,re,de),ee.globalCompositeOperation="destination-out",ee.translate(Le,be),ee.rotate(et),ee.scale(We,We),ee.translate(-150,-210),ee.fill(U),ee.restore(),ee.save(),ee.translate(Le,be),ee.rotate(et),ee.scale(We,We),ee.translate(-150,-210),ee.strokeStyle=ot,ee.lineWidth=4/We,ee.stroke(U),ee.restore()}function jl(c){const S=At.clamp(De(E.smoothing,1),0,1);!he||S===1?(Ae.position.copy(c.pos),Ae.quaternion.copy(c.quat),Ae.scale.setScalar(c.scale)):(Ae.position.lerpVectors(Q.pos,c.pos,S),Ae.quaternion.slerpQuaternions(Q.quat,c.quat,S),Ae.scale.setScalar(Q.scale+(c.scale-Q.scale)*S)),Q.pos.copy(Ae.position),Q.quat.copy(Ae.quaternion),Q.scale=Ae.scale.x,he=!0}function $l(){const c=globalThis?.FACEMESH_TESSELATION??Zr.FACE_LANDMARKS_TESSELATION?.map(({start:S,end:U})=>[S,U]);if(!Array.isArray(c)||!c.length)return null;const u=[];for(let S=0;S+2<c.length;S+=3){const U=c[S],k=c[S+1];if(!Array.isArray(U)||!Array.isArray(k))continue;const ee=U[0],re=U[1],de=k[1];[ee,re,de].every(Number.isInteger)&&u.push(ee,re,de)}return u.length?new Uint16Array(u):null}function Bo(){if(!Ae||Ke)return;const c=$l();if(!c)return;je=new vi,dt=new Float32Array(Ec*3),je.setAttribute("position",new ti(dt,3)),je.setIndex(new ti(c,1));const u=new $c({side:xn});u.colorWrite=!1,u.depthTest=!0,u.depthWrite=!0,Ke=new Tn(je,u),Ke.renderOrder=5,Ke.frustumCulled=!1,Ke.visible=!1,Ae.add(Ke)}function Zl(c,{dEst:u,ipdWorld:S,anchorZ:U,yawDeg:k}){if(!Ri.value){Ke&&(Ke.visible=!1);return}if(Bo(),!Ke||!je||!dt||!Ae)return;const ee=c[33],re=c[263],de=c[1];if(!ee||!re)return;const Le=Math.max(1e-6,Math.hypot((re.x??0)-(ee.x??0),(re.y??0)-(ee.y??0))),be=S/Le,We=Math.min(Ec,c.length),et=Math.abs(k||0),ot=At.clamp((et-Tc)/Math.max(1,lv-Tc),0,1),xt=At.lerp(rv,.64,ot),bt=At.lerp(ov,.03,ot),Vt=At.lerp(sv,.024,ot),Ft=At.lerp(cv,.072,ot),Qt=S*At.lerp(xc,xc+.05,ot),kt=S*At.lerp(Mc,Mc+.2,ot),It=0;Ae.updateMatrixWorld(!0),G.copy(Ae.matrixWorld).invert();for(let Nt=0;Nt<We;Nt++){const Pt=c[Nt],jt=Pt.x*2-1,wn=1-Pt.y*2,ea=Math.hypot((Pt.x??0)-(de?.x??0),((Pt.y??0)-(de?.y??0))*1.15),Cn=1-At.clamp((ea-Vt)/Math.max(1e-6,Ft-Vt),0,1),Zn=At.lerp(bt,xt,Cn),ta=At.lerp(kt,Qt,Cn),Hn=((Pt.z??U)-U)*be*Zn-ta-It;Ol(jt,wn,u,T),Wl(T,Hn),s.copy(T).applyMatrix4(G);const Pn=Nt*3;dt[Pn]=s.x,dt[Pn+1]=s.y,dt[Pn+2]=s.z}je.attributes.position.needsUpdate=!0,je.computeBoundingSphere(),Ke.visible=!!Ae.visible&&!!Ri.value}function Ql(c,u,S){if(!c||Sn||u!==Bn)return;Ki=c,Aa=S,Yi=!0,B.value=c.appLabel||"indefinido",qi=Number(c.poseQuality)||0;const U=gt?.visagismo;U&&(!U.molduraRosto?.value&&!U.rostoFixado?.value&&Object.prototype.hasOwnProperty.call(U.rostos,B.value)&&(U.rosto.value=B.value),U.rostoProbabilidades.value=bg(c.appProbabilities,U.rostos)),le.track("analysis","face_shape_segmented",{version:c.version,faceShape:c.appLabel,confidence:Number(c.confidence.toFixed(4)),poseQuality:Number(c.poseQuality.toFixed(4)),attempts:xi,ratios:Object.fromEntries(Object.entries(c.ratios).map(([k,ee])=>[k,Number(ee.toFixed(4))]))})}async function Jl(c,u,S,U){if(U===Bn){xi+=1;try{const k=await cr();if(Sn||!k||U!==Bn)return;let ee=null,re="";if(k.segment(c,de=>{try{const Le=de.confidenceMasks?.[ol];if(!Le)throw new Error("O segmentador não retornou a classe 3 face-skin.");const be=Le.getAsFloat32Array();ee=ul({landmarks:u,faceSkinMask:be,width:Le.width,height:Le.height,threshold:.35,poseQuality:S}),re=dl(c,ee,be,Le.width,Le.height)}finally{de.close?.()}}),!ee)throw new Error("A segmentação facial terminou sem resultado.");Ql(ee,U,re)}catch(k){if(U!==Bn)return;le.captureError("analysis","face_shape_segmentation_failed",k,{attempt:xi,maxAttempts:Xr}),console.warn("[VideoRA] Falha na análise segmentada do formato do rosto.",k),xi>=Xr?(Yi=!0,B.value="indefinido"):ci=0}finally{U===Bn&&(si=!1)}}}function eu(c){if(Yi||si||xi>=Xr||!Be.value?.width||!Be.value?.height||En<45||we>55)return;const u=ll(c,{width:Be.value.width,height:Be.value.height},ba);if(ba=c.map(be=>({x:be.x,y:be.y,z:be.z||0})),qi=u.poseQuality||0,!u.eligible){ci=Math.max(0,ci-2);return}if(ci+=1,ci<Sc)return;const S=Be.value,U=Math.min(1,av/Math.max(S.width,S.height)),k=document.createElement("canvas");k.width=Math.max(1,Math.round(S.width*U)),k.height=Math.max(1,Math.round(S.height*U)),k.getContext("2d",{alpha:!1}).drawImage(S,0,0,k.width,k.height);const ee=ba,re=u.poseQuality,de=Bn;si=!0;const Le=()=>{if(Sn){si=!1;return}de===Bn&&Jl(k,ee,re,de)};typeof window.requestIdleCallback=="function"?window.requestIdleCallback(Le,{timeout:500}):window.setTimeout(Le,0)}function Go(){Ee+=1,!(Ee<2)&&(he=!1,A.value={x:0,y:0},h.value=0,w.value=0,f.value=0,Ki||(B.value="aguardando",qi=0),nr=0,ir=0,W.value="Aguardando",q.value=0,Ae&&(Ae.visible=!1),Ke&&(Ke.visible=!1),Pa(),gt?.visagismo?.calculandoRosto.value&&Oo(null))}function tu(c,u=null){if(!Ae||!rt)return;const S=c[33],U=c[263],k=c[1];if(!S||!U||!k)return;const re=Vl(c,u).clone().multiply(Me),de=_r(S),Le=_r(U),be=Math.max(1e-6,Math.hypot(Le.x-de.x,Le.y-de.y));Zt.collecting&&(Zt.samples.push(be),Zt.samples.length>=Math.max(3,E.calibFrames|0)&&(Zt.ipd0Ndc=Nl(Zt.samples),Zt.collecting=!1,F||(b.value=E.initialDepthOffset),M||(P.value=E.initialScaleInIPD||E.targetWidthInIPD)));const We=Zt.ipd0Ndc||be,et=vv*(We/be),ot=gr(Ul(c),et),xt=kl(ot,b.value),bt=c[E.anchorUpperIdx]||c[9],Vt=c[E.anchorLowerIdx]||c[1],Ft=Math.max(0,Math.min(1,E.anchorBlendT)),Qt=(bt.z??0)*(1-Ft)+(Vt.z??0)*Ft,kt=gr(de,et),It=gr(Le,et),Nt=Math.max(1e-6,kt.distanceTo(It)),Pt=Nt/Yt*(Number(P.value)||1),jt=new Fa().setFromQuaternion(re,"YXZ");let wn=At.radToDeg(jt.y),ea=At.radToDeg(jt.x),Cn=At.radToDeg(jt.z);sn.value&&(wn=-wn,Cn=-Cn),nr=Cn,h.value=wn,w.value=ea,f.value=Og(Cn,0);const Zn=Kt&&!J.value;Zn&&eu(c);const Hn=Ue(E.rotGlobalGain,1),Tr=Me.clone().clone().slerp(re,Hn);let xu=De(E.yawRotGain,1),Mu=De(E.pitchGain,1),Tu=De(E.rollGain,1);const na=new Fa().setFromQuaternion(Tr,"YXZ");na.x*=Mu,na.y*=xu,na.z*=Tu,ir=At.radToDeg(na.z),Tr.setFromEuler(na),jl({pos:xt,quat:Tr,scale:Pt}),Ae.visible=!0;const Da=ne.value;if(Da){const qo=(k.x??.5)*Da.width,Au=(k.y??.5)*Da.height;A.value={x:Math.round(sn.value?Da.width-qo:qo),y:Math.round(Au)}}Pa();const bu=gt?.visagismo?!!gt.visagismo.marcadores.value:hr.value,zo=gt?.visagismo?!!gt.visagismo.proporcoes.value:mr.value,Xo=gt?.visagismo?!!gt.visagismo.molduraRosto.value:Do.value;bu&&zl(c),Zn&&zo&&!Xo&&Xl(c),Zn&&Xo&&!zo&&Kl(c),gt?.visagismo?.calculandoRosto.value&&Oo(c),vr(h.value||0,f.value||0),Zl(c,{dEst:et,ipdWorld:Nt,anchorZ:Qt,yawDeg:wn})}async function nu(c,u){ze=new sf,fe=new ha(ht(y.value),c/u,.01,1e3),fe.position.set(0,0,2),xe=new pg({canvas:Y.value,alpha:!0,antialias:!0,powerPreference:"high-performance"}),xe.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),xe.outputColorSpace=ao,xe.setSize(c,u,!1);const S=new cf(16777215,1);S.position.set(0,0,2),ze.add(S,new lf(16777215,.6)),Ae=new uf,Ae.visible=!1,ze.add(Ae),Bo(),$i(c,u)}function iu(){dr();const c=()=>{xe&&ze&&fe&&xe.render(ze,fe),qn=requestAnimationFrame(c)};qn=requestAnimationFrame(c)}function ya(c){if(!c)return da;let u=c;return/\.stl$/i.test(u)||(u=`/models3d/${u}.stl`),u.startsWith("/")||(u="/"+u),u}function au(c){return c?(c.split("/").pop()||"").replace(/\.stl$/i,""):""}function ru(c){const u=au(c);return Gu.get(u)||null}function La(c){return new df({color:new Rt(typeof c=="string"?c:c||"#000"),shininess:100,side:xn,depthTest:!0,depthWrite:!0})}async function Sr(c,u,{center:S=!1,preRotate:U=!0}={}){return new Promise((k,ee)=>{new hg().load(c,re=>{if(re.computeBoundingBox(),re.computeVertexNormals(),S){const be=new Ie;re.boundingBox.getCenter(be),re.translate(-be.x,-be.y,-be.z),re.computeBoundingBox()}const de=u||La(E.initialColor),Le=new Tn(re,de);if(U){const be=At.degToRad,We=m;Le.setRotationFromEuler(new Fa(be(We.x),be(We.y),be(We.z),"YXZ"))}k({mesh:Le,geo:re})},void 0,re=>ee(re))})}function di(c,{disposeMaterial:u=!1}={}){if(c)try{Ae?.remove(c),c.geometry?.dispose?.(),u&&c.material?.dispose?.()}catch{}}function Na(){Et++,dr(),di(ke),di(Ze),di(rt),di(Ke,{disposeMaterial:!0}),ke=null,Ze=null,rt=null,Ke=null,je=null,dt=null;try{lt?.dispose?.()}catch{}lt=null;try{xe?.dispose?.()}catch{}xe=null,ze=null,fe=null,Ae=null,he=!1}function Ho(c){c&&(c.position.copy(rt.position),c.quaternion.copy(rt.quaternion),c.renderOrder=10,c.visible=!!Ri.value)}async function Er(c){const u=++Et;di(ke),di(Ze),di(rt),ke=null,Ze=null,rt=null,mt.set(0,0,0),lt=lt||La(E.initialColor);const S=ya(c||da);N=S;const{mesh:U,geo:k}=await Sr(S,lt,{center:!1,preRotate:!0});if(u!==Et||!Ae)return;k.computeBoundingBox();const ee=new Ie;k.boundingBox.getCenter(ee),k.translate(-ee.x,-ee.y,-ee.z),k.computeBoundingBox(),mt.copy(ee);const re=new Ie;k.boundingBox.getSize(re),Yt=Math.max(1e-6,re.x),U.position.set(-(re.x*E.anchorFracX)+re.x*E.localOffXFrac,-(re.y*E.anchorFracY)+re.x*E.localOffYFrac,-(re.z*E.anchorFracZ)+re.x*E.localOffZFrac),U.renderOrder=10,U.visible=!!Ri.value,rt=U,Ae.add(rt);const de=ru(S);if(!de)return;const[{mesh:Le},{mesh:be}]=await Promise.all([Sr(de.left,lt,{center:!1,preRotate:!0}),Sr(de.right,lt,{center:!1,preRotate:!0})]);if(u!==Et||!Ae||!rt){Le.geometry.dispose(),be.geometry.dispose();return}Le.geometry.translate(-mt.x,-mt.y,-mt.z),be.geometry.translate(-mt.x,-mt.y,-mt.z),Ho(Le),Ho(be);const We=At.degToRad(Number(E.hastesOpenDeg)||0);if(We!==0){let ot=function(It,Nt){It.computeBoundingBox();const Pt=It.boundingBox,jt=It.attributes.position,ea=(Pt.max.x-Pt.min.x)*.04,Cn=Nt?Pt.max.x:Pt.min.x;let Zn=0,ta=0,Hn=0;for(let Pn=0;Pn<jt.count;Pn++)Math.abs(jt.getX(Pn)-Cn)<ea&&(Zn+=jt.getY(Pn),ta+=jt.getZ(Pn),Hn++);return new Ie(Cn,Hn>0?Zn/Hn:(Pt.min.y+Pt.max.y)/2,Hn>0?ta/Hn:(Pt.min.z+Pt.max.z)/2)};const et=new Ie(0,1,0).applyQuaternion(rt.quaternion),xt=ot(Le.geometry,de.leftMaxX??!0),bt=ot(be.geometry,de.rightMaxX??!1),Vt=xt.clone().applyQuaternion(Le.quaternion).add(Le.position),Ft=bt.clone().applyQuaternion(be.quaternion).add(be.position),Qt=new fi().setFromAxisAngle(et,-We),kt=new fi().setFromAxisAngle(et,We);Le.position.sub(Vt).applyQuaternion(Qt).add(Vt),Le.quaternion.premultiply(Qt),be.position.sub(Ft).applyQuaternion(kt).add(Ft),be.quaternion.premultiply(kt)}ke=Le,Ze=be,Ae.add(ke),Ae.add(Ze),vr(h.value||0,f.value||0)}async function ou(){if(!Ae)return;const c=N||ya(E.initialModel)||da;await Er(c)}let Qi;async function Ji(){return C||(z&&d?.active?!0:(C=(async()=>{const c=performance.now();le.track("app","ar_start_requested",{physicalMobile:i,physicalMobileReason:t.reason,ipadLike:t.isIPadLike,mobileBehavior:a,trackingMode:l.value}),ae();const u=N,S=lt?.color?`#${lt.color.getHexString()}`:"";Ai(),bi(),mn&&await mn,dr(),Qi?.disconnect?.(),window.removeEventListener("orientationchange",fn),window.removeEventListener("resize",fn),window.visualViewport?.removeEventListener("resize",fn),Ca(),Na(),He=0,Je=0,Jt=0,qt=[],Kt=!1,$n.reset(0),vn.stop(),sr();const U=await Ml();await xl(U);const k=Re.value;if(Sn||!k)return U.getTracks().forEach(et=>et.stop()),le.track("camera","startup_cancelled",{reason:Sn?"component_unmounted":"video_element_unavailable"},"warn"),!1;if(d=U,k.srcObject=U,await new Promise(et=>{const ot=()=>et();k.addEventListener("loadedmetadata",ot,{once:!0}),k.readyState>=1&&(k.removeEventListener("loadedmetadata",ot),et())}),await k.play(),await Cu(),Sn||Re.value!==k)return U.getTracks().forEach(et=>et.stop()),le.track("camera","startup_cancelled",{reason:"view_changed"},"warn"),!1;const ee=k.videoWidth,re=k.videoHeight;El(U),le.track("camera","video_ready",{width:ee,height:re,settings:v.value}),ml("camera_started"),Rl();const de=To();await nu(de.width,de.height),le.track("webgl","three_renderer_ready",{renderer:xe?.capabilities?{isWebGL2:xe.capabilities.isWebGL2,maxTextures:xe.capabilities.maxTextures,precision:xe.capabilities.precision}:{}}),$i(de.width,de.height),iu(),S&&(lt=La(S));const Le=u||(E.initialModel?ya(E.initialModel):da);Er(Le).catch(et=>(le.captureError("rendering","frame_model_load_failed",et,{mainPath:Le}),!1)),wi(),Qi=new ResizeObserver(()=>wi()),Qi.observe(document.documentElement),window.addEventListener("orientationchange",fn),window.addEventListener("resize",fn),window.visualViewport?.addEventListener("resize",fn),Mo(l.value),Zt.collecting=E.autoCalibrate,Zt.samples=[],Zt.ipd0Ndc=null,Ee=0;const be=lr().catch(async et=>(le.captureError("mediapipe","cached_landmarker_rejected",et),et?.workerInitializationFailed?null:(Ta=!0,lr({forceRecreate:!0,preferCpu:!0,allowWorker:!1})))),We=be.then(()=>wt?_n?gl("camera_started"):_l("camera_started"):Je).catch(et=>(le.captureError("camera","orientation_probe_unexpected_failure",et),Je));return await Promise.all([We,be]),z=!0,Tt.confirm(qe?.key||"",performance.now()),bi(),No(),le.track("tracking","tracking_started",{inputWidth:jn,inputHeight:On,executionContext:_n?"worker":"main_thread",startupDurationMs:Number((performance.now()-c).toFixed(1)),callback:typeof Re.value?.requestVideoFrameCallback=="function"?"requestVideoFrameCallback":"requestAnimationFrame"}),fn("camera_started"),!0})().catch(c=>(z=!1,Gn(!1),Ai(),bi(),Ca(),Na(),console.error("[VideoRA] Falha ao iniciar câmera:",c),le.captureError("app","ar_start_failed",c),!1)).finally(()=>{C=null}),C))}function su(c){const u=c.faceLandmarks?.[0];if(!u){if(!Kt){const U=vn.observeNoFace({processedFrames:En,now:performance.now()});if(U.fallback){wo(U,"orientation_bootstrap_no_face_timeout"),Go();return}if(U.changed){Mi(U,"orientation_bootstrap_no_face");return}}Xi||(Xi=performance.now()),performance.now()-Xi>=1e4&&(le.track("tracking","face_not_detected_for_10s",{processedFrames:En,latencyMs:Number(D.value.toFixed(2))},"warn"),Xi=performance.now()),Go();return}if(!Kt){const U=vn.observeFace({processedFrames:En,now:performance.now()});if(U.fallback){wo(U,"orientation_bootstrap_face_timeout");return}if(U.changed){Mi(U,"orientation_bootstrap_face_unconfirmed");return}}if(!cu(u)){if(!Kt){Ae&&(Ae.visible=!1),Ke&&(Ke.visible=!1),Pa();return}mo+=1,Xi=0,vo||(vo=!0,le.track("tracking","first_face_detected",{processedFrames:En,latencyMs:Number(D.value.toFixed(2)),points:u.length})),Ee=0,tu(u,c.facialTransformationMatrixes?.[0]||null)}}function cu(c){const u=Hg(c,Jt),S=no(u);if(!Number.isFinite(S))return!1;const U=uc(u),k=dc({calculatedRotation:U,eyeLineAngleDeg:S,activeRotation:Kt?Je:null});if(k===null)return!1;const ee=Ga(k,sn.value);if(Kt){const be=$n.observe(ee,performance.now()),We={eyeLineAngleDeg:Number(S.toFixed(2)),rawObservedRotation:k,previewMirrored:sn.value,previousRotation:He,candidateRotation:be.candidateRotation??ee,sampleCount:be.sampleCount||0,windowSamples:be.windowSamples||0,stableMs:Number((be.stableMs||0).toFixed(1)),confidence:Number((be.confidence||0).toFixed(3)),requestedOrientation:qe?.key||"",streamWidth:v.value.width||0,streamHeight:v.value.height||0,screenType:window.screen?.orientation?.type||""};if(be.rejected&&(Gn(!1),le.track("camera","content_orientation_candidate_rejected",{...We,candidateRotation:be.rejected.candidateRotation,sampleCount:be.rejected.sampleCount,windowSamples:be.rejected.windowSamples,stableMs:Number(be.rejected.stableMs.toFixed(1)),confidence:Number(be.rejected.confidence.toFixed(3))},"info")),be.candidateStarted&&(Gn(!0),le.track("camera","content_orientation_candidate_detected",We,"info")),be.changed){Gn(!1),on=null;const et=He,ot=Je;Je=k,He=be.activeRotation,le.track("camera","content_orientation_recalibrated",{...We,previousRawRotation:ot,rawCorrectionDeg:Je,previousRotation:et,correctionDeg:He},"warn");const xt=wa("content_orientation_recalibrated");return queueMicrotask(()=>{Po("content_orientation_recalibrated")}),Ao(Je,Re.value?.videoWidth||0,Re.value?.videoHeight||0),ui("camera_content_recalibrated"),xt}return!1}if(qt.push(k),qt.length<10)return!1;qt=qt.slice(-12);const re=Fg(qt,{minimumSamples:10,requiredRatio:.9});if(re===null)return!1;const de=Je;Je=re,He=Ga(Je,sn.value),Kt=!0,$n.reset(He,performance.now()),vl(),le.track("camera","content_orientation_resolved",{eyeLineAngleDeg:Number(S.toFixed(2)),sampleCount:qt.length,rawCorrectionDeg:Je,previewMirrored:sn.value,correctionDeg:He,requestedOrientation:qe?.key||"",streamWidth:v.value.width||0,streamHeight:v.value.height||0,screenType:window.screen?.orientation?.type||""},He?"warn":"info");const Le=wa("content_orientation_resolved");return ui("camera_content_resolved"),Le||de!==Je}function wi(){const c=Number(ct.value?.dataset?.nw||0),u=Number(ct.value?.dataset?.nh||0);if(!c||!u)return;const S=window.innerWidth,U=window.innerHeight,k=Math.max(S/c,U/u);ct.value.style.transform=`translate(-50%, -50%) scale(${k})`}function lu(){Je=0,He=0,qt=[],Kt=!1,on=null,Gn(!1),$n.reset(0),vn.stop(),wa("content_orientation_reset"),ui("camera_content_reset")}function uu(c="manual"){Kt&&($n.reset(He,performance.now()),le.track("camera","content_orientation_watchdog_rearmed",{reason:c,rawCorrectionDeg:Je,correctionDeg:He,requestedOrientation:qe?.key||"",screenType:window.screen?.orientation?.type||"",...en()}))}function xr(c="viewport_changed",u=500){Ut&&window.clearTimeout(Ut),Ut=window.setTimeout(()=>{Ut=0,du(c)},u)}async function du(c){if(Sn||document.visibilityState!=="visible")return;const u=en(),S=Ra(),U=Tt.observe({key:S.key,width:u.innerWidth,height:u.innerHeight,now:performance.now()});if(U.pending){xr("viewport_stability_pending",250);return}if(!(Rn||!z)){if(!U.confirmed||S.key===qe?.key){wi();return}Rn=!0,Tt.confirm(S.key,performance.now()),lu(),le.track("camera","orientation_restart_started",{reason:c,previous:qe?.key||"",current:S.key,stableMs:U.stableMs,stabilitySamples:U.samples,...u});try{await C,z=!1,C=null;const k=await Ji();le.track("camera","orientation_restart_completed",{orientation:qe?.key||"",restarted:!!k,...en()})}catch(k){le.captureError("camera","orientation_restart_failed",k),Tt.reset(qe?.key||"")}finally{Rn=!1}}}function fn(c){wi();const u=typeof c=="string"?c:c?.type||"viewport_changed",S=Ra();(S.key!==qe?.key||u==="orientationchange"||u==="camera_started")&&le.track("camera","screen_orientation_changed",{reason:u,previous:qe?.key||"",current:S.key,...en()}),ui(u),xr(u)}function fu(){return!Ki||!Aa?{ready:!1,status:si?"processando":"aguardando",stableFrames:ci,requiredStableFrames:Sc}:{ready:!0,image:Aa,details:Ki}}function pu(){sr(),le.track("analysis","face_shape_report_reset")}function Ci(c,u={},S="info"){le.track("analysis",c,u,S)}function hu(){return sr(),le.track("analysis","face_shape_reanalysis_requested"),!0}async function mu(c){try{const u=c?ya(c):da;await Er(u),Zt.collecting=E.autoCalibrate,Zt.samples=[],Zt.ipd0Ndc=null}catch{}}function _u(c){const u=new Rt(typeof c=="string"?c:c||"#000");lt||(lt=La(c)),lt.color.copy(u),lt.needsUpdate=!0,[rt,ke,Ze].forEach(S=>{S?.material?.color&&S.material.color.copy(u)})}function Vo(){if(!ze||!fe||!xe)return null;Ti(),xe.render(ze,fe);const c=Be.value?.width||1280,u=Be.value?.height||720,S=document.createElement("canvas");S.width=c,S.height=u;const U=S.getContext("2d");return sn.value&&(U.translate(c,0),U.scale(-1,1)),U.drawImage(Be.value,0,0,c,u),U.drawImage(Y.value,0,0,c,u),U.drawImage(ne.value,0,0,c,u),S.toDataURL("image/png")}function gu(){if(!Be.value)return null;Ti();const c=Be.value.width||1280,u=Be.value.height||720,S=document.createElement("canvas");S.width=c,S.height=u;const U=S.getContext("2d");return sn.value&&(U.translate(c,0),U.scale(-1,1)),U.drawImage(Be.value,0,0,c,u),S.toDataURL("image/jpeg",.92)}async function vu(){try{await C}catch{}z=!1,C=null,Ai(),bi(),Qi?.disconnect?.(),window.removeEventListener("orientationchange",fn),window.removeEventListener("resize",fn),window.visualViewport?.removeEventListener("resize",fn),Ca(),Na(),le.track("lifecycle","ar_suspended_for_try_on")}async function Su(){return Sn||z?z:(le.track("lifecycle","ar_resuming_after_try_on"),C=null,Ji())}function ko(c){return F=!0,b.value=Number(c)||0,b.value}function Mr(c){return M=!0,P.value=Number(c)||1,gt?.visagismo?.armacaoEscala&&(gt.visagismo.armacaoEscala.value=P.value),P.value}function Eu(c){const u=Number(P.value)||1;return Mr(At.clamp(u+(Number(c)||0),.9,2.8))}function Wo(c){return y.value=ht(c),$i(),y.value}return Pu(()=>{le.start({appVersion:gt?.app?.versao?.value||"",route:gt?.app?.rota?.value||"visagismo"}),gt.app.rota.value==="visagismo"&&cr().catch(c=>{Ci("face_segmenter_preload_failed",{motivo:c.name},"warn")}),Lt=c=>{String(c?.message||"").includes("ResizeObserver loop completed")||le.captureError("javascript","window_error",c?.error||c?.message||"Erro global",{arquivo:c?.filename||"",linha:c?.lineno||0,coluna:c?.colno||0})},_t=c=>{le.captureError("javascript","unhandled_rejection",c?.reason||"Promise rejeitada")},pt=()=>{le.track("lifecycle","visibility_changed",{state:document.visibilityState}),document.visibilityState==="visible"?(uu("visibility_restored"),Tt.reset(qe?.key||""),xr("visibility_restored",300)):Ut&&(window.clearTimeout(Ut),Ut=0)},Bt=()=>le.track("network","online"),Ce=()=>le.track("network","offline",{},"warn"),Ht=c=>{c.preventDefault?.(),le.track("webgl","context_lost",{},"error"),le.flush({keepalive:!0})},nt=()=>le.track("webgl","context_restored"),window.addEventListener("error",Lt),window.addEventListener("unhandledrejection",_t),document.addEventListener("visibilitychange",pt),window.addEventListener("online",Bt),window.addEventListener("offline",Ce),Xt=c=>{const u=performance.now();oi={alpha:Number.isFinite(c?.alpha)?Number(c.alpha.toFixed(2)):null,beta:Number.isFinite(c?.beta)?Number(c.beta.toFixed(2)):null,gamma:Number.isFinite(c?.gamma)?Number(c.gamma.toFixed(2)):null,absolute:!!c?.absolute},lo=u,Math.abs(oi.gamma||0)>=45?(Number.isFinite(Vi)||(Vi=u),ki=Number.NEGATIVE_INFINITY):Math.abs(oi.gamma||0)<=30?(Vi=Number.NEGATIVE_INFINITY,Number.isFinite(ki)||(ki=u)):(Vi=Number.NEGATIVE_INFINITY,ki=Number.NEGATIVE_INFINITY),ui("device_orientation"),u-ki>=800&&hl("device_returned_portrait"),u-uo>=1e4&&(uo=u,le.track("sensor","device_orientation_sample",{...oi,rawContentRotationDeg:Je,displayContentRotationDeg:He,gateVisible:O.value,...en()}))},window.addEventListener("deviceorientation",Xt,{passive:!0}),Y.value?.addEventListener("webglcontextlost",Ht),Y.value?.addEventListener("webglcontextrestored",nt),ye=async()=>{le.track("camera","camera_change_requested");try{await C}catch{}z=!1,C=null,await Ji()},window.addEventListener("cameraAlterada",ye),at=yu({videoEl:()=>Re.value,estaAtivo:()=>z&&!!Re.value?.srcObject,reiniciar:async()=>{try{await C}catch{}z=!1,C=null,await Ji()},delayMs:450})}),Lu(()=>{Sn=!0,window.removeEventListener("error",Lt),window.removeEventListener("unhandledrejection",_t),document.removeEventListener("visibilitychange",pt),window.removeEventListener("online",Bt),window.removeEventListener("offline",Ce),Xt&&(window.removeEventListener("deviceorientation",Xt),Xt=null),Y.value?.removeEventListener("webglcontextlost",Ht),Y.value?.removeEventListener("webglcontextrestored",nt),ye&&(window.removeEventListener("cameraAlterada",ye),ye=null),at&&(at(),at=null),z=!1,Ai(),bi(),Qi?.disconnect?.(),window.removeEventListener("orientationchange",fn),window.removeEventListener("resize",fn),window.visualViewport?.removeEventListener("resize",fn),Ut&&(window.clearTimeout(Ut),Ut=0),Gn(!1),Ca(),Na(),wt=null,_n=!1,Tl(),an=null,le.stop("component_unmounted")}),(c,u)=>(Pi(),aa("div",{id:"AR3D",ref_key:"root",ref:Ve},[ut("div",{class:Nu(["present",{mirror:sn.value,"present--orientation-adjusting":J.value}])},[ut("div",{ref_key:"stage",ref:ct,class:"stage"},[ut("video",{ref_key:"videoEl",ref:Re,autoplay:"",playsinline:"",muted:"",class:"camera-source"},null,512),ut("canvas",{ref_key:"canvasFrame",ref:Be,class:"layer"},null,512),ut("canvas",{ref_key:"canvas3d",ref:Y,class:"layer"},null,512),ut("canvas",{ref_key:"canvasLandmarks",ref:ne,class:"layer hud"},null,512)],512)],2),Ia(Ko,{name:"orientation-gate-fade"},{default:Yo(()=>[O.value?(Pi(),aa("div",Kg,[ut("div",jg,[Ia(Du,{name:"screen_rotation",class:"orientation-gate__icon"}),u[7]||(u[7]=ut("div",{class:"orientation-gate__title"},"Ative a rotação automática",-1)),u[8]||(u[8]=ut("div",{class:"orientation-gate__text"}," O aparelho está deitado, mas a tela continua na vertical. Ative a rotação automática para usar o Optiface em modo horizontal. ",-1)),ie.value?(Pi(),Iu(Uu,{key:0,onClick:u[0]||(u[0]=S=>xo("orientation_gate_button")),loading:K.value,label:"USAR EM HORIZONTAL",color:"primary",rounded:"",unelevated:"","no-caps":""},null,8,["loading"])):ra("",!0),$.value?(Pi(),aa("div",$g,Ot($.value),1)):ra("",!0)])])):ra("",!0)]),_:1}),Ia(Ko,{name:"orientation-gate-fade"},{default:Yo(()=>[J.value&&!O.value?(Pi(),aa("div",Zg,[Ia(Fu,{color:"primary",size:"28px"}),u[9]||(u[9]=ut("span",null,"Ajustando a câmera…",-1))])):ra("",!0)]),_:1}),Ou(gt).app.metricas.value?(Pi(),aa("div",Qg,[ut("label",null,[u[10]||(u[10]=br("Profundidade ",-1)),Ar(ut("input",{type:"range",min:"-0.50",max:"0.50",step:"0.001","onUpdate:modelValue":u[1]||(u[1]=S=>b.value=S),onInput:u[2]||(u[2]=S=>ko(b.value))},null,544),[[Rr,b.value,void 0,{number:!0}]]),ut("b",null,Ot(b.value.toFixed(3)),1)]),ut("label",null,[u[11]||(u[11]=br("Tamanho ",-1)),Ar(ut("input",{type:"range",min:"0.90",max:"2.80",step:"0.01","onUpdate:modelValue":u[3]||(u[3]=S=>P.value=S),onInput:u[4]||(u[4]=S=>Mr(P.value))},null,544),[[Rr,P.value,void 0,{number:!0}]]),ut("b",null,Ot(P.value.toFixed(2))+"×",1)]),ut("label",null,[u[12]||(u[12]=br("FOV ",-1)),Ar(ut("input",{type:"range",min:"35",max:"95",step:"0.1","onUpdate:modelValue":u[5]||(u[5]=S=>y.value=S),onInput:u[6]||(u[6]=S=>Wo(y.value))},null,544),[[Rr,y.value,void 0,{number:!0}]]),ut("b",null,Ot(y.value.toFixed(1))+"°",1)]),ut("div",Jg,[ut("span",null,"Centro do nariz: X "+Ot(A.value.x)+" px · Y "+Ot(A.value.y)+" px",1),ut("span",null,"Inclinação (rosto deitado): "+Ot(f.value.toFixed(1))+"°",1),ut("span",null,"Cabeça virada (esq/dir): "+Ot(h.value.toFixed(1))+"°",1),ut("span",null,"Cabeça up/down (esq/dir): "+Ot(w.value.toFixed(1))+"°",1),ut("span",null,"Tipo de rosto: "+Ot(ce.value),1),ut("span",null,"Predição: "+Ot(Ye.value),1),ut("span",null,"Tracking: "+Ot(l.value)+" · "+Ot(D.value.toFixed(1))+" ms",1),ut("span",null,"Cam: "+Ot(v.value.width||0)+"x"+Ot(v.value.height||0)+" · "+Ot(v.value.frameRate?v.value.frameRate.toFixed(0):"0")+" fps · "+Ot(v.value.facingMode||"unknown"),1),ut("span",null,"Input: "+Ot(I.value.width||0)+"x"+Ot(I.value.height||0)+" · aspect "+Ot(v.value.aspectRatio?v.value.aspectRatio.toFixed(3):"--"),1)]),ut("button",{class:"btn",onClick:Io},"Marcadores"),ut("button",{class:"btn",onClick:Uo},"Proporções"),ut("button",{class:"btn",onClick:Il}," Tracking "+Ot(l.value==="high"?"HQ":"Normal"),1),ut("button",{class:"btn",onClick:Vo},"📸")])):ra("",!0)],512))}},Rv=Ru(Sv,[["__scopeId","data-v-fb2f2be1"]]);export{Rv as V,bg as n};
