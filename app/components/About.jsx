"use client"
import React, { useState, useTransition } from 'react';
import Image from 'next/image';
import aboutImage from "../../public/about.jpg";
import { TAB_DATA } from '../data';
import { motion } from 'framer-motion';

const variants = {
    default: { width: 0 },
    active: { width: "calc(100% - 0.75rem)" },
};

export const About = () => {
    const [tab, setTab] = useState("skills");
    const [isPending, startTransition] = useTransition();

    const handleTabChange = (id) => {
        startTransition(() => {
            setTab(id);
        });
    }

  return (
    <section id="about" className="container mt-10 mx-auto px-12 py-4">
        <div className="md:grid md:grid-cols-2 gap-8 py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="h-[400px] overflow-hidden relative"
            >
                <Image src={aboutImage} fill style={{objectFit:"cover"}} alt="about image" />
            </motion.div>
            <motion.div 
                className="mt-6 md:mt-0 text-left flex flex-col h-full"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-4xl font-bold mb-4">About Me</h2>
                <p className="text-base lg:text-lg">
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque, nam. Temporibus blanditiis voluptatem, omnis eaque ea inventore exercitationem repellendus nulla facere tenetur atque ab rem amet minima nesciunt laudantium perferendis?
                </p>

                <div className="flex flex-row justify-start mt-8">
                    {TAB_DATA.map(({id, title}) => (
                        <button key={id} onClick={() => handleTabChange(id)}>
                            <p className={`mr-3 font-semibold cursor-pointer hover:text-white 
                                ${tab === id ? "text-white" : "text-[#abd7be]"}`}
                            >
                                {title}
                            </p>
                            <motion.div 
                                animate={tab === id ? "active" : "default"}
                                variants={variants}
                                className="h-1 bg-[#00adb5] mt-2 mr-3"
                            />
                        </button>
                    ))}
                </div>

                <div className="mt-4">
                    <ul className="list-disc pl-4">
                        {TAB_DATA.find((t) => t.id === tab)?.content.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            </motion.div>
        </div>
    </section>
  )
}

export default About;
