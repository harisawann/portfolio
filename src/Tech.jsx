import { useEffect, useState } from "react";

const bar = "w-full bg-gray-300 h-4 rounded-full";

function Tech() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    function mobile() {
        return (
            <div className="bg-[#184e77] min-h-[calc(100vh-80px)] overflow-hidde w-full h-auto px-5">
                <p className="text-4xl pt-10 font-extrabold text-center">
                    Technologies
                </p>

                <div className="mt-10 space-y-6">
                    <TechBar name="HTML" color="#E34F26" width="w-[99%]" />
                    <TechBar name="Tailwind CSS" color="#1572B6" width="w-[90%]" />
                    <TechBar name="JavaScript" color="#F7DF1E" width="w-[80%]" />
                    <TechBar name="ReactJS" color="#0496ff" width="w-[75%]" />
                    <TechBar name="NodeJS" color="#008000" width="w-[20%]" />
                </div>
            </div>
        );
    }

    function pc() {
        return (
            <div className="bg-[#184e77] w-full h-120 flex justify-center overflow-x-hidden">
                <div className="w-250 pr-20">
                    <p className="text-5xl font-extrabold mt-10">
                        Technologies
                    </p>

                    <div className="pl-15 mt-8 space-y-4">
                        <TechBar name="HTML" color="#E34F26" width="w-[99%]" />
                        <TechBar name="Tailwind CSS" color="#1572B6" width="w-[90%]" />
                        <TechBar name="JavaScript" color="#F7DF1E" width="w-[80%]" />
                        <TechBar name="ReactJS" color="#0496ff" width="w-[75%]" />
                        <TechBar name="NodeJS" color="#008000" width="w-[20%]" />
                    </div>
                </div>
            </div>
        );
    }

    return isMobile ? mobile() : pc();
}

function TechBar({ name, color, width }) {
    return (
        <>
            <h3 className="text-xl font-semibold mb-2">{name}</h3>
            <div className={bar}>
                <div
                    className={`h-4 rounded-full ${width}`}
                    style={{ backgroundColor: color }}
                />
            </div>
        </>
    );
}

export default Tech;
