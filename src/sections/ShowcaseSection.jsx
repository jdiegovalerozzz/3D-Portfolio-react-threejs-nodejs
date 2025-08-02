import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {

    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

   
    

    useGSAP(() => {
         const projects = [project1Ref.current, project2Ref.current, project3Ref.current];   

        projects.forEach((card, index) => {
        gsap.fromTo(card, 
            {
                y: 50, opacity: 0
            },
            {
                y: 0, opacity: 1, duration: 1, delay: 0.3 * (index + 1),
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom -=100",
            }
        }
        );
    });
        gsap.fromTo(sectionRef.current, 
            { opacity: 0 },
            { 
                opacity: 1, 
                duration: 1.5,  }
            )
    }, [])

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div className="first-project-wrapper" ref={project1Ref}>
            <div className="image-wrapper">
              <img src="/images/havenfoto.png" alt="" />
            </div>
            <div className="text-content">
              <h2>
                All-in-one project management tool, User-Friendly called Haven
              </h2>
              <p className="text-white-50 md:text-xl">
                A fullstack app built with React, Node.js, Express, and
                PostgreSQL.
              </p>
            </div>
          </div>
            <div className="project-list-wrapper">
                <div className="project" ref={project2Ref}>
                    <div className="image-wrapper bg-[#ffefdb]">
                        <img src="/images/breadboardfoto.png" alt="Breadboard" />
                    </div>
                    <h2>Cute note management platform</h2>
                </div>

                <div className="project" ref={project3Ref}>
                    <div className="image-wrapper bg-[#619e1c]">
                        <img src="/images/boxingfoto.png" alt="Boxing" />
                    </div>
                    <h2>Atari boxing game using HTML-Canvas</h2>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
