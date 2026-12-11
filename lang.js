// Arabic by default; the choice is remembered on this device only (localStorage).
(function(){var l=localStorage.getItem("l")||"ar";function set(x){document.documentElement.lang=x;document.documentElement.dir=x=="ar"?"rtl":"ltr";localStorage.setItem("l",x)}
set(l);window.toggleLang=function(){set(document.documentElement.lang=="ar"?"en":"ar")};
document.addEventListener("DOMContentLoaded",function(){var c=window.MAWAQEETY||{};document.querySelectorAll("[data-c]").forEach(function(e){var k=e.getAttribute("data-c");
if(k=="count")e.textContent=(c.testers||0)+" / "+(c.giftLimit||25);else if(k=="giftCode")e.textContent=c.giftCode||"";else if(e.tagName=="A")e.href=k=="contact"?"mailto:"+c[k]:c[k];});var full=!c.giftCode||(c.testers||0)>=(c.giftLimit||25);document.getElementById("gift-open").hidden=full;document.getElementById("gift-full").hidden=!full;});
window.copyCode=function(){var t=(window.MAWAQEETY||{}).giftCode||"";if(navigator.clipboard)navigator.clipboard.writeText(t);var b=event.target.closest("button");b.classList.add("done");setTimeout(function(){b.classList.remove("done")},1500)};})();
