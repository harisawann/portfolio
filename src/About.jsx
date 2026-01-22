import { useEffect, useState } from "react";

function About() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    function mobile() {
        return (
            <div className="bg-[#184e77] min-h-[calc(100vh-80px)] overflow-hidde w-full py-20 flex justify-center px-5">
                <div className="w-full max-w-[600px]">
                    <p className="text-4xl font-extrabold mt-10 text-center">
                        About ME
                    </p>
                    <p className="mt-5 pl-2 text-lg leading-relaxed text-center">
                        I’m Haris, a web developer passionate about creating responsive and user-friendly websites.
                        I love turning ideas into simple, elegant web solutions using modern tools like React and
                        Tailwind CSS. Beyond coding, I constantly explore new tools and frameworks to improve my
                        skills and deliver high-quality results for every project I work on.
                    </p>
                </div>
            </div>
        );
    }

    function pc() {
        return (
            <div className="bg-[#184e77] w-full h-150 flex items-center justify-center overflow-x-hidden">
                <div className="pr-25 w-250 h-100">
                    <p className="text-5xl font-extrabold mt-10">
                        About ME
                    </p>
                    <p className="pl-15 mt-5 text-xl leading-loose">
                        I’m Haris, a web developer passionate about creating responsive and user-friendly websites.
                        I love turning ideas into simple, elegant web solutions using modern tools like React and
                        Tailwind CSS. Beyond coding, I constantly explore new tools and frameworks to improve my
                        skills and deliver high-quality results for every project I work on.
                    </p>
                </div>
            </div>
        );
    }

    return isMobile ? mobile() : pc();
}

export default About;
