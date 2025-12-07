'use client';

export default function Footer() {
    return (
        <footer className="bg-[#FAFAF9] relative" style={{ minHeight: '320px', padding: '80px 0' }}>
            <div className="container" style={{ maxWidth: '1440px' }}>
                {/* Horizontal Divider - Full width */}
                <div className="w-full border-t border-[#E5E5E5] mb-12" />

                {/* Main Content - Two Column Split (Left / Right) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start justify-between">

                    {/* LEFT BLOCK: Brand + Manifesto */}
                    <div className="flex flex-col space-y-4">
                        <h3
                            className="text-carbon font-medium tracking-tight"
                            style={{ fontSize: '16px' }}
                        >
                            ThoughtFlow Media
                        </h3>
                        <p
                            className="text-tertiary"
                            style={{
                                fontSize: '14px',
                                lineHeight: '1.6',
                                maxWidth: '300px',
                            }}
                        >
                            Crafting spatial narratives for modern living.<br />
                            Architecture, Motion, and Interaction.
                        </p>
                    </div>

                    {/* RIGHT BLOCK: Links + Socials */}
                    <div className="flex flex-col md:flex-row md:justify-end gap-12 md:gap-24 text-right md:text-left">

                        {/* Navigation Group 1 */}
                        <div className="space-y-3">
                            <span className="block text-[12px] uppercase tracking-wider text-tertiary mb-4">Studio</span>
                            <a href="#work" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                Work
                                <span className="footer-line"></span>
                            </a>
                            <a href="#services" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                Services
                                <span className="footer-line"></span>
                            </a>
                            <a href="#about" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                About
                                <span className="footer-line"></span>
                            </a>
                        </div>

                        {/* Navigation Group 2 */}
                        <div className="space-y-3">
                            <span className="block text-[12px] uppercase tracking-wider text-tertiary mb-4">Social</span>
                            <a href="#" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                Instagram
                                <span className="footer-line"></span>
                            </a>
                            <a href="#" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                Behance
                                <span className="footer-line"></span>
                            </a>
                            <a href="#" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                LinkedIn
                                <span className="footer-line"></span>
                            </a>
                        </div>

                        {/* Contact */}
                        <div className="space-y-3">
                            <span className="block text-[12px] uppercase tracking-wider text-tertiary mb-4">Contact</span>
                            <a href="mailto:hello@thoughtflow.media" className="block text-secondary hover:text-carbon transition-colors text-[14px] footer-link">
                                hello@thoughtflow.media
                                <span className="footer-line"></span>
                            </a>
                        </div>

                    </div>
                </div>

                {/* Bottom Row - Copyright */}
                <div className="mt-24 pt-8 flex justify-between items-center">
                    <p className="text-tertiary text-[12px]">© 2024 ThoughtFlow Media.</p>
                    <p className="text-tertiary text-[12px]">All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
