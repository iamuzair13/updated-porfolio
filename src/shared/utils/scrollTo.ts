/**
 * Scroll to an element by id, using GSAP ScrollSmoother when it's active.
 * Native anchor jumps don't land correctly because ScrollSmoother translates
 * #smooth-content — this routes through the smoother API instead.
 */
export async function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
        const gsap = (await import("gsap")).default;
        const ScrollSmoother = (await import("gsap/ScrollSmoother")).default;
        gsap.registerPlugin(ScrollSmoother);
        const smoother = ScrollSmoother.get();
        if (smoother) {
            smoother.scrollTo(el, true, "top 80px");
            return;
        }
    } catch {
        /* fall through to native scroll */
    }
    el.scrollIntoView({ behavior: "smooth" });
}

/** onClick handler factory for <a href="#id"> anchor links. */
export function anchorClickHandler(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    void scrollToId(href.slice(1));
}
