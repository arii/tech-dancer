/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function g(t){if(typeof t=="number")return t;if(typeof t=="string"){const e=parseInt(t.replace(/[^\d]/g,""),10);return isNaN(e)?void 0:e}}function o(t,e){if(t&&t.trim().length>0){const s=t.split(/\s+/).length,i=t.match(/!\[.*?\]\(.*?\)/g),n=t.match(/<img\b[^>]*>/gi),a=((i?i.length:0)+(n?n.length:0))*.2;return Math.max(1,Math.ceil(s/200+a))}const r=e?.split(/\s+/).length??0;return Math.max(1,Math.ceil(r/20))}export{g as n,o as r};
