import React, { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Github, Linkedin, Mail, ExternalLink, Instagram } from "lucide-react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const TECH_STACK = ["React", "Javascript", "Node.js", "Tailwind"];
const SOCIAL_LINKS = [
    { icon: Github, link: "https://github.com/VidiWebDev", label: "GitHub Profile" },
    { icon: Linkedin, link: "https://www.linkedin.com/in/vidi-septian-hadiwibowo-686bb6449/", label: "LinkedIn Profile" },
    { icon: Instagram, link: "https://www.instagram.com/vditian_/", label: "Instagram Profile" }
];

const Home = () => {
    useMemo(() => {
        AOS.init({ once: true, offset: 10 });
        return () => AOS.refreshHard();
    }, []);

    return (
        <>
            <Helmet>
                <title>Vidi Septian Hadiwibowo — Front-End Developer</title>
                <meta name="description" content="Vidi Septian Hadiwibowo, Front-End Web Developer. Membangun antarmuka web yang cepat, fungsional, dan rapi untuk kebutuhan bisnis maupun produk digital." />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://ekizr.com/" />
                <meta property="og:title" content="Vidi Septian Hadiwibowo — Front-End Developer" />
                <meta property="og:description" content="Portofolio resmi Vidi Septian Hadiwibowo, Front-End Web Developer." />
                <meta property="og:url" content="https://ekizr.com/" />
                <meta property="og:type" content="website" />
            </Helmet>

            <div className="min-h-screen bg-[#F5EBD0] overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] section-container" id="Home">
                <div className="container mx-auto min-h-screen">
                    <div className="flex flex-col lg:flex-row items-start justify-between h-screen md:items-center gap-0 sm:gap-12 lg:gap-24">
                        {/* Left Column */}
                        <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8 text-left lg:text-left"
                            data-aos="fade-up"
                            data-aos-delay="200">
                            <h1 className="heading-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1] text-[#7F011F]">
                                Vidi Septian Hadiwibowo <br />
                                — Front-End Developer
                            </h1>

                            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[#2B1418] max-w-xl font-normal"
                                data-aos="fade-up"
                                data-aos-delay="600">
                                Membangun antarmuka web yang cepat, fungsional, dan rapi untuk kebutuhan bisnis maupun produk digital.
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="800">
                                {TECH_STACK.map((tech, index) => (
                                    <button key={index} className="badge">
                                        {tech}
                                    </button>
                                ))}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 w-full justify-start" data-aos="fade-up" data-aos-delay="1000">
                                <a href="#Portofolio">
                                    <button className="btn-primary px-6 py-2.5 text-sm font-medium min-w-[150px] text-center">Lihat Proyek</button>
                                </a>
                                <a href="#Contact">
                                    <button className="btn-outline px-6 py-2.5 text-sm font-medium min-w-[150px] text-center">Hubungi Saya</button>
                                </a>
                            </div>

                            {/* Social Links */}
                            <div className="hidden sm:flex gap-4 justify-start" data-aos="fade-up" data-aos-delay="1200">
                                {SOCIAL_LINKS.map((social, index) => (
                                    <a key={index} href={social.link} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="btn-outline px-3 py-2 text-sm flex items-center gap-2 min-w-[130px] text-center">
                                        <social.icon className="w-4 h-4" />
                                        {social.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
