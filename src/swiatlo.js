// Studio świetlne w GLSL. Ta sama funkcja buduje mapę otoczenia i liczy ostre odbicia w szkle.
// Osie widoku: +X w prawo, +Y w górę, +Z do widza.
export const SWIATLO = /* glsl */`
float softbox(vec3 d, vec3 c, float roll, vec2 h, float s){
  float z = dot(d, c); if (z <= 0.02) return 0.0;
  vec3 u = normalize(cross(vec3(0.0, 1.0, 0.001), c)), v = cross(c, u);
  float cr = cos(roll), sr = sin(roll); vec2 p = vec2(dot(d, u), dot(d, v)) / z; p = vec2(cr * p.x + sr * p.y, -sr * p.x + cr * p.y);
  vec2 q = abs(p) - h; float r = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); return smoothstep(s, -s, r);
}
vec3 studio(vec3 d){
  // ciemny chłodny namiot
  vec3 c = mix(vec3(0.004, 0.012, 0.018), vec3(0.012, 0.055, 0.075), smoothstep(-0.5, 0.9, d.y));
  // żar tła odbity od tyłu i z dołu
  float tyl = smoothstep(0.12, -0.75, d.z);
  c += tyl * mix(vec3(0.95, 0.12, 0.004), vec3(1.0, 0.36, 0.015), smoothstep(-0.5, 0.6, d.x + d.y * 0.4)) * 0.62;
  c += vec3(1.0, 0.10, 0.006) * 1.5 * softbox(d, normalize(vec3(0.93, -0.12, -0.10)), 0.12, vec2(0.16, 0.75), 0.10);
  c += vec3(1.0, 0.16, 0.01) * 0.8 * softbox(d, normalize(vec3(-0.55, -0.80, 0.10)), 0.0, vec2(0.7, 0.22), 0.22);
  // główny softbox: lewa góra, z przodu
  float k = softbox(d, normalize(vec3(-0.52, 0.66, 0.52)), 0.18, vec2(0.62, 0.40), 0.10);
  c += vec3(0.26, 0.84, 1.0) * k * (5.0 + 6.0 * smoothstep(-0.9, 0.2, d.x + d.y * 0.5));
  // listwa z prawej, wąska i chłodna
  c += vec3(0.24, 0.80, 1.0) * 9.0 * softbox(d, normalize(vec3(0.80, 0.34, 0.50)), -0.10, vec2(0.075, 0.62), 0.04);
  // światło konturowe z góry, zza aparatu
  c += vec3(0.36, 0.88, 1.0) * 7.5 * softbox(d, normalize(vec3(0.16, 0.86, -0.42)), 0.0, vec2(0.95, 0.16), 0.08);
  // pas z lewej
  c += vec3(0.16, 0.72, 0.95) * softbox(d, normalize(vec3(-0.94, 0.10, 0.34)), 0.10, vec2(0.30, 0.95), 0.28) * (0.7 + 5.4 * smoothstep(-0.30, 0.75, d.y));
  // miękkie wypełnienie od widza
  c += vec3(0.09, 0.44, 0.56) * 0.52 * smoothstep(0.1, 1.0, d.z) * (0.4 + 0.6 * smoothstep(-0.6, 0.7, d.y));
  return c;
}`;

export const WSPOLNE = /* glsl */`
vec3 qrot(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 oct(vec2 e){ vec3 v = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (v.z < 0.0) v.xy = (1.0 - abs(v.yx)) * vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0); return normalize(v); }
`;
export const TON = /* glsl */`
vec3 ton(vec3 x){ x = max(x, 0.0); return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
vec2 dfg(float nv, float r){ const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022), c1 = vec4(1.0, 0.0425, 1.04, -0.04); vec4 q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
`;
