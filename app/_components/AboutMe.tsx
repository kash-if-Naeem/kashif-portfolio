'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 70%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade">
                    Experienced Software Developer | 6+ Years in Full Stack &
                    Automation
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade">
                    dev.kashifnaeem@gmail.com
                </p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-5">
                        <p className="text-5xl slide-up-and-fade">
                            Hi, I&apos;m Kashif.
                        </p>
                    </div>
                    <div className="md:col-span-7">
                        <div className="text-lg text-muted-foreground max-w-[600px]">
                            <p className="slide-up-and-fade">
                                I am a passionate software developer with over 6
                                years of experience delivering robust, scalable,
                                and user-centric solutions. My expertise spans
                                frontend and backend development, mobile, automation,
                                and testing, with work across Angular, React,
                                Svelte, Next.js, .NET and Flutter.
                            </p>
                            <p className="mt-3 slide-up-and-fade">
                                I have delivered 11+ projects, from enterprise
                                platforms for non-profit organizations to public
                                products like ConfigGuard and Kitpulse,
                                collaborating with cross-functional teams to
                                drive business value. My approach emphasizes
                                clean code, automation, and continuous
                                improvement.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
