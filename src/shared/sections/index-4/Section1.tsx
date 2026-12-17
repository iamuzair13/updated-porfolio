import { Link } from "react-router-dom";
import { SITE } from "@/config/site";
import { anchorClickHandler } from "@/shared/utils/scrollTo";
// Home 4 Section 1 - Hero

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const TAG_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path
            d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
            fill="currentColor"
        />
    </svg>
);

const TECH_IMGS = [
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", label: "React" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", label: "Next.js" },
    { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", label: "TypeScript" },
];

const TAGS = [
    "React & Next.js",
    "TypeScript",
    "Node & Express",
    "PostgreSQL",
    "AI Applications",
];
const FOOTER_NAV = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

function AtBtn({
    href,
    children,
    className = "",
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <a href={href} onClick={(e) => anchorClickHandler(e, href)} className={`at-btn text-white rounded-0 ${className}`.trim()}>
            <span>{children}</span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </a>
    );
}

function AtBtnBorder({ href, label }: { href: string; label: string }) {
    return (
        <a
            href={href}
            onClick={(e) => anchorClickHandler(e, href)}
            className="at-btn at-btn-border-white ps-2 pt-20 pb-20 pe-2 text-white bg-transparent rounded-0 border-bottom-0 border-start-0 border-end-0 w-100"
        >
            <span>
                <span className="text-1">{label}</span>
                <span className="text-2">{label}</span>
            </span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </a>
    );
}

export default function Section1() {
    return (
        <div className="bg-neutral-50" id="home">
            <div className="container-2200 sec-1-home-4-wrap p-relative z-0 pt-85">
                <div
                    className="sec-1-home-4 bg-linear-opacity p-relative bg-cover mt-20 rounded-5 mx-lg-3 mx-2"
                    data-background="/assets/imgs/pages/bg-img-4.webp"
                >
                    <div className="container p-relative z-index-1">
                        <div className="row align-items-start">
                            <div className="col-12">
                                <span className="sec-1-home-4__tagline d-inline-block mb-30">
                                    [{SITE.role} — {SITE.location}]
                                </span>
                            </div>
                            <div className="col-xxl-5 col-lg-5 mb-5 mb-lg-0 pe-xxl-5">
                                <h4 className="sec-1-home-4__headline fw-600 text-white mb-4 mb-md-5 lh-1">
                                    I build institutional and product-grade systems with React, Next.js, TypeScript and Node — now engineering AI-powered applications.
                                </h4>
                                <div className="sec-1-home-4__btns d-flex flex-wrap gap-3">
                                    <AtBtn href="#projects">
                                        <span className="text-1">VIEW PROJECTS</span>
                                        <span className="text-2">VIEW PROJECTS</span>
                                    </AtBtn>
                                    <AtBtn href="#contact">
                                        <span className="text-1">GET IN TOUCH</span>
                                        <span className="text-2">GET IN TOUCH</span>
                                    </AtBtn>
                                </div>
                            </div>
                            <div className="col-xxl-4 col-lg-6 col-md-10 ms-lg-auto mt-lg-0 mt-4">
                                <div className="d-flex justify-content-center mb-4">
                                    <img
                                        src="/Professional%20Headshot%20on%20Charcoal%20Background.png"
                                        alt={SITE.name}
                                        width={420}
                                        height={520}
                                        className="rounded-4"
                                        style={{ width: "min(420px, 100%)", height: "520px", objectFit: "cover", objectPosition: "center top", margin: "0 auto", display: "block" }}
                                        loading="eager" />
                                </div>
                                <div className="d-flex gap-3 mb-4 justify-content-center">
                                    {TECH_IMGS.map((tech) => (
                                        <div key={tech.label} className="rounded-3 bg-white d-flex flex-column align-items-center justify-content-center" style={{ width: "130px", height: "130px", padding: "18px" }}>
                                            <img src={tech.src} alt={tech.label} width={64} height={64} loading="lazy" />
                                            <span className="mt-2 fw-600 text-dark">{tech.label}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="sec-1-home-4__tags d-flex flex-wrap gap-3 mt-40">
                                    {TAGS.map((tag, i) => (
                                        <Link key={i} to="#" className="sec-1-home-4__tag">
                                            {tag}
                                            {TAG_ARROW_SVG}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="sec-1-home-4__footer pt-60 pt-lg-8 mt-5 mt-lg-8">
                            <h2 className="sec-1-home-4__brand fz-200 text-white mb-4 text-scale-anim">
                                {SITE.name}
                            </h2>
                            <div className="container p-relative z-index-2">
                                <div className="row">
                                    {FOOTER_NAV.map((item, i) => (
                                        <div key={i} className="col-lg-3 col-md-6 col-12 text-center">
                                            <AtBtnBorder href={item.href} label={item.label} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
