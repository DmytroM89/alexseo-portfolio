"use client"
import Image from 'next/image';
import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data';
import Link from 'next/link';
import { CodeBracketIcon, GlobeAltIcon } from '@heroicons/react/24/solid';
import { AnimatePresence, motion } from 'framer-motion';

const Projects = () => {
    const [tag, setTag] = useState("All");
    const filteredProjects = PROJECTS_DATA.filter((project) => project.tag.includes(tag));

  return (
    <section id="projects" className="container mt-10 mx-auto px-12 py-4">
        <h2 className="text-center text-4xl font-bold mt-4 mb-8 md:mb-12">My Projects</h2>

        <div className="flex flex-row justify-center items-center gap-2 py-6">
            {["All", "Web", "Mobile"].map((tagName) => (
                <button key={tagName} className={`${tag === tagName
                    ? "text-white border-[#00adb5]"
                    : "text-[#adb7be] border-slate-600 hover:border-white"
                } rounded-full border-2 px-6 py-3 text-xl cursor-pointer`}
                onClick={() => setTag(tagName)}
                >
                    {tagName}
                </button>
            ))}
        </div>

        <ul className="grid md:grid-cols-3 gap-8 md:gap-12">
            <AnimatePresence>
                {filteredProjects.map((project, index) => (
                <motion.li 
                    key={project.id} 
                    layout
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.25 }}
                >
                    <div className="h-52 md:h-72 rounded-t-xl relative group overflow-hidden">
                        <Image 
                            src={project.image}
                            alt="project image"
                            fill
                            className="absolute"
                            style={{objectFit:"cover"}}
                        />

                        <div className="overlay items-center justify-center absolute top-0 left-0 w-full flex h-full opacity-0 bg-opacity-0 group-hover:opacity-90 group-hover:bg-[#181818] transition-all duration-300 ease-in-out">
                            <Link href={project.gitUrl} className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#adb7be] hover:border-white group/link">
                                <CodeBracketIcon className="h-10 w-10 text-[#adb7be] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/link:text-white" /> 
                            </Link>
                            <Link href={project.previewUrl} className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#adb7be] hover:border-white group/link">
                                <GlobeAltIcon className="h-10 w-10 text-[#adb7be] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/link:text-white" /> 
                            </Link>
                        </div>
                    </div>
                    
                    <div className="text-white rounded-b-xl py-6 px-4">
                        <h5 className="text-xl font-semibold">{project.title}</h5>
                        <p className="text-[#adb7be]">{project.description}</p>
                    </div>
                </motion.li>
            ))}
            </AnimatePresence>
        </ul>
    </section>
  )
}

export default Projects