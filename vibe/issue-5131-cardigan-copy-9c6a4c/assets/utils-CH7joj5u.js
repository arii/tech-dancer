/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function o(e){if(typeof e=="number")return e;if(typeof e=="string"){const t=parseInt(e.replace(/[^\d]/g,""),10);return isNaN(t)?void 0:t}}function g(e,t){if(e&&e.trim().length>0){const a=e.split(/\s+/).length,i=e.match(/!\[.*?\]\(.*?\)/g),r=e.match(/<img\b[^>]*>/gi),n=((i?i.length:0)+(r?r.length:0))*.2;return Math.max(1,Math.ceil(a/200+n))}return Math.max(1,Math.ceil(0/20))}export{o as n,g as r};
