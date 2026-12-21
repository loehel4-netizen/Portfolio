"use strict";
/* Marquee strips: [text, outlined?] */
var MQ_A=[[`Ideas in motion`,0],[`Thoughtful by design`,1],[`Crafted with care`,0],[`Made to be felt`,1]],MQ_B=[[`Figma`,0],[`UI / UX`,1],[`AI tools`,0],[`Prototyping`,1],[`Web design`,0],[`Product ideas`,1]];
function MarqueeRow({items:it,cls:cl,rowRef:rr}){let L=[...it,...it];return(0,x.jsx)(`div`,{className:`motion-marquee `+cl,"aria-hidden":`true`,children:(0,x.jsx)(`div`,{ref:rr,children:[0,1].map(g=>(0,x.jsx)(`div`,{className:`marquee-group`,children:L.map(([t,o],k)=>(0,x.jsxs)(b.Fragment,{children:[(0,x.jsx)(`span`,{className:o?`mq-out`:void 0,children:t}),(0,x.jsx)(`i`,{})]},k))},g))})})}
