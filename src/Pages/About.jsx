import React, { useEffect, useState, memo, useMemo } from "react";
import { FileText, Code, ArrowUpRight } from "lucide-react";
import AOS from 'aos';
import 'aos/dist/aos.css';

// Memoized Components
const Header = memo(() => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <h2
      className="heading-serif text-4xl md:text-5xl font-bold text-[#7F011F] leading-[1.2]"
      data-aos="zoom-in-up"
      data-aos-duration="600"
    >
      Tentang Saya
    </h2>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 sm:py-0 sm:pb-0 p-0 py-2 pb-2">
    <div
      className="relative group"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 overflow-hidden border-2 border-[#7F011F] transform transition-all duration-700 group-hover:scale-105">
        <img
          src="/Photo.jpeg"
          alt="Profile"
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
    </div>
  </div>
));

const StatCard = memo(({ value, label, description }) => (
  <div data-aos="fade-up" data-aos-duration={1300} className="relative group">
    <div className="relative z-10 card p-6 overflow-hidden transition-all duration-300 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div className="w-16 h-16 flex items-center justify-center border-2 border-[#7F011F] transition-transform group-hover:rotate-6">
          <Code className="w-8 h-8 text-[#7F011F]" />
        </div>
        <span
          className="heading-serif text-4xl font-bold text-[#7F011F]"
          data-aos="fade-up-left"
          data-aos-duration="1500"
          data-aos-anchor-placement="top-bottom"
        >
          {value}
        </span>
      </div>
      <div>
        <p
          className="text-sm uppercase tracking-wider text-[#2B1418] mb-2"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-anchor-placement="top-bottom"
        >
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p
            className="text-xs text-[#2B1418]"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-anchor-placement="top-bottom"
          >
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-[#7F011F] group-hover:text-[#2B1418] transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

const AboutPage = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    YearExperience: 0,
  });

  useEffect(() => {
    const updateStats = () => {
      const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");

      const startDate = new Date("2024-11-01");
      const today = new Date();
      const experience = today.getFullYear() - startDate.getFullYear() -
        (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);

      setStats({
        totalProjects: storedProjects.length,
        YearExperience: experience,
      });
    };

    updateStats();

    window.addEventListener('storage', updateStats);
    window.addEventListener('portfolioDataUpdated', updateStats);

    return () => {
      window.removeEventListener('storage', updateStats);
      window.removeEventListener('portfolioDataUpdated', updateStats);
    };
  }, []);

  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false,
      });
    };

    initAOS();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const { totalProjects, YearExperience } = stats;

  const statsData = useMemo(() => [
    {
      value: totalProjects,
      label: "Proyek Selesai",
      description: "Proyek nyata yang telah diselesaikan",
      animation: "fade-right",
    },
    {
      value: YearExperience,
      label: "Tahun Pengalaman",
      description: "Pengalaman nyata membangun web",
      animation: "fade-left",
    },
  ], [totalProjects, YearExperience]);

  return (
    <div
      className="h-auto pb-[10%] px-[5%] sm:px-[5%] lg:px-[10%] mt-10" id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7F011F]"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="block mt-2 text-[#2B1418]"
                data-aos="fade-right"
                data-aos-duration="1300"
                itemProp="name"
              >
                Vidi Septian Hadiwibowo
              </span>
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl leading-relaxed text-justify pb-4 sm:pb-0 text-[#2B1418]"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              Saya adalah Front-End Developer berusia 16 tahun dengan 2 tahun pengalaman. Saya berfokus pada pembuatan antarmuka web yang cepat, fungsional, dan rapi untuk kebutuhan bisnis maupun produk digital.
            </p>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-4 lg:px-0 w-full">
              <a href="https://drive.google.com/file/d/1goNR6dj9qyHZXe6z9tSFMWdZjpekptxf/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="w-full lg:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="800"
                  className="btn-primary w-full lg:w-auto sm:px-6 py-3 text-center font-medium transition-all duration-300 hover:scale-[1.02] flex items-center justify-center lg:justify-start gap-2"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> Unduh CV
                </button>
              </a>
              <a href="#Portofolio" className="w-full lg:w-auto">
                <button
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="btn-outline w-full lg:w-auto sm:px-6 py-3 text-center font-medium transition-all duration-300 hover:scale-[1.02] flex items-center justify-center lg:justify-start gap-2"
                >
                  <Code className="w-4 h-4 sm:w-5 sm:h-5" /> Lihat Proyek
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </a>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);
