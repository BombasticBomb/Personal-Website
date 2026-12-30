import './index.css';
import profilePic from './assets/hero.jpg';

function Hero() {
    return (<>
        <div id="Home" className="
        min-h-screen 
        w-full 
        flex 
        items-center 
        justify-center 
        px-10 
        ">
            
            <div className="
                w-[90%]
                flex items-center justify-between
                gap-16
                p-12
                rounded-3xl
                bg-[rgba(0,15,30,0.97)]
                hover:shadow-[8px_12px_30px_rgba(255,140,0,0.35),0_20px_45px_rgba(255,100,0,0.2)]
                border
                hover:border-white/[0.25]
                transition-all
                duration-500
                ease-out
                hover:-translate-y-2
            ">

                {/* Bio */}
                <div className="w-[55%]">
                    <h2 className="text-2xl font-medium text-blue-400 mb-2">
                        Hi,
                    </h2>

                    <h1 className="text-5xl font-bold text-slate-100">
                        I am Ahmad Farzad Taquee
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-slate-300">
                        I'm a high school student and developer building hardware and software systems, combining sensors, low-level code, and robotics. My research centers on scientific computing, orbital mechanics, and computational astronomy & astrophysics—focusing on machine learning, GPU acceleration for space debris collision avoidance, and embedded memory optimization.
                    </p>

                    <p className="mt-4 text-lg leading-relaxed text-slate-300">
                        Explore the website to check out my work, and feel free to contact me for anything!
                    </p>
                </div>

                {/* Image */}
                <div className="w-[40%] flex justify-center">
                    <img 
                        src={profilePic}
                        alt="Profile"
                        className="
                            w-[25vw]
                            h-[25vw]
                            max-w-[400px]
                            max-h-[400px]
                            rounded-full
                            object-cover
                            border-2
                            border-purple-400
                            transition-all duration-500
                            hover:scale-[1.03]
                            transition-shadow
                            duration-500
                            ease-out
                            hover:shadow-[8px_12px_30px_rgba(255,140,0,0.35),0_20px_45px_rgba(255,100,0,0.2),0_0_15px_rgba(255,255,255,0.4)]
                        "
                    />
                </div>

            </div>

        </div>
    </>);
}

export default Hero;