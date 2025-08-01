"use client";
import React from 'react';
import Image from 'next/image';
import profile from "../../public/hero.jpg";
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto mt-32 flex flex-col items-center justify-center gap-4">
        <div className="rounded-full bg-[#1f1f1f] w-[200px] h-[200px] relative overflow-hidden flex align-middle">
            <Image 
                src={profile}
                alt="profile image"
                className="object-cover w-full"
            />
        </div>
        <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3">
            Hi I'm Alex SEO
        </h3>
        <div className="text-3xl sm:text-6xl lg:text-[66px] font-bold">
            <TypeAnimation
                sequence={[
                    "Super SEO",
                    1500,
                    "Very Long",
                    1500,
                    "Very Expensive",
                    1500,
                ]}
                wrapper="span"
                speed={200}
                repeat={Infinity}
            />
        </div>
        <p className="text-gray-400 max-w-2xl mx-auto">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque, nam. Temporibus blanditiis voluptatem, omnis eaque ea inventore exercitationem repellendus nulla facere tenetur atque ab rem amet minima nesciunt laudantium perferendis?
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <a href="" className="px-10 py-3 rounded-full border border-white bg-[#1f1f1f] text-white flex items-center gap-2">
                Contact Me
            </a>
            <a href="" className="px-10 py-3 rounded-full border border-gray-500 flex items-center gap-2">
                My Resume
            </a>
        </div>
    </div>
  )
}

export default Hero