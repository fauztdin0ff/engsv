(function () {
   'use strict';
   if (window.EngsvGlobe) { document.querySelectorAll(".geography").forEach(window.EngsvGlobe.mount); return; }
   /*!
   COBE shaders and map.
   MIT License
   
   Copyright (c) 2021 Shu Ding
   
   Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights
   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   copies of the Software, and to permit persons to whom the Software is
   furnished to do so, subject to the following conditions:
   
   The above copyright notice and this permission notice shall be included in all
   copies or substantial portions of the Software.
   
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   SOFTWARE.
   
   */
   /* Original ENGSV globe shaders and map, preserved byte for byte. */
   const ENGSV_GLOBE_VISUALS = { "worldVertex": "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}", "worldFragment": "precision highp float;uniform vec2 t,v,s;uniform vec3 F,w;uniform vec4 n;uniform float k,x,y;uniform sampler2D z;float u;mat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}vec3 B(vec3 c,out float G){c=c.xzy;float q=max(2.,floor(log2(2.236068*k*3.141593*(1.-c.z*c.z))*.72021));vec2 g=floor(pow(1.618034,q)/2.236068*vec2(1,1.618034)+.5),d=fract((g+1.)*.618034)*6.283185-3.883222,e=-2.*g,f=vec2(atan(c.y,c.x),c.z-1.),r=floor(vec2(e.y*f.x-d.y*(f.y*k+1.),-e.x*f.x+d.x*(f.y*k+1.))/(d.x*e.y-e.x*d.y));float o=3.141593;vec3 C;for(float h=0.;h<4.;h+=1.){vec2 D=vec2(mod(h,2.),floor(h*.5));float j=dot(g,r+D);if(j>k)continue;float a=j,b=0.;a>=16384.?(a-=16384.,b+=.868872):0.,a>=8192.?(a-=8192.,b+=.934436):0.,a>=4096.?(a-=4096.,b+=.467218):0.,a>=2048.?(a-=2048.,b+=.733609):0.,a>=1024.?(a-=1024.,b+=.866804):0.,a>=512.?(a-=512.,b+=.433402):0.,a>=256.?(a-=256.,b+=.216701):0.,a>=128.?(a-=128.,b+=.108351):0.,a>=64.?(a-=64.,b+=.554175):0.,a>=32.?(a-=32.,b+=.777088):0.,a>=16.?(a-=16.,b+=.888544):0.,a>=8.?(a-=8.,b+=.944272):0.,a>=4.?(a-=4.,b+=.472136):0.,a>=2.?(a-=2.,b+=.236068):0.,a>=1.?(a-=1.,b+=.618034):0.;float l=fract(b)*6.283185,i=1.-2.*j*u,m=sqrt(1.-i*i);vec3 p=vec3(cos(l)*m,sin(l)*m,i);float E=length(c-p);if(E<o)o=E,C=p;}G=o;return C.xzy;}void main(){u=1./k;vec2 c=1./t,b=(gl_FragCoord.xy*c*2.-1.)/x-v*vec2(1,-1)*c;b.x*=t.x*c.y;float a=dot(b,b),f=0.;vec4 l=vec4(0);if(a<=.64){float g;vec4 m=vec4(0);vec3 h=normalize(vec3(b,sqrt(.64-a)));mat3 o=A(s.y,s.x);float i=h.z;vec3 d=B(h*o,g);float j=asin(d.y),e=acos(-d.x/cos(j));e=d.z<0.?-e:e;float p=max(texture2D(z,vec2(e*.5/3.141593,-(j/3.141593+.5))).x,y),q=p*smoothstep(8e-3,0.,g)*pow(i,n.y)*n.x;m+=vec4(F*(mix((1.-q)*pow(i,.4),q,n.z)+.1)+pow(1.-i,4.)*w,1),l+=m*(1.+n.w)*.5,f=(1.-a)*(1.-a)*smoothstep(0.,1.,.2/(a-.64));}else{float r=sqrt(.2/(a-.64));f=smoothstep(.5,1.,r/(r+1.));}gl_FragColor=l+vec4(f*w,f);}", "markerVertex": "varying vec2 m;varying vec3 g;varying float h;attribute vec2 n;attribute vec3 p,w;attribute float q,x;uniform vec2 b,r;uniform float i,j,k,s;void main(){float c=cos(j),d=sin(j),e=cos(i),f=sin(i);vec3 a=p*(.8+s),l=vec3(e*a.x+f*a.z,f*d*a.x+c*a.y-e*d*a.z,-f*c*a.x+d*a.y+e*c*a.z);if(l.z<0.&&length(l.xy)<.8){gl_Position=vec4(2,2,0,1);return;}float t=b.y/b.x;vec2 y=(l.xy+n*q*2.)*vec2(t,1)*k+r*vec2(1,-1)*k/b;gl_Position=vec4(y,0,1),m=n,g=w,h=x;}", "markerFragment": "precision highp float;varying vec2 m;varying vec3 g;varying float h;uniform vec3 v;void main(){if(length(m)>.25)discard;vec3 a=h>.5?g:v;gl_FragColor=vec4(a,1);}", "map": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAECklEQVR42u3VsW4jRRzH8d94gzfF4Q0VQaC4vBLTRTp0mze4ggfAPAE5XQEFsGNAVIjwBrmW7h7gJE+giKjyABTZE4g06LKJETdRJvtD65kdz6yduKABiW+TVfzRf2bXYxtcE/59YJCz6YdbgQF6ACSRrwYKYImmh5PbwOewlV3wlQNbAN6SEExjUOO+BU0aCSnxReHABUlK4YFQeJeUT3da8IIkZ6NGoSnFY5KsMoVzMKfECUnqxgPYRArarmUCndHwzIEaQEpg5xVdBXROl8mpAQx5dUgPiHoYAAkg5w3JABR06byGAVgcRGAz5bznj6phBQNRFwyqgdxebH6gshJAesWoFhgYpApAFoG8BIZ/fEhSox5jDjQXmV0Ar5XJfAIrALi3URVs09gHIL4XJCkLC5LH9JWiArABFCSrQjdgkBzRJ0WJeUOSNyQAfJJwUSWUBRlJQ8oGHATACGlBynnzy2kEYLNjrxouigD8BZcgOeVPqh12RtufaCN5wCPVDpvQ9lsIrqndsJtDcWqBCpf4hWN7OdWHBw58FwIaNOU/n1TpMW2DFaD48cmr4185T8NHkpUFX749pQPVdgRKC/DGoQPVeAEKv+WHvY8OOWNTPRp5kHuwSf8wzXtVBKR7YwEH9H3lQUaypUfSATOALyVNu5vZJW31Bnx98nkLfDUWJaz6ixvm+RIQRdl3kmRxxiaDoGnZW4CpPfkaQadlcPim1xOSvETQo7Lv75enVAXJ3xGUlony4KQBBWUM1NiDc6qhyS8RgQs18OCMMtPDaAUIyg0PZkRWDqs+wnKJBTDI1Js6BolegOsKmUxNDBAAKqQyMQmidhegBlLZ+wwKYdv5M/8x1khkb1cgKqP2H+MKyV5vS+whrE8DQDgAlUAoRBX056EElJCjJVACeJBZgNfVp+iCCm4RBWCgKsRxASSA9KgDhDtCiTuMyfHsKXzhC6wNAIjjWb8LKAOA2ctk3FmCOlgKFy8f1N0JJtgsxinYnVAHt4t3gPzZXSCTyCWCQmBT91QE3B5yarSN40dNHYPka4TlDhTUI8zLvl0JSL3vZn6DsCFZOeB2yROEpR68sECQQA++xIGCR2X7DwlEoLRgUrZrqlUg50S1uy43YqDcN6UFBVkhAjWiCV2Q0jgQPdplMKxvBXodcOfAwJYvgdL+1etA1YJJfBcZlQV7sO1i2gHoNiyxtQ5sBsCgWyoxCHiFFd2L5nUTCqMAqGUgsQ9f5kCcCiZgRYkMgMTd5WsB1rTzj0Em14BE4r+QxN1lCEsVur2PoF5Wbg8RJXR4djgvBgauhLywoEZQrt1KKRdVS4CdlJ8qafyP+9KIj/nE/d7kKwH9jgS72e9DV+kvfTWgct4ZyP8Byb8BPG7MaaIIkAQAAAAASUVORK5CYII=" };
   const ENGSV_GLOBE_LOGO = "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 26 24\">\n      <path d=\"M21.8136 4.21465H12.1547C11.5122 4.21465 10.8951 4.47152 10.4402 4.92832L4.74777 10.6406C4.0002 11.3909 4.0002 12.6096 4.74777 13.3594L10.4402 19.0717C10.8957 19.5285 11.5122 19.7854 12.1547 19.7854H21.8136L26 24H12.1542C10.4033 24 8.72401 23.3014 7.48403 22.0571L1.79156 16.3448C-0.597187 13.9475 -0.597187 10.0525 1.79156 7.65517L7.48403 1.94285C8.72401 0.698566 10.4039 0 12.1542 0H26L21.8136 4.21465Z\" fill=\"currentColor\" />\n<path d=\"M21.3974 13.9585H9.39422V9.87524H21.3974V13.9585Z\" fill=\"currentColor\" />\n   </svg>";
   /* Same surface, Fibonacci samples, falloff and map as the original shader. */
   const ENGSV_GLOBE_FAST = { "baseFragment": "precision highp float;uniform vec2 t,v,s;uniform vec3 F,w;uniform vec4 n;uniform float k,x,y;uniform sampler2D z;mat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}void main(){vec2 c=1./t,b=(gl_FragCoord.xy*c*2.-1.)/x-v*vec2(1,-1)*c;b.x*=t.x*c.y;float a=dot(b,b),f=0.;vec4 l=vec4(0);if(a<=.64){float g;vec4 m=vec4(0);vec3 h=normalize(vec3(b,sqrt(.64-a)));mat3 o=A(s.y,s.x);float i=h.z;float q=0.;m+=vec4(F*(mix((1.-q)*pow(i,.4),q,n.z)+.1)+pow(1.-i,4.)*w,1),l+=m*(1.+n.w)*.5,f=(1.-a)*(1.-a)*smoothstep(0.,1.,.2/(a-.64));}else{float r=sqrt(.2/(a-.64));f=smoothstep(.5,1.,r/(r+1.));}gl_FragColor=l+vec4(f*w,f);}", "pointFragment": "precision highp float;uniform vec2 t,v,s;uniform vec3 F,w;uniform vec4 n;uniform float k,x,y;uniform sampler2D z;mat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}varying vec3 sampleWorld;varying float sampleLand;void main(){vec2 c=1./t,b=(gl_FragCoord.xy*c*2.-1.)/x-v*vec2(1,-1)*c;b.x*=t.x*c.y;float a=dot(b,b),f=0.;vec4 l=vec4(0);if(a<=.64){float g;vec4 m=vec4(0);vec3 h=normalize(vec3(b,sqrt(.64-a)));mat3 o=A(s.y,s.x);float i=h.z;vec3 d=sampleWorld;g=length(h*o-d);if(g>=8e-3)discard;float p=sampleLand,q=p*smoothstep(8e-3,0.,g)*pow(i,n.y)*n.x;m+=vec4(F*(mix((1.-q)*pow(i,.4),q,n.z)+.1)+pow(1.-i,4.)*w,1),l+=m*(1.+n.w)*.5,f=(1.-a)*(1.-a)*smoothstep(0.,1.,.2/(a-.64));}else{discard;}gl_FragColor=l+vec4(f*w,f);}", "pointVertex": "precision highp float;\nattribute vec2 a;uniform vec2 t,s;\nvarying vec3 sampleWorld;varying float sampleLand;\nmat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}attribute vec4 point;void main(){vec4 data=point;\nsampleWorld=data.xyz;sampleLand=data.w;\nvec3 camera=A(s.y,s.x)*data.xyz;\nif(data.w<.5||camera.z<-.008){gl_Position=vec4(2.,2.,0.,1.);return;}\nvec2 centre=camera.xy*.8;\ncentre.x*=t.y/t.x;\nvec2 extent=vec2(.0064*t.y/t.x,.0064)+2./t;\ngl_Position=vec4(centre+a*extent,0.,1.);\n}", "pointVertexWebGL1": "precision highp float;\nattribute vec2 a;uniform vec2 t,s;\nvarying vec3 sampleWorld;varying float sampleLand;\nmat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}attribute float index;uniform sampler2D z;vec4 sampleAt(float j){float u=1./6000.;float a=j,b=0.;a>=16384.?(a-=16384.,b+=.868872):0.,a>=8192.?(a-=8192.,b+=.934436):0.,a>=4096.?(a-=4096.,b+=.467218):0.,a>=2048.?(a-=2048.,b+=.733609):0.,a>=1024.?(a-=1024.,b+=.866804):0.,a>=512.?(a-=512.,b+=.433402):0.,a>=256.?(a-=256.,b+=.216701):0.,a>=128.?(a-=128.,b+=.108351):0.,a>=64.?(a-=64.,b+=.554175):0.,a>=32.?(a-=32.,b+=.777088):0.,a>=16.?(a-=16.,b+=.888544):0.,a>=8.?(a-=8.,b+=.944272):0.,a>=4.?(a-=4.,b+=.472136):0.,a>=2.?(a-=2.,b+=.236068):0.,a>=1.?(a-=1.,b+=.618034):0.;float l=fract(b)*6.283185,i=1.-2.*j*u,m=sqrt(1.-i*i);vec3 p=vec3(cos(l)*m,sin(l)*m,i);\nvec3 d=p.xzy;\nfloat latitude=asin(d.y),longitude=acos(-d.x/cos(latitude));\nlongitude=d.z<0.?-longitude:longitude;\nfloat land=texture2D(z,vec2(longitude*.5/3.141593,-(latitude/3.141593+.5))).x;\nreturn vec4(d,land);}\nvoid main(){vec4 data=sampleAt(index);\nsampleWorld=data.xyz;sampleLand=data.w;\nvec3 camera=A(s.y,s.x)*data.xyz;\nif(data.w<.5||camera.z<-.008){gl_Position=vec4(2.,2.,0.,1.);return;}\nvec2 centre=camera.xy*.8;\ncentre.x*=t.y/t.x;\nvec2 extent=vec2(.0064*t.y/t.x,.0064)+2./t;\ngl_Position=vec4(centre+a*extent,0.,1.);\n}", "precomputeVertex": "#version 300 es\nprecision highp float;in float index;out vec4 sampleData;uniform sampler2D z;vec4 sampleAt(float j){float u=1./6000.;float a=j,b=0.;a>=16384.?(a-=16384.,b+=.868872):0.,a>=8192.?(a-=8192.,b+=.934436):0.,a>=4096.?(a-=4096.,b+=.467218):0.,a>=2048.?(a-=2048.,b+=.733609):0.,a>=1024.?(a-=1024.,b+=.866804):0.,a>=512.?(a-=512.,b+=.433402):0.,a>=256.?(a-=256.,b+=.216701):0.,a>=128.?(a-=128.,b+=.108351):0.,a>=64.?(a-=64.,b+=.554175):0.,a>=32.?(a-=32.,b+=.777088):0.,a>=16.?(a-=16.,b+=.888544):0.,a>=8.?(a-=8.,b+=.944272):0.,a>=4.?(a-=4.,b+=.472136):0.,a>=2.?(a-=2.,b+=.236068):0.,a>=1.?(a-=1.,b+=.618034):0.;float l=fract(b)*6.283185,i=1.-2.*j*u,m=sqrt(1.-i*i);vec3 p=vec3(cos(l)*m,sin(l)*m,i);\nvec3 d=p.xzy;\nfloat latitude=asin(d.y),longitude=acos(-d.x/cos(latitude));\nlongitude=d.z<0.?-longitude:longitude;\nfloat land=texture(z,vec2(longitude*.5/3.141593,-(latitude/3.141593+.5))).x;\nreturn vec4(d,land);}\nvoid main(){sampleData=sampleAt(index);gl_Position=vec4(0.,0.,0.,1.);gl_PointSize=1.;}", "precomputeFragment": "#version 300 es\nprecision highp float;out vec4 colour;void main(){colour=vec4(0.);}", "blitFragment": "precision highp float;uniform vec2 t;uniform sampler2D cache;void main(){gl_FragColor=texture2D(cache,gl_FragCoord.xy/t);}" };
   /* The original point map, drawn as small spherical caps rather than running
      the inverse Fibonacci lookup over the entire framebuffer on every frame. */
   const createGlobeRenderer = (function () {
      'use strict';
      const SAMPLE_COUNT = 6001; // Original shader includes j = 0 through j = 6000.
      const ANGLE = 0.2;

      return function create(canvas, countries, onReady, fallback) {
         const attributes = { alpha: true, stencil: false, antialias: false, depth: false, preserveDrawingBuffer: false };
         let gl = canvas.getContext('webgl2', attributes);
         const webgl2 = Boolean(gl);
         if (!gl) gl = canvas.getContext('webgl', attributes);
         if (!gl) return fallback(canvas, countries, onReady);
         const instanceExtension = webgl2 ? null : gl.getExtension('ANGLE_instanced_arrays');
         const vaoExtension = webgl2 ? null : gl.getExtension('OES_vertex_array_object');
         // Feature detection keeps the reference path for older WebGL 1 devices.
         if ((!webgl2 && !instanceExtension) || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 1) {
            return fallback(canvas, countries, onReady);
         }

         const programs = [], shaders = [], buffers = [], textures = [], framebuffers = [], vaos = [];
         let feedback = null;
         let disposed = false, ready = false, size = 0;
         const createVao = webgl2 ? () => gl.createVertexArray() : vaoExtension ? () => vaoExtension.createVertexArrayOES() : null;
         const bindVao = webgl2 ? vao => gl.bindVertexArray(vao) : vaoExtension ? vao => vaoExtension.bindVertexArrayOES(vao) : null;
         const setDivisor = webgl2 ? (index, step) => gl.vertexAttribDivisor(index, step) : (index, step) => instanceExtension.vertexAttribDivisorANGLE(index, step);
         const drawInstances = webgl2 ? count => gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, count) : count => instanceExtension.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, count);

         function compile(type, source) {
            const shader = gl.createShader(type);
            shaders.push(shader);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            return shader;
         }

         function program(vertex, fragment, bindings, outputs) {
            const prog = gl.createProgram();
            programs.push(prog);
            gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertex));
            gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragment));
            Object.keys(bindings).forEach(name => gl.bindAttribLocation(prog, bindings[name], name));
            if (outputs) gl.transformFeedbackVaryings(prog, outputs, gl.INTERLEAVED_ATTRIBS);
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || 'Globe program failed');
            return prog;
         }

         function uniforms(prog, names) {
            const result = {};
            names.forEach(name => { result[name] = gl.getUniformLocation(prog, name); });
            return result;
         }

         function buffer(data, usage) {
            const result = gl.createBuffer();
            buffers.push(result);
            gl.bindBuffer(gl.ARRAY_BUFFER, result);
            gl.bufferData(gl.ARRAY_BUFFER, data, usage || gl.STATIC_DRAW);
            return result;
         }

         function texture() {
            const result = gl.createTexture();
            textures.push(result);
            gl.bindTexture(gl.TEXTURE_2D, result);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            return result;
         }

         function attribute(index, source, count, stride, offset, step) {
            gl.bindBuffer(gl.ARRAY_BUFFER, source);
            gl.enableVertexAttribArray(index);
            gl.vertexAttribPointer(index, count, gl.FLOAT, false, stride, offset);
            setDivisor(index, step);
         }

         function layout(setup) {
            if (!createVao) return { bind: setup };
            const vao = createVao();
            vaos.push(vao);
            bindVao(vao);
            setup();
            bindVao(null);
            return { bind: () => bindVao(vao) };
         }

         function destroy() {
            if (disposed) return;
            disposed = true;
            image.onload = null;
            if (gl.isContextLost()) return;
            if (bindVao) bindVao(null);
            vaos.forEach(vao => webgl2 ? gl.deleteVertexArray(vao) : vaoExtension.deleteVertexArrayOES(vao));
            if (feedback) gl.deleteTransformFeedback(feedback);
            framebuffers.forEach(fbo => gl.deleteFramebuffer(fbo));
            textures.forEach(tex => gl.deleteTexture(tex));
            buffers.forEach(buf => gl.deleteBuffer(buf));
            programs.forEach(prog => gl.deleteProgram(prog));
            shaders.forEach(shader => gl.deleteShader(shader));
         }

         const image = new Image();
         try {
            const base = program(ENGSV_GLOBE_VISUALS.worldVertex, ENGSV_GLOBE_FAST.baseFragment, { a: 0 });
            const blit = program(ENGSV_GLOBE_VISUALS.worldVertex, ENGSV_GLOBE_FAST.blitFragment, { a: 0 });
            const dots = program(webgl2 ? ENGSV_GLOBE_FAST.pointVertex : ENGSV_GLOBE_FAST.pointVertexWebGL1, ENGSV_GLOBE_FAST.pointFragment, webgl2 ? { a: 0, point: 1 } : { a: 0, index: 1 });
            const marker = program(ENGSV_GLOBE_VISUALS.markerVertex, ENGSV_GLOBE_VISUALS.markerFragment, { n: 0, p: 1, q: 2, w: 3, x: 4 });
            const baseU = uniforms(base, ['t', 's', 'k', 'x', 'v', 'F', 'w', 'n', 'y', 'z']);
            const blitU = uniforms(blit, ['t', 'cache']);
            const dotU = uniforms(dots, ['t', 's', 'z', 'n', 'F', 'w', 'x', 'v', 'k', 'y']);
            const markerU = uniforms(marker, ['i', 'j', 'b', 'k', 'r', 'v', 's']);
            const quad = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]));
            const indices = new Float32Array(SAMPLE_COUNT);
            for (let i = 0; i < SAMPLE_COUNT; i++) indices[i] = i;
            const indexBuffer = buffer(indices);
            // GPU precomputation retains the original highp arithmetic, trig and
            // texture lookup. No CPU rounding or replacement map is introduced.
            const pointBuffer = webgl2 ? buffer(SAMPLE_COUNT * 16, gl.STATIC_COPY) : null;
            const markerData = new Float32Array(countries.length * 8);
            countries.forEach((country, i) => {
               markerData.set(country.vector, i * 8);
               markerData[i * 8 + 3] = 0.001;
            });
            const markerBuffer = buffer(markerData);
            gl.activeTexture(gl.TEXTURE0);
            const map = texture();
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
            gl.activeTexture(gl.TEXTURE1);
            const cache = texture();
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
            const cacheFbo = gl.createFramebuffer();
            framebuffers.push(cacheFbo);
            gl.bindFramebuffer(gl.FRAMEBUFFER, cacheFbo);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, cache, 0);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);

            const quadLayout = layout(() => attribute(0, quad, 2, 0, 0, 0));
            const dotLayout = layout(() => {
               attribute(0, quad, 2, 0, 0, 0);
               attribute(1, webgl2 ? pointBuffer : indexBuffer, webgl2 ? 4 : 1, 0, 0, 1);
            });
            const markerLayout = layout(() => {
               attribute(0, quad, 2, 0, 0, 0);
               attribute(1, markerBuffer, 3, 32, 0, 1);
               attribute(2, markerBuffer, 1, 32, 12, 1);
               attribute(3, markerBuffer, 3, 32, 16, 1);
               attribute(4, markerBuffer, 1, 32, 28, 1);
            });

            let precompute = null, precomputeU = null, precomputeLayout = null;
            if (webgl2) {
               precompute = program(ENGSV_GLOBE_FAST.precomputeVertex, ENGSV_GLOBE_FAST.precomputeFragment, { index: 0 }, ['sampleData']);
               precomputeU = uniforms(precompute, ['z']);
               precomputeLayout = layout(() => attribute(0, indexBuffer, 1, 0, 0, 0));
               feedback = gl.createTransformFeedback();
            }

            function visualUniforms(prog, u) {
               gl.useProgram(prog);
               gl.uniform1f(u.k, 6000);
               gl.uniform1f(u.x, 1);
               gl.uniform2f(u.v, 0, 0);
               gl.uniform3f(u.F, 1, 1, 1);
               gl.uniform3f(u.w, 1, 1, 1);
               gl.uniform4f(u.n, 0.4, -1, 0, 1);
               gl.uniform1f(u.y, 0);
               gl.uniform1i(u.z, 0);
            }
            visualUniforms(base, baseU);
            visualUniforms(dots, dotU);
            gl.useProgram(blit);
            gl.uniform1i(blitU.cache, 1);
            gl.useProgram(marker);
            gl.uniform1f(markerU.j, ANGLE);
            gl.uniform1f(markerU.k, 1);
            gl.uniform2f(markerU.r, 0, 0);
            gl.uniform3f(markerU.v, 0.2, 0.4, 1);
            gl.uniform1f(markerU.s, 0.001);
            gl.clearColor(0, 0, 0, 0);

            function setSelected(id) {
               countries.forEach((country, i) => {
                  markerData.set(country.id === id ? [0.91, 0, 0] : [0.2, 0.4, 1], i * 8 + 4);
                  markerData[i * 8 + 7] = 1;
               });
               gl.bindBuffer(gl.ARRAY_BUFFER, markerBuffer);
               gl.bufferSubData(gl.ARRAY_BUFFER, 0, markerData);
            }

            function resize(nextSize) {
               if (size === nextSize || disposed) return;
               size = nextSize;
               canvas.width = canvas.height = size;
               gl.viewport(0, 0, size, size);
               gl.activeTexture(gl.TEXTURE1);
               gl.bindTexture(gl.TEXTURE_2D, cache);
               gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
               gl.bindFramebuffer(gl.FRAMEBUFFER, cacheFbo);
               gl.enable(gl.BLEND);
               gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
               gl.clear(gl.COLOR_BUFFER_BIT);
               gl.useProgram(base);
               gl.uniform2f(baseU.t, size, size);
               quadLayout.bind();
               gl.drawArrays(gl.TRIANGLES, 0, 6);
               gl.bindFramebuffer(gl.FRAMEBUFFER, null);
               gl.useProgram(blit);
               gl.uniform2f(blitU.t, size, size);
               gl.useProgram(dots);
               gl.uniform2f(dotU.t, size, size);
               gl.useProgram(marker);
               gl.uniform2f(markerU.b, size, size);
            }

            image.onload = function () {
               if (disposed || gl.isContextLost()) return;
               gl.activeTexture(gl.TEXTURE0);
               gl.bindTexture(gl.TEXTURE_2D, map);
               gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
               if (webgl2) {
                  gl.useProgram(precompute);
                  gl.uniform1i(precomputeU.z, 0);
                  precomputeLayout.bind();
                  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, feedback);
                  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, pointBuffer);
                  gl.enable(gl.RASTERIZER_DISCARD);
                  gl.beginTransformFeedback(gl.POINTS);
                  gl.drawArrays(gl.POINTS, 0, SAMPLE_COUNT);
                  gl.endTransformFeedback();
                  gl.disable(gl.RASTERIZER_DISCARD);
                  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
                  gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
                  bindVao(null);
               }
               ready = true;
               onReady();
            };
            image.src = ENGSV_GLOBE_VISUALS.map;

            function draw(phi) {
               if (disposed || !ready || !size) return false;
               // Copy the static surface and glow without blending a second time.
               gl.disable(gl.BLEND);
               gl.useProgram(blit);
               quadLayout.bind();
               gl.drawArrays(gl.TRIANGLES, 0, 6);
               gl.useProgram(dots);
               gl.uniform2f(dotU.s, phi, ANGLE);
               dotLayout.bind();
               drawInstances(SAMPLE_COUNT);
               gl.enable(gl.BLEND);
               gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
               gl.useProgram(marker);
               gl.uniform1f(markerU.i, phi);
               markerLayout.bind();
               drawInstances(countries.length);
               return true;
            }

            return {
               draw, resize, setSelected, destroy,
               get ready() { return ready; },
               get context() { return webgl2 ? 'webgl2' : 'webgl'; },
               get backend() { return webgl2 ? 'cached-surface-gpu-points' : 'cached-surface-points'; }
            };
         } catch (error) {
            destroy();
            // The full-surface renderer remains a compatibility fallback.
            return fallback(canvas, countries, onReady);
         }
      };
   }());
   /* Isolated ENGSV globe. No COBE runtime, CSS anchors, Lenis, sliders or CDN. */
   (function () {
      'use strict';

      const instances = new WeakMap();
      const TAU = Math.PI * 2;
      const THETA = 0.2;
      const RADIUS = 0.801;

      function locationVector(lat, lng) {
         const latitude = lat * Math.PI / 180;
         const longitude = lng * Math.PI / 180 - Math.PI;
         const c = Math.cos(latitude);
         return [-c * Math.cos(longitude), Math.sin(latitude), c * Math.sin(longitude)];
      }

      function makeRenderer(canvas, countries, onTextureReady) {
         return createGlobeRenderer(canvas, countries, onTextureReady, makeReferenceRenderer);
      }

      function makeReferenceRenderer(canvas, countries, onTextureReady) {
         const attributes = { alpha: true, stencil: false, antialias: true, depth: false, preserveDrawingBuffer: false };
         let gl = canvas.getContext('webgl2', attributes);
         const webgl2 = Boolean(gl);
         if (!gl) gl = canvas.getContext('webgl', attributes);
         if (!gl) throw new Error('WebGL is unavailable');
         const instancing = webgl2 ? null : gl.getExtension('ANGLE_instanced_arrays');
         // A canvas keeps its WebGL context across unmount/remount. Clear enabled
         // attributes pointing at the previous instance's deleted buffers before
         // the first full-surface draw (otherwise WebGL reports INVALID_OPERATION).
         if (webgl2) gl.bindVertexArray(null);
         const attributeCount = gl.getParameter(gl.MAX_VERTEX_ATTRIBS);
         for (let index = 0; index < attributeCount; index++) {
            gl.disableVertexAttribArray(index);
            if (webgl2) gl.vertexAttribDivisor(index, 0);
            else if (instancing) instancing.vertexAttribDivisorANGLE(index, 0);
         }
         const programs = [], buffers = [];
         let disposed = false;
         let textureReady = false;
         let width = 0, height = 0;

         function compile(type, source) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
               const message = gl.getShaderInfoLog(shader);
               gl.deleteShader(shader);
               throw new Error(message || 'Shader compilation failed');
            }
            return shader;
         }

         function program(vertex, fragment) {
            const vs = compile(gl.VERTEX_SHADER, vertex);
            let fs;
            try { fs = compile(gl.FRAGMENT_SHADER, fragment); }
            catch (error) { gl.deleteShader(vs); throw error; }
            const result = gl.createProgram();
            gl.attachShader(result, vs);
            gl.attachShader(result, fs);
            gl.linkProgram(result);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            if (!gl.getProgramParameter(result, gl.LINK_STATUS)) {
               const message = gl.getProgramInfoLog(result);
               gl.deleteProgram(result);
               throw new Error(message || 'Shader linking failed');
            }
            programs.push(result);
            return result;
         }

         function uniforms(prog, names) {
            const result = {};
            names.forEach(name => { result[name] = gl.getUniformLocation(prog, name); });
            return result;
         }

         function divisor(index, value) {
            if (index < 0) return;
            if (webgl2) gl.vertexAttribDivisor(index, value);
            else if (instancing) instancing.vertexAttribDivisorANGLE(index, value);
         }

         const world = program(ENGSV_GLOBE_VISUALS.worldVertex, ENGSV_GLOBE_VISUALS.worldFragment);
         const marker = program(ENGSV_GLOBE_VISUALS.markerVertex, ENGSV_GLOBE_VISUALS.markerFragment);
         const u = uniforms(world, ['t', 's', 'k', 'x', 'v', 'F', 'w', 'n', 'y', 'z']);
         const mu = uniforms(marker, ['i', 'j', 'b', 'k', 'r', 'v', 's']);
         const worldPosition = gl.getAttribLocation(world, 'a');
         const ma = {};
         ['n', 'p', 'q', 'w', 'x'].forEach(name => { ma[name] = gl.getAttribLocation(marker, name); });

         const quad = gl.createBuffer();
         buffers.push(quad);
         gl.bindBuffer(gl.ARRAY_BUFFER, quad);
         gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
         const markerBuffer = gl.createBuffer();
         buffers.push(markerBuffer);
         const markerData = new Float32Array(countries.length * 8);
         countries.forEach((country, index) => {
            markerData.set(country.vector, index * 8);
            markerData[index * 8 + 3] = 0.001;
         });

         const texture = gl.createTexture();
         gl.activeTexture(gl.TEXTURE0);
         gl.bindTexture(gl.TEXTURE_2D, texture);
         gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0]));
         gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
         gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

         gl.enable(gl.BLEND);
         gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
         gl.clearColor(0, 0, 0, 0);
         gl.useProgram(world);
         gl.uniform1f(u.k, 6000);
         gl.uniform1f(u.x, 1);
         gl.uniform2f(u.v, 0, 0);
         gl.uniform3f(u.F, 1, 1, 1);
         gl.uniform3f(u.w, 1, 1, 1);
         gl.uniform4f(u.n, 0.4, -1, 0, 1);
         gl.uniform1f(u.y, 0);
         gl.uniform1i(u.z, 0);
         gl.useProgram(marker);
         gl.uniform1f(mu.j, THETA);
         gl.uniform1f(mu.k, 1);
         gl.uniform2f(mu.r, 0, 0);
         gl.uniform3f(mu.v, 0.2, 0.4, 1);
         gl.uniform1f(mu.s, 0.001);

         const image = new Image();
         image.onload = function () {
            if (disposed || gl.isContextLost()) return;
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
            textureReady = true;
            onTextureReady();
         };
         image.src = ENGSV_GLOBE_VISUALS.map;

         function setSelected(id) {
            countries.forEach((country, index) => {
               const active = country.id === id;
               markerData.set(active ? [0.91, 0, 0] : [0.2, 0.4, 1], index * 8 + 4);
               markerData[index * 8 + 7] = 1;
            });
            gl.bindBuffer(gl.ARRAY_BUFFER, markerBuffer);
            gl.bufferData(gl.ARRAY_BUFFER, markerData, gl.STATIC_DRAW);
         }
         setSelected(null);

         function resize(size) {
            if (width === size && height === size) return;
            width = height = size;
            canvas.width = width;
            canvas.height = height;
            gl.viewport(0, 0, width, height);
            gl.useProgram(world);
            gl.uniform2f(u.t, width, height);
            gl.useProgram(marker);
            gl.uniform2f(mu.b, width, height);
         }

         function attribute(index, count, stride, offset, step) {
            if (index < 0) return;
            gl.enableVertexAttribArray(index);
            gl.vertexAttribPointer(index, count, gl.FLOAT, false, stride, offset);
            divisor(index, step);
         }

         function draw(phi) {
            if (disposed || !textureReady || gl.isContextLost()) return false;
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.useProgram(world);
            gl.bindBuffer(gl.ARRAY_BUFFER, quad);
            attribute(worldPosition, 2, 0, 0, 0);
            gl.uniform2f(u.s, phi, THETA);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            gl.useProgram(marker);
            gl.bindBuffer(gl.ARRAY_BUFFER, quad);
            attribute(ma.n, 2, 0, 0, 0);
            gl.uniform1f(mu.i, phi);
            if (webgl2 || instancing) {
               gl.bindBuffer(gl.ARRAY_BUFFER, markerBuffer);
               attribute(ma.p, 3, 32, 0, 1);
               attribute(ma.q, 1, 32, 12, 1);
               attribute(ma.w, 3, 32, 16, 1);
               attribute(ma.x, 1, 32, 28, 1);
               if (webgl2) gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, countries.length);
               else instancing.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, countries.length);
            } else {
               // WebGL 1 without ANGLE: constant attributes, rather than drawing the
               // first marker repeatedly as the original renderer's fallback did.
               [ma.p, ma.q, ma.w, ma.x].forEach(index => { if (index >= 0) gl.disableVertexAttribArray(index); });
               countries.forEach((country, index) => {
                  const offset = index * 8;
                  gl.vertexAttrib3f(ma.p, markerData[offset], markerData[offset + 1], markerData[offset + 2]);
                  gl.vertexAttrib1f(ma.q, markerData[offset + 3]);
                  gl.vertexAttrib3f(ma.w, markerData[offset + 4], markerData[offset + 5], markerData[offset + 6]);
                  gl.vertexAttrib1f(ma.x, markerData[offset + 7]);
                  gl.drawArrays(gl.TRIANGLES, 0, 6);
               });
            }
            return true;
         }

         return {
            draw, resize, setSelected,
            get ready() { return textureReady; },
            get context() { return webgl2 ? 'webgl2' : 'webgl'; },
            destroy() {
               if (disposed) return;
               disposed = true;
               image.onload = null;
               if (!gl.isContextLost()) {
                  buffers.forEach(buffer => gl.deleteBuffer(buffer));
                  programs.forEach(prog => gl.deleteProgram(prog));
                  gl.deleteTexture(texture);
               }
            }
         };
      }

      function mount(root) {
         if (instances.has(root)) return instances.get(root);
         const canvas = root.querySelector('.geography__canvas');
         const stage = root.querySelector('.geography__stage');
         const pauseButton = root.querySelector('.geography__pause-btn');
         if (!canvas || !stage) return null;
         const countries = Array.from(root.querySelectorAll('.geography__button')).map(button => ({
            id: button.dataset.city,
            lat: Number(button.dataset.lat),
            lng: Number(button.dataset.lng),
            name: button.textContent.trim().replace(/\s+/g, ' '),
            button,
            vector: locationVector(Number(button.dataset.lat), Number(button.dataset.lng)),
            visible: false,
            transform: ''
         }));

         let renderer = null;
         let destroyed = false, contextLost = false, failed = false;
         let isVisible = false, pageVisible = !document.hidden;
         let cssSize = 0, cssHeight = 0, pixelSize = 0;
         let rotation = 0, target = null, selected = null;
         let raf = 0, lastTime = 0, dirty = true, frames = 0;
         let pointer = null, pointerX = 0, pointerStartX = 0, pointerStartY = 0;
         let dragging = false;
         const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
         let paused = motion.matches;
         let userSetPause = false;
         const listeners = [];
         let fallback = null;

         function listen(node, type, handler, options) {
            node.addEventListener(type, handler, options);
            listeners.push(() => node.removeEventListener(type, handler, options));
         }

         countries.forEach(country => {
            const label = document.createElement('div');
            label.className = 'marker-label';
            label.dataset.city = country.id;
            label.setAttribute('role', 'button');
            label.setAttribute('aria-label', country.name);
            label.setAttribute('aria-pressed', 'false');
            label.setAttribute('aria-hidden', 'true');
            label.tabIndex = -1;
            const name = document.createElement('span');
            name.className = 'marker-label__name';
            name.textContent = country.name;
            const icon = document.createElement('span');
            icon.className = 'marker-label__icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.innerHTML = ENGSV_GLOBE_LOGO;
            // Preserve the original inline SVG/line-box spacing exactly.
            label.append(document.createTextNode('\n         '), name, document.createTextNode('\n         '), icon, document.createTextNode('\n      '));
            country.label = label;
            stage.append(label);
            listen(country.button, 'click', () => select(country));
            listen(label, 'click', () => select(country));
            listen(label, 'keydown', event => {
               if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(country); }
            });
         });

         function updatePauseButton() {
            if (!pauseButton) return;
            pauseButton.classList.toggle('is-paused', paused);
            pauseButton.setAttribute('aria-label', paused ? 'Продолжить' : 'Пауза');
            pauseButton.setAttribute('aria-pressed', String(paused));
         }

         function stop() {
            if (raf) window.cancelAnimationFrame(raf);
            raf = 0;
            lastTime = 0;
         }

         function canDraw() {
            return !destroyed && !contextLost && !failed && isVisible && pageVisible && cssSize > 0 && renderer && renderer.ready;
         }

         function wake() {
            if (!raf && canDraw() && (dirty || !paused || target !== null)) raf = window.requestAnimationFrame(frame);
         }

         function invalidate() { dirty = true; wake(); }

         function projectLabels(phi) {
            const cp = Math.cos(phi), sp = Math.sin(phi);
            const ct = Math.cos(THETA), st = Math.sin(THETA);
            for (const country of countries) {
               const v = country.vector;
               const x = RADIUS * (cp * v[0] + sp * v[2]);
               const y = RADIUS * (sp * st * v[0] + ct * v[1] - cp * st * v[2]);
               const z = RADIUS * (-sp * ct * v[0] + st * v[1] + cp * ct * v[2]);
               const visible = z >= 0 || x * x + y * y >= 0.64;
               if (visible !== country.visible) {
                  country.visible = visible;
                  country.label.classList.toggle('is-visible', visible);
                  country.label.setAttribute('aria-hidden', String(!visible));
                  country.label.tabIndex = visible ? 0 : -1;
               }
               // Keep hidden markers out of the compositor's per-frame work.
               if (!visible) continue;
               const px = ((x + 1) * cssSize / 2 + 0.5).toFixed(3);
               const py = ((1 - y) * cssHeight / 2).toFixed(3);
               const transform = `translate3d(${px}px,${py}px,0) translateY(-100%)`;
               if (country.transform !== transform) {
                  country.label.style.transform = transform;
                  country.transform = transform;
               }
            }
         }

         function frame(now) {
            raf = 0;
            if (!canDraw()) { lastTime = 0; return; }
            const dt = lastTime ? Math.min(now - lastTime, 64) : 0;
            lastTime = now;
            if (target !== null && pointer === null) {
               const difference = target - rotation;
               rotation += difference * (motion.matches ? 1 : 1 - Math.pow(0.92, dt / 16.67));
               if (Math.abs(target - rotation) < 0.0001) { rotation = target; target = null; }
               dirty = true;
            } else if (!paused && pointer === null && dt) {
               rotation += 0.005 * dt / 16.67;
               // Avoid loss of float precision after long-running tabs.
               if (Math.abs(rotation) > TAU * 100) rotation %= TAU;
               dirty = true;
            }
            if (dirty) {
               const phi = rotation - Math.PI / 2;
               if (renderer.draw(phi)) {
                  projectLabels(phi);
                  frames += 1;
                  dirty = false;
               }
            }
            if (canDraw() && (target !== null || (!paused && pointer === null))) wake();
            else lastTime = 0;
         }

         function select(country) {
            selected = country.id;
            countries.forEach(item => {
               const active = item === country;
               item.button.classList.toggle('is-active', active);
               item.label.classList.toggle('is-active', active);
               item.button.setAttribute('aria-pressed', String(active));
               item.label.setAttribute('aria-pressed', String(active));
            });
            if (renderer && !contextLost) renderer.setSelected(selected);
            let difference = (-country.lng * Math.PI / 180 - rotation) % TAU;
            if (difference > Math.PI) difference -= TAU;
            if (difference < -Math.PI) difference += TAU;
            target = rotation + difference;
            invalidate();
         }

         function resize() {
            if (destroyed) return;
            const bounds = stage.getBoundingClientRect();
            const next = bounds.width;
            if (!next) return;
            const nextPixels = Math.max(1, Math.min(1000, Math.round(next * Math.min(window.devicePixelRatio || 1, 2))));
            if (cssSize === next && cssHeight === bounds.height && pixelSize === nextPixels) return;
            cssSize = next;
            cssHeight = bounds.height;
            pixelSize = nextPixels;
            if (renderer && !contextLost) renderer.resize(pixelSize);
            invalidate();
         }

         function releasePointer() {
            const id = pointer;
            pointer = null;
            dragging = false;
            canvas.classList.remove('is-dragging');
            if (id !== null && canvas.hasPointerCapture && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
            lastTime = 0;
            wake();
         }

         listen(canvas, 'pointerdown', event => {
            if (pointer !== null || (event.pointerType === 'mouse' && event.button !== 0)) return;
            pointer = event.pointerId;
            pointerX = pointerStartX = event.clientX;
            pointerStartY = event.clientY;
            dragging = event.pointerType !== 'touch';
            target = null;
            canvas.classList.add('is-dragging');
            if (canvas.setPointerCapture) {
               try { canvas.setPointerCapture(pointer); } catch (_) { /* Pointer may already be cancelled by the browser. */ }
            }
            if (event.pointerType === 'mouse') event.preventDefault();
            stop();
         });
         listen(canvas, 'pointermove', event => {
            if (event.pointerId !== pointer) return;
            if (!dragging) {
               const dx = event.clientX - pointerStartX, dy = event.clientY - pointerStartY;
               if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) { releasePointer(); return; }
               if (Math.abs(dx) < 4) return;
               dragging = true;
            }
            rotation += (event.clientX - pointerX) / 200;
            pointerX = event.clientX;
            invalidate();
         }, { passive: true });
         for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
            listen(canvas, type, event => { if (event.pointerId === pointer) releasePointer(); });
         }
         listen(window, 'blur', releasePointer);
         listen(canvas, 'keydown', event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            target = null;
            rotation += event.key === 'ArrowLeft' ? -0.12 : 0.12;
            invalidate();
         });
         if (pauseButton) listen(pauseButton, 'click', () => {
            userSetPause = true;
            paused = !paused;
            updatePauseButton();
            if (paused && target === null) stop();
            else wake();
         });

         function showFailure() {
            failed = true;
            stop();
            if (!fallback) {
               fallback = document.createElement('div');
               fallback.className = 'geography__fallback';
               fallback.setAttribute('role', 'status');
               fallback.textContent = 'Для интерактивного глобуса включите WebGL в браузере.';
               stage.append(fallback);
            }
            fallback.hidden = false;
         }

         function initializeRenderer() {
            try {
               renderer = makeRenderer(canvas, countries, invalidate);
               if (pixelSize) renderer.resize(pixelSize);
               renderer.setSelected(selected);
               failed = false;
               if (fallback) fallback.hidden = true;
               invalidate();
            } catch (error) {
               console.error('ENGSV globe:', error);
               showFailure();
            }
         }

         listen(canvas, 'webglcontextlost', event => {
            event.preventDefault();
            contextLost = true;
            stop();
            releasePointer();
            if (renderer) renderer.destroy();
            renderer = null;
         });
         listen(canvas, 'webglcontextrestored', () => {
            if (destroyed) return;
            if (renderer) renderer.destroy();
            renderer = null;
            contextLost = false;
            initializeRenderer();
         });
         listen(document, 'visibilitychange', () => {
            pageVisible = !document.hidden;
            if (!pageVisible) { stop(); releasePointer(); }
            else { lastTime = 0; invalidate(); }
         });
         listen(window, 'pagehide', () => { pageVisible = false; stop(); releasePointer(); });
         listen(window, 'pageshow', () => { pageVisible = !document.hidden; resize(); invalidate(); });
         listen(window, 'resize', resize, { passive: true });

         const motionChanged = () => {
            if (userSetPause) return;
            paused = motion.matches;
            updatePauseButton();
            if (paused && target === null) stop(); else wake();
         };
         if (motion.addEventListener) listen(motion, 'change', motionChanged);
         else { motion.addListener(motionChanged); listeners.push(() => motion.removeListener(motionChanged)); }

         let intersection = null, sizeObserver = null;
         if ('IntersectionObserver' in window) {
            intersection = new IntersectionObserver(entries => {
               isVisible = entries[0].isIntersecting;
               if (isVisible) { lastTime = 0; resize(); invalidate(); }
               else { stop(); releasePointer(); }
            }, { threshold: 0 });
            intersection.observe(stage);
         } else isVisible = true;
         if ('ResizeObserver' in window) {
            sizeObserver = new ResizeObserver(resize);
            sizeObserver.observe(stage);
         }
         updatePauseButton();
         resize();
         initializeRenderer();

         const api = {
            getState() {
               return {
                  frames, rotation, target, selected, paused, dragging, pointer, isVisible, pageVisible,
                  cssSize, pixelSize, ready: Boolean(renderer && renderer.ready), contextLost, failed,
                  scheduled: Boolean(raf), context: renderer ? renderer.context : null,
                  backend: renderer ? renderer.backend || 'reference-surface' : null,
                  visibleLabels: countries.filter(country => country.visible).length, destroyed
               };
            },
            destroy() {
               if (destroyed) return;
               destroyed = true;
               stop();
               releasePointer();
               listeners.forEach(remove => remove());
               if (intersection) intersection.disconnect();
               if (sizeObserver) sizeObserver.disconnect();
               if (renderer) renderer.destroy();
               countries.forEach(country => { country.label.remove(); country.button.classList.remove('is-active'); country.button.setAttribute('aria-pressed', 'false'); });
               if (fallback) fallback.remove();
               instances.delete(root);
            }
         };
         instances.set(root, api);
         return api;
      }

      window.EngsvGlobe = Object.freeze({ version: 2, mount, get: root => instances.get(root) || null });
      document.querySelectorAll('.geography').forEach(mount);
   }());

}());