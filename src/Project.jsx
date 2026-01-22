import { useEffect, useState } from "react";

const container =
    "border-0 border-black my-4 h-70 w-80 rounded-xl text-center text-3xl font-semibold pt-10 bg-cover bg-center hover:shadow-[2px_5px_20px_-2px_#0e1d28] hover:cursor-pointer transition duration-300 delay-50 hover:translate-y-1 hover:translate-x-1";

function Project() {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    function mobile() {
        return (
            <div className="bg-[#184e77] w-full min-h-screen flex justify-center px-5">
                <div className="w-full max-w-[600px]">
                    <p className="text-4xl font-extrabold mt-10 text-center">
                        Projects
                    </p>

                    <div className="mt-10 flex flex-col items-center gap-6">
                        <div className={`${container} bg-[url('./assets/ecommerce.png')]`} />
                        <div className={`${container} bg-[url('./assets/calculator.png')]`} />
                    </div>
                </div>
            </div>
        );
    }

    function pc() {
        return (
            <div className="bg-[#184e77] w-full h-120 flex justify-center overflow-x-hidden">
                <div className="w-250 pr-20">
                    <p className="text-5xl font-extrabold mt-10">
                        Projects
                    </p>

                    <div className="mt-15 flex justify-between">
                        <div className={`${container} bg-[url('./assets/ecommerce.png')]`} />
                        <div className={`${container} bg-[url('./assets/calculator.png')]`} />
                    </div>
                </div>
            </div>
        );
    }

    return isMobile ? mobile() : pc();
}

export default Project;
