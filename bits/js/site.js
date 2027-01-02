// The menu button shows and hides the navbar below 992px, and "More" opens its menu on a click as well as on hover
document.addEventListener("DOMContentLoaded", function()
{
    var button = document.querySelector(".navbar-toggle"), menu = document.getElementById("navbar");
    if(button && menu) button.addEventListener("click", function()
    {
        var open = menu.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    var more = document.querySelector(".navmore"), morebutton = document.querySelector(".navmorebutton");
    if(!more || !morebutton) return;
    function setmore(open)
    {
        more.classList.toggle("open", open);
        morebutton.setAttribute("aria-expanded", open ? "true" : "false");
    }
    morebutton.addEventListener("click", function(e) { e.stopPropagation(); setmore(!more.classList.contains("open")); });
    document.addEventListener("click", function(e) { if(!more.contains(e.target)) setmore(false); });
    document.addEventListener("keydown", function(e) { if(e.key === "Escape" && more.classList.contains("open")) { setmore(false); morebutton.focus(); } });
});
// The background slides up as the page scrolls, at a fifth of its speed at most, and slower on long pages so that it lasts to the end
document.addEventListener("DOMContentLoaded", function()
{
    var SPEED = 0.2, still = window.matchMedia("(prefers-reduced-motion: reduce)"), slide = null, queued = false;
    try
    {
        slide = document.body.animate([{ transform: "translateY(0)" }, { transform: "translateY(-20vh)" }], { duration: 1000, fill: "both", pseudoElement: "::before" });
        slide.pause();
    }
    catch(e) { return; } // Too old a browser for this: the background stays put
    function update()
    {
        queued = false;
        var spare = window.innerHeight * 0.2, range = document.documentElement.scrollHeight - window.innerHeight;
        var y = Math.max(0, Math.min(window.scrollY, range)), speed = range > 0 ? Math.min(SPEED, spare / range) : 0;
        slide.currentTime = still.matches ? 0 : 1000 * y * speed / spare;
    }
    function queue()
    {
        if(queued) return;
        queued = true;
        window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    if(still.addEventListener) still.addEventListener("change", queue);
    update();
});
