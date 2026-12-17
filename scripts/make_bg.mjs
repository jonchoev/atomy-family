import fs from "fs"; import {feature} from "topojson-client"; import {geoEquirectangular, geoPath} from "d3-geo";
const W=1920,H=945;
const topo=JSON.parse(fs.readFileSync("node_modules/world-atlas/land-110m.json"));
const land=feature(topo,topo.objects.land);
const proj=geoEquirectangular().rotate([-160,0]).scale(W/(2*Math.PI)).translate([W/2,H*0.58]).clipExtent([[0,0],[W,H*0.58+56*W/360]]);
const path=geoPath(proj).digits(0);
let d=path(land);
const vx=W/2, vy=H*0.54; let g="";
for(let i=-30;i<=30;i++){const x=vx+i*95; g+=`M${vx},${vy}L${(vx+(x-vx)*3).toFixed(0)},${H+H*1.4}`;}
for(let k=0;k<14;k++){const y=vy+ (H-vy)*Math.pow(k/13,1.7)+2; g+=`M0,${y.toFixed(1)}H${W}`;}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#11a8e8"/><stop offset="1" stop-color="#0098dc"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></linearGradient><clipPath id="c"><rect x="0" y="${vy}" width="${W}" height="${H-vy}"/></clipPath></defs><rect width="${W}" height="${H}" fill="url(#b)"/><path d="${d}" fill="#7fd0f3" fill-opacity=".85"/><path d="${g}" stroke="url(#f)" stroke-width="1.2" fill="none" clip-path="url(#c)"/></svg>`;
fs.writeFileSync("/tmp/wm/bg.svg",svg); console.log(svg.length);
