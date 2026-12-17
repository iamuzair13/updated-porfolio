import { Link } from "react-router-dom";
import PortfolioCard3 from "@/shared/cards/PortfolioCard3";
import RevealText from "@/shared/effects/RevealText";
import { SITE } from "@/config/site";
import { anchorClickHandler } from "@/shared/utils/scrollTo";

// Home 4 Section 4 - Projects + About

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const DIAMOND_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="83" height="83" viewBox="0 0 83 83" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
            fill="currentColor"
        />
    </svg>
);

const FEATURED_TAGS = [
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "NextAuth & RBAC",
];

const PORTFOLIO_CARDS = [
    {
        classList: "col-lg-6",
        link: "#",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "Performance Management System",
        description: "Internal PMS for University of Lahore staff — review cycles, goals and evaluations used across the organization.",
        tags: ["React", "Node & Express", "MySQL", "RBAC"],
    },
    {
        classList: "col-lg-6",
        link: "https://github.com/iamuzair13/Ethical-Approval",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "Research & Ethical Approval System (IREB)",
        description: "Workflow system for research submissions, reviews and ethical approvals at University of Lahore.",
        tags: ["Next.js", "PostgreSQL", "NextAuth"],
    },
    {
        classList: "col-lg-6",
        link: "https://github.com/iamuzair13/pgsqaf",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "PG-SQAF, Postgraduate Quality Assurance Framework",
        description: "Next.js 15 platform for systematic evaluation, monitoring and reporting of postgraduate programme quality, with structured reviews and dashboards.",
        tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Radix UI"],
    },
    {
        classList: "col-lg-6",
        link: "#",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "AI Face Detection System",
        description: "Final-year project built in Python for AI-based face detection, applying computer vision fundamentals to a working system.",
        tags: ["Python", "AI", "Computer Vision"],
    },
    {
        classList: "col-lg-6",
        link: "#",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "Academy of Artificial Intelligence Website",
        description: "Content-driven society website for AI researchers, educators and professionals, built with Next.js static export, typed content and MDX policies.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
        classList: "col-lg-6",
        link: "#",
        img: "/assets/imgs/placeholder/project-card.svg",
        title: "BNA Furniture, Frontend and Dashboard",
        description: "Furniture brand homepage and dashboard frontend with modern Next.js interface, data tables, forms and smooth motion design.",
        tags: ["Next.js", "TypeScript", "React Query", "Drizzle ORM"],
    },
    {
        classList: "col-lg-12",
        link: "#",
        img: "/assets/imgs/placeholder/project-wide.svg",
        title: "Programmers Squad — Company Portfolio Site",
        description: "Company portfolio site designed and built end-to-end during my time at Programmers Squad.",
        tags: ["Next.js", "Tailwind CSS"],
    },
];

export default function Section4() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30" id="projects">
            <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0 border-100">
                <div className="container">
                    <div className="row align-items-end g-4">
                        <div className="col-xxl-6 col-lg-6">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">PROJECTS</span>
                                    <span className="text-2">PROJECTS</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </span>
                            <h3 className="reveal-text mb-0">
                                <RevealText>Systems I've designed, built and shipped</RevealText>
                            </h3>
                        </div>
                        <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                            <div
                                className="at-btn-group at-btn-group-transparent at_fade_anim"
                                data-delay=".5"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <a className="at-btn-circle" href="#contact" onClick={(e) => anchorClickHandler(e, "#contact")}>
                                    {ARROW_CIRCLE}
                                </a>
                                <a className="at-btn z-index-1" href="#contact" onClick={(e) => anchorClickHandler(e, "#contact")}>
                                    Get in Touch
                                </a>
                                <a className="at-btn-circle" href="#contact" onClick={(e) => anchorClickHandler(e, "#contact")}>
                                    {ARROW_CIRCLE}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container pt-70">
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="card_case__studies-list">
                                <div className="card_case__studies-card">
                                    <div className="card_case__studies-left">
                                        <span className="card_case__studies-featured-tag">Featured project</span>
                                        <h4 className="card_case__studies-title">
                                            <Link to="#">
                                                University of Lahore <br /> Alumni Portal
                                            </Link>
                                        </h4>
                                        <p className="card_case__studies-desc">
                                            Institutional alumni portal for the University of Lahore — registrations,
                                            profiles and engagement workflows used across the organization, with
                                            Google SSO and JWT/NextAuth authentication and role-based access control.
                                        </p>
                                        <div className="d-flex align-items-end justify-content-between mt-auto pt-50">
                                            <div className="card_case__studies-tags">
                                                {FEATURED_TAGS.map((tag) => (
                                                    <Link key={tag} to="#" className="card_case__studies-tag">
                                                        {tag}
                                                    </Link>
                                                ))}
                                            </div>
                                            <Link to="#" className="card_case__studies-link text-white">
                                                <span className="text-white text-nowrap">View case</span>
                                                {PLUS_ICON}
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="card_case__studies-right">
                                        <div className="card_case__studies-thumb anim-zoomin">
                                            <Link to="#">
                                                <img
                                                    src="/assets/imgs/placeholder/project-wide.svg"
                                                    alt="University of Lahore Alumni Portal"
                                                    width={800}
                                                    height={500}
                                                    className="w-100 h-100" loading="lazy" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {PORTFOLIO_CARDS.map((card) => (
                            <PortfolioCard3
                                key={card.title}
                                classList={card.classList}
                                link={card.link}
                                img={card.img}
                                title={card.title}
                                description={card.description}
                                tags={card.tags}
                            />
                        ))}
                    </div>
                </div>

                <div className="container pt-120" id="about">
                    <div className="row g-5">
                        <div className="col-lg-10 col-12">
                            <div className="award-description d-flex gap-5 pe-lg-5">
                                <div className="icon">{DIAMOND_ICON}</div>
                                <div className="content">
                                    <h5 className="revert-text mb-0 reveal-text">
                                        <RevealText>
                                            I'm {SITE.name}, a full-stack web developer in {SITE.location}. I build
                                            institutional and product-grade systems with React, Next.js, TypeScript
                                            and Node/Express — solid fundamentals first: SQL, APIs, HTTP, system
                                            design and async JavaScript — now applied to AI-powered applications.
                                        </RevealText>
                                    </h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
