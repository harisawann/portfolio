import { useEffect, useState } from 'react'
import profile from './assets/profile.png'
import { Link } from 'react-router-dom'
import Project from './Project';
import Tech from './Tech';
import About from './About';

const btn =
  "px-2 h-10 w-fit border-2 border-black rounded-lg bg-[#1e6091] hover:cursor-pointer hover:scale-110 hover:bg-[#006ba6] transition duration-100";
function Home() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  function mobile() {
    return (
      <div className="bg-[#184e77]  h-auto pt-10 pb-20 w-full flex flex-col items-center text-center px-5">
        <img
          src={profile}
          alt="profile"
          className="h-60  w-60 rounded-full mt-10 shadow-[2px_5px_30px_-10px_black]"
        />

        <div className=" mt-8">
          <div className="text-xl">Hello, I'm</div>
          <div className="text-4xl font-extrabold mt-2">HARIS REHMAN</div>
          <div className="text-2xl font-semibold mt-2">
            And I'm a Frontend Developer
          </div>
          <div className="text-lg mt-4">
            I'm a passionate Software Engineer and Web developer creating modern, responsive web applications.
          </div>

          <div className="mt-6 flex gap-4 justify-center">
            <button className={btn}>
              <Link to="/about">About me</Link>
            </button>
            <button className={btn}>Contact us</button>
          </div>
        </div>
      </div>
    );
  }

  function pc() {
    return (
      <div className="bg-[#184e77] h-screen w-full flex">
        <img
          src={profile}
          alt="profile"
          className="h-90 w-90 object-cover rounded-[50%] ml-20 mt-30 shadow-[2px_5px_30px_-10px_black]"
        />

        <div className="h-100 w-200 mt-30">
          <div className="px-20 text-xl mt-10">Hello, I'm</div>
          <div className="text-5xl px-20 font-extrabold">HARIS REHMAN</div>
          <div className="text-3xl px-20 font-semibold">
            And I'm a Frontend Developer
          </div>
          <div className="px-20 text-xl mt-3">
            I'm a passionate Software Engineer and Web developer creating modern, responsive web applications.
          </div>

          <div className="px-20 mt-10">
            <button className={`${btn} mr-2`}>
              <Link to="/about">About me</Link>
            </button>
            <button className={`${btn} ml-2`}>Contact us</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {isMobile ? mobile() : pc()}
      <Project />
      <Tech />
      <About />
    </>
  )
}

export default Home;