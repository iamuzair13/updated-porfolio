import { SITE } from "@/config/site";

export default function Topbar() {
    return (
        <div className="topbar container-2200 d-none d-md-block bg-neutral-900 changeless mx-lg-3 mx-2">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="date">
                                <p className="fz-font-label text-white my-0">
                                    {SITE.location}.
                                </p>
                            </div>
                            <div className="d-flex align-items-center gap-4">
                                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="fz-font-label fw-500 text-white">
                                    <span>LinkedIn</span>
                                </a>
                                <a href={`mailto:${SITE.email}`} className="fz-font-body text-white fw-500">
                                    <span>{SITE.email}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
