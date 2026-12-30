import ProjectCard from "./ProjectCard";
import drone1 from "./assets/drone1.png";
import drone2 from "./assets/drone2.JPG";
import ender3pro1 from "./assets/ender3pro1.JPG";
import ender3pro2 from "./assets/ender3pro2.JPG";
import arduinocar1 from "./assets/arduinocar1.JPG";
import arduinocar2 from "./assets/arduinocar2.JPG";
import arduinoboat1 from "./assets/arduinoboat1.jpeg";
import arduinoboat2 from "./assets/arduinoboat2.jpeg";
import weatherstation1 from "./assets/weatherstation1.jpeg";
import weatherstation2 from "./assets/weatherstation2.jpeg";
import scifair10th1 from "./assets/scifair10th1.jpeg";
import scifair10th2 from "./assets/scifair10th2.png";

function Projects() {
    return (
        <>
            {/* Skills */}
            <div id="Skills" className="min-h-screen w-full flex items-center justify-center px-10 py-20">
                <div className="
                    w-[90%]
                    p-12
                    rounded-3xl
                    bg-slate-950
                    border
                    transition-all duration-500
                    hover:scale-[1.03]
                    transition-shadow
                    duration-500
                    ease-out
                    border-1
                    hover:shadow-[8px_12px_30px_rgba(255,140,0,0.35),0_20px_45px_rgba(255,100,0,0.2),0_0_15px_rgba(255,255,255,0.4)]
                    hover:border-white/[0.25]
                ">
                    <h2 className="text-4xl font-bold text-slate-100 mb-10">
                        Skills + Experience
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                        {/* Aerospace & AI Research */}
                        <div>
                            <h3 className="text-2xl font-bold text-blue-300 mb-4">
                                Aerospace & AI Research
                            </h3>

                            <ul className="space-y-2 text-lg text-slate-300">
                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Libraries:
                                    </span>{" "}
                                    satkit, pymsis, basilisk, sb3
                                </li>

                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Modeling:
                                    </span>{" "}
                                    RK4 numerical analysis, atmospheric lookup, GAT reinforcement learning
                                </li>
                            </ul>
                        </div>

                        {/* Scientific Computing & Math */}
                        <div>
                            <h3 className="text-2xl font-bold text-blue-300 mb-4">
                                Scientific Computing & Math
                            </h3>

                            <ul className="space-y-2 text-lg text-slate-300">
                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Methods:
                                    </span>{" "}
                                    Polynomial root finding, differential equations, PyTorch tensors
                                </li>

                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Stack:
                                    </span>{" "}
                                    Python, PyTorch, OpenCV, Pandas
                                </li>
                            </ul>
                        </div>

                        {/* Robotics & FTC Leadership */}
                        <div>
                            <h3 className="text-2xl font-bold text-blue-300 mb-4">
                                Robotics & FTC Leadership
                            </h3>

                            <ul className="space-y-2 text-lg text-slate-300">
                                <li>
                                    <span className="text-slate-100 font-medium">
                                        FTC Team 14254 Lead Coder:
                                    </span>{" "}
                                    Java autonomous architecture, Pedro Pathing, and FTC CAD
                                </li>

                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Embedded:
                                    </span>{" "}
                                    Arduino-C++, ESP32/ESP8266, MPU9250, BMP280
                                </li>
                            </ul>
                        </div>

                        {/* Tools & Research Focus */}
                        <div>
                            <h3 className="text-2xl font-bold text-blue-300 mb-4">
                                Tools & Research Focus
                            </h3>

                            <ul className="space-y-2 text-lg text-slate-300">
                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Hardware:
                                    </span>{" "}
                                    Fusion 360, KiCad, Linux terminal
                                </li>

                                <li>
                                    <span className="text-slate-100 font-medium">
                                        Focus:
                                    </span>{" "}
                                    Astronomy, astrophysics, and orbital dynamics research.
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            {/* Projects */}
            <div id="Projects" className="w-full pb-20 space-y-12">
                <h2 className="text-4xl font-bold text-slate-100 text-center mb-10">
                    Projects
                </h2>
                <ProjectCard
                    title="Science Fair 10th: Spatially Aware Space Debris Collision Avoidance Using ESP32 Edge Hardware (Ongoing)"
                    description="Developing a PyTorch-accelerated physics simulation featuring a custom RK4 integrator and a NRLMSIS-2.1 atmosphere lookup model to train a Graph Attention Network (GAT) for orbital debris collision avoidance. Designed to deploy on ESP32 edge hardware with model weights under 10 KB."
                    github="https://github.com/BombasticBomb/leo-ml-satellite-simulation"
                    image1={scifair10th1}
                    image2={scifair10th2}
                    imageOnRight={true}
                    repo={true}
                />

                <ProjectCard
                    title="Custom Flight Controller Quadcopter (Ongoing)"
                    description="Building a custom drone from scratch using Arduino, MPU9250, and BMP280 sensors with custom PID stabilization. Features a video transmission system powered by a Raspberry Pi and USB camera."
                    github="https://github.com/BombasticBomb/Custom-Flight-Controller-Quadcopter-With-RaspberryPI-Cam"
                    image1={drone1}
                    image2={drone2}
                    imageOnRight={false}
                    repo={true}
                />
                <ProjectCard
                    title="Ender 3 Pro Restoration"
                    description="Restored a discarded Ender 3 Pro with a broken extruder system. After months of repair, it now serves as a reliable prototyping tool for drone components and rover parts."
                    github="#"
                    image1={ender3pro1}
                    image2={ender3pro2}
                    imageOnRight={true}
                    repo={false}
                />
                <ProjectCard
                    title="Arduino Bluetooth Car (Obstacle Detection + Solar Power)"
                    description="Expanded a basic Bluetooth RC car by adding a 20kHz ultrasonic sensor for obstacle detection and an onboard solar power bank. Presented at middle school science fairs."
                    github="#"
                    image1={arduinocar1}
                    image2={arduinocar2}
                    imageOnRight={false}
                    repo={false}
                />
                <ProjectCard
                    title="Arduino Boat (Bluetooth Controlled)"
                    description="Modified the Bluetooth car design into a watercraft using a lunchbox hull, 3D printed motor mounts, and mini drone propellers, controlled via the same Android app."
                    github="#"
                    image1={arduinoboat1}
                    image2={arduinoboat2}
                    imageOnRight={true}
                    repo={false}
                />
                <ProjectCard
                    title="NodeMCU ESP8266 Weather Station"
                    description="Built a 24/7 solar/temperature monitoring weather station using an ESP8266. Integrated with a local web dashboard and accessed globally via a Raspberry Pi running RustDesk."
                    github="#"
                    image1={weatherstation1}
                    image2={weatherstation2}
                    imageOnRight={false}
                    repo={false}
                />
            </div>
        </>
    );
}

export default Projects;