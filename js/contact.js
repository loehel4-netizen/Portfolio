"use strict";
/* Contact footer (edit email, links and copy here) */
var FT_h=b.createElement;
/* Copies right away, also where navigator.clipboard is missing or blocked. Returns true if it worked. */
function copyNow(text){var ok=!1,box=document.createElement(`span`),sel=window.getSelection(),range=document.createRange();
var put=function(e){e.clipboardData.setData(`text/plain`,text);e.preventDefault();ok=!0};
box.textContent=text;box.style.cssText=`position:fixed;left:0;top:0;opacity:0;pointer-events:none;user-select:text;-webkit-user-select:text`;document.body.appendChild(box);
range.selectNodeContents(box);sel.removeAllRanges();sel.addRange(range);document.addEventListener(`copy`,put);
try{document.execCommand(`copy`)}catch(e){}
document.removeEventListener(`copy`,put);sel.removeAllRanges();box.remove();return ok}
function ContactFooter(){
var email=`suiseipomi@gmail.com`,st=b.useState(!1),done=st[0],setDone=st[1];
var copy=function(){var show=function(){setDone(!0);setTimeout(function(){setDone(!1)},1800)};
if(copyNow(email))show();else if(navigator.clipboard)navigator.clipboard.writeText(email).then(show,function(){})};
return FT_h(`footer`,{className:`ft`,id:`contact`},
FT_h(`div`,{className:`ft-top`,"data-reveal":!0},
FT_h(`p`,{className:`eyebrow ft-status`},LG().ftStatus),
FT_h(`p`,{className:`ft-note`},LG().ftNote)),
FT_h(`div`,{className:`ft-hero`,"data-reveal":!0},
FT_h(`h2`,{className:`ft-title split--mask`,"aria-label":LG().ftAria},
FT_h(`span`,{"aria-hidden":!0},
FT_h(`span`,{className:`ft-line`},FT_h(ae,{text:LG().ftL1})),
FT_h(`span`,{className:`ft-line ft-line--indent`},FT_h(ae,{text:LG().ftL2,start:10})),
FT_h(`span`,{className:`ft-line ft-line--accent`},FT_h(ae,{text:LG().ftL3,start:21})))),
FT_h(`p`,{className:`ft-intro`},LG().ftIntro)),
FT_h(`div`,{className:`ft-cols`,"data-reveal":!0},
FT_h(`div`,null,
FT_h(`p`,{className:`ft-label`},LG().ftElse),
FT_h(`div`,{className:`ft-links`},[`LinkedIn`,`GitHub`,`Behance`].map(function(n){return FT_h(`a`,{key:n,className:`ft-link`,href:`#top`},FT_h(oe,null,n),FT_h(ie,{diagonal:!0}))}))),
FT_h(`div`,{className:`ft-mail-col`},
FT_h(`p`,{className:`ft-label`},LG().ftWrite),
FT_h(`a`,{className:`ft-mail`,href:`mailto:`+email},FT_h(oe,null,email)),
FT_h(`div`,null,FT_h(`button`,{type:`button`,className:done?`ft-copy is-done`:`ft-copy`,onClick:copy,"aria-live":`polite`},done?LG().ftCopied:LG().ftCopy))),
FT_h(`div`,null,
FT_h(`p`,{className:`ft-label`},LG().ftBased),
FT_h(`p`,{className:`ft-based`},LG().ftB1,FT_h(`br`),FT_h(`span`,{className:`hl`},LG().ftB2)))),
FT_h(`div`,{className:`ft-bottom`,"data-reveal":!0},
FT_h(`p`,null,`© 2026 Suisei`),
FT_h(`a`,{className:`ft-up`,href:`#top`,"data-magnetic":!0},FT_h(oe,null,LG().ftUp),FT_h(`span`,{className:`ft-up-circle`,"aria-hidden":!0},FT_h(ie,null)))))}
