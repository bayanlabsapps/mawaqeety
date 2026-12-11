// Arabic by default; the choice is remembered on this device only (localStorage).
(function(){var l=localStorage.getItem("l")||"ar";function set(x){document.documentElement.lang=x;document.documentElement.dir=x=="ar"?"rtl":"ltr";localStorage.setItem("l",x)}
set(l);window.toggleLang=function(){set(document.documentElement.lang=="ar"?"en":"ar")};
document.addEventListener("DOMContentLoaded",function(){var c=window.MAWAQEETY||{};document.querySelectorAll("[data-c]").forEach(function(e){var k=e.getAttribute("data-c");
if(k=="count")e.textContent=(c.testers||0)+" / 25";else if(e.tagName=="A")e.href=k=="contact"?"mailto:"+c[k]:c[k];});});})();
