export const duration = 11.9;

const vertexSource = `#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D routes, lighting;
uniform int steps, offset;
uniform float depthMin, depthRange;
out float sideFraction, along, centerDepth, radius, tangentSlope;
out vec2 sideDirection;
out vec3 lightData;
flat out int strand;
void main() {
  int step = gl_VertexID / 2;
  strand = offset + gl_InstanceID;
  vec4 route = texelFetch(routes, ivec2(step, strand), 0);
  int previous = (step + steps - 1) % steps;
  int next = (step + 1) % steps;
  vec3 tangent = texelFetch(routes, ivec2(next, strand), 0).xyz - texelFetch(routes, ivec2(previous, strand), 0).xyz;
  float projectedLength = max(length(tangent.xy), .0001);
  vec2 side = vec2(tangent.y, -tangent.x) / projectedLength;
  sideFraction = gl_VertexID % 2 == 0 ? -1. : 1.;
  vec2 xy = route.xy + sideFraction * side * route.w;
  tangentSlope = clamp(tangent.z / projectedLength, -1.5, 1.5);
  centerDepth = route.z;
  radius = route.w;
  along = float(step) / float(steps);
  lightData = texelFetch(lighting, ivec2(step, strand), 0).xyz;
  sideDirection = side;
  gl_Position = vec4(xy.x / 512. - 1., 1. - xy.y / 768., 1. - 2. * (route.z - depthMin) / depthRange, 1.);
}`;

const fragmentSource = `#version 300 es
precision highp float;
precision highp int;
uniform float anchor, progress, depthMin, depthRange;
in float sideFraction, along, centerDepth, radius, tangentSlope;
in vec2 sideDirection;
in vec3 lightData;
flat in int strand;
out vec4 color;

void main() {
  float distance = fract(along - anchor + 1.);
  if (progress < 1. && distance > progress) discard;
  float across = clamp(sideFraction, -1., 1.);
  float face = sqrt(1. - across * across);
  float tilt = sqrt(1. + tangentSlope * tangentSlope);
  float depth = centerDepth + radius * face * tilt;
  gl_FragDepth = clamp(1. - (depth - depthMin) / depthRange, 0., 1.);
  float tint = progress < 1. ? smoothstep(0., 1., 1. - (progress - distance) / .018) : 0.;
  float tone = lightData.x * (.72 + .28 * face);
  vec3 boneTone = tone * vec3(1., .991, .961);
  vec3 orangeTone = mix(vec3(.098, .094, .075), vec3(.890, .420, .216), sqrt(tone));
  color = vec4(mix(boneTone, orangeTone, tint), 1.);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  return shader;
}

function upload(gl, unit, width, height, pixels) {
  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, pixels);
}

export function prepareRenderer(canvas, asset) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) throw new Error("WebGL2 is unavailable.");
  const { steps, strands, routes: encodedRoutes, baked, depthMin, depthRange } = asset;
  const routes = new Float32Array(Uint8Array.from(atob(encodedRoutes), byte => byte.charCodeAt(0)).buffer);
  const tones = atob(baked);
  if (tones.length * 4 !== routes.length) throw new Error("Imprint lighting is incomplete.");
  const lighting = new Float32Array(routes.length);
  for (let index = 0; index < tones.length; index++) lighting[index * 4] = tones.charCodeAt(index) / 255;
  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform = name => gl.getUniformLocation(program, name);
  const anchor = uniform("anchor"), progress = uniform("progress"), offset = uniform("offset");
  gl.uniform1i(uniform("routes"), 0);
  gl.uniform1i(uniform("lighting"), 1);
  gl.uniform1i(uniform("steps"), steps);
  gl.uniform1f(uniform("depthMin"), depthMin);
  gl.uniform1f(uniform("depthRange"), depthRange);
  upload(gl, 0, steps + 1, strands, routes);
  upload(gl, 1, steps + 1, strands, lighting);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);
  function frame(seconds) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const time = seconds / duration;
    const perGroup = strands / 4;
    for (let group = 0; group < 4; group++) {
      const p = Math.max(0, Math.min(1, time * 1.75 - group / 4));
      if (!p) continue;
      const amount = p + .08 * p * (1 - p) * Math.sin(4 * Math.PI * p);
      const start = group * steps / 4;
      const count = Math.min(steps, Math.ceil(amount * steps));
      const beforeWrap = Math.min(count, steps - start);
      gl.uniform1f(anchor, group / 4);
      gl.uniform1f(progress, amount);
      gl.uniform1i(offset, group * perGroup);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 2 * start, 2 * (beforeWrap + 1), perGroup);
      if (count > beforeWrap) {
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 2 * (count - beforeWrap + 1), perGroup);
      }
    }
  }
  return { frame };
}
