import React, { useEffect, useState, useCallback } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import HeroIllustration from "../components/HeroIllustration";

// Project data hardcoded (no Supabase dependency)
const ProjectData = [
    {
        id: 1,
        title: "Clientify",
        img: "/assets/project-1.jpg",
        description: "Platform manajemen klien untuk startup digital",
        link: "#",
    },
    {
        id: 2,
        title: "TehVici",
        img: "/assets/project-2.jpg",
        description: "Aplikasi pengelolaan minuman hangat untuk warung",
        link: "#",
    },
    {
        id: 3,
        title: "RM Ria",
        img: "/assets/project-3.jpg",
        description: "Sistem pemesanan reservasi restoran",
        link: "#",
    },
    {
        id: 4,
        title: "Kalkulo",
        img: "/assets/project-4.jpg",
        description: "Kalkulator sederhana dengan desain minimalis",
        link: "#",
    },
];

const techStacks = [
    { icon: "html.svg", language: "HTML" },
    { icon: "css.svg", language: "CSS" },
    { icon: "javascript.svg", language: "JavaScript" },
    { icon: "tailwind.svg", language: "Tailwind CSS" },
    { icon: "reactjs.svg", language: "ReactJS" },
    { icon: "vite.svg", language: "Vite" },
    { icon: "nodejs.svg", language: "Node JS" },
    { icon: "bootstrap.svg", language: "Bootstrap" },
];

export default function Portofolio() {
    const [showAllProjects, setShowAllProjects] = useState(false);
    const initialItems = 3;

    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    const displayedProjects = showAllProjects ? ProjectData : ProjectData.slice(0, initialItems);

    return (
        <div
            className="w-full section-container"
            id="Portofolio"
        >
            {/* Header section */}
            <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
                <h2 className="text-3xl md:text-5xl font-bold text-center text-[#7F011F]">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5EBD0] to-[#F5EBD0]" style={{ WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        <span style={{ color: '#7F011F' }}>Portfolio</span>
                    </span>
                    <span style={{ color: '#2B1418' }}> Menampilkan Proyek</span>
                </h2>
                <p className="text-base md:text-lg text-[#2B1418] max-w-2xl mx-auto mt-2">
                    Jelajah perjalanan melalui proyek-proyek saya yang memiliki eksplorasi teknologi dan desain yang unik.
                </p>
            </div>

            <div className="container mx-auto w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedProjects.map((project, index) => (
                        <div
                            key={project.id}
                            data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                            data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                        >
                            <div
                                className="card card-accent h-full flex flex-col"
                            >
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-48 object-cover rounded-t-sm"
                                />
                                <div className="p-4 flex-1 flex flex-col">
                                    <h3 className="heading-serif text-xl text-[#7F011F] font-bold mb-2 line-clamp-2">{project.title}</h3>
                                    <p className="text-[#2B1418] text-sm line-clamp-3 flex-1">{project.description}</p>
                                    <div className="mt-3">
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                                            Lihat Detail
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {ProjectData.length > initialItems && (
                    <div className="mt-6 w-full flex justify-start">
                        <button
                            onClick={() => setShowAllProjects(true)}
                            className="btn-outline text-sm mt-2"
                        >
                            <ExternalLink className="w-4 h-4 inline-block mr-1" /> Lihat Semua Proyek
                        </button>
                    </div>
                )}

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Tech Stack Pills */}
                    <div data-aos="fade-up" data-aos-delay="200">
                        <h3 className="heading-serif text-sm text-[#7F011F] font-bold mb-4">Teknologi Saya</h3>
                        <div className="flex flex-wrap gap-2">
                            {techStacks.map((stack, index) => (
                                <span
                                    key={index}
                                    className="badge text-sm px-3 py-1.5"
                                >
                                    {stack.language}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div data-aos="fade-up" data-aos-delay="400">
                        <h3 className="heading-serif text-sm text-[#7F011F] font-bold mb-4">Kuis Ringkas</h3>
                        <div className="flex gap-3">
                            <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
                                <ExternalLink className="w-3 h-3 inline-block mr-1" /> 4 Proyek Selesai
                            </button>
                            <button className="btn-outline text-sm px-4 py-2 flex items-center gap-2">
                                <Code className="w-3 h-3 inline-block mr-1" /> 2 Tahun Pengalaman
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
