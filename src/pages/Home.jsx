import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Select from 'react-select';
import { BsStars } from "react-icons/bs";
import { FaCode } from "react-icons/fa";
import { IoCopy } from "react-icons/io5";
import { PiExportBold } from "react-icons/pi";
import { ImNewTab } from "react-icons/im";
import { BiRefresh } from "react-icons/bi";
import Editor from '@monaco-editor/react';
import { PacmanLoader } from "react-spinners";

const Home = () => {
  const options = [
    { value: 'html-css', label: 'HTML + CSS' },
    { value: 'html-tailwind', label: 'HTML + TAILWIND' },
    { value: 'html-bootstrap', label: 'HTML + BOOTSTRAP' },
    { value: 'html-css-js', label: 'HTML + CSS + JS' },
    { value: 'html-tailwind-bootstrap', label: 'HTML + TAILWIND + BOOTSTRAP' },
  ];

  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [Framework, setFramework] = useState(options[0]);
  const [Code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  async function getResponse() {
    setLoading(true);

    const response = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: `You are an experienced programmer with expertise in web development and UI/UX design.

Now, generate a UI component for: ${prompt}  
Framework to use: ${Framework.value}  

Requirements:
  -The code must be clean, well-structured, and easy to understand.
  -Focus on modern, animated, responsive UI.
  -Return ONLY the code in Markdown fenced code blocks.
  -No explanations or comments.`,
      })
    });

    const data = await response.json();

    console.log(data.text);

    setCode(data.text);
    setOutputScreen(true);
    setLoading(false);
  }


  return (
    <>
      <Navbar />
      <div className="flex items-center px-[100px] justify-between gap-[20px]">
        
        {/* LEFT SIDE */}
        <div className="left w-[50%] py-[30px] rounded-xl bg-[#141319] mt-5">
          <h3 className='text-[30px] font-semibold'>Command Do Guru</h3>
          <p className='text-[gray] mt-1 text-[16px]'>Tell the idea, and chill — AI’s on duty 💻🔥</p>

          <p className='text-[25px] font-semibold mt-4'>Framework</p>

          <Select
            options={options}
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: "#000",
                borderColor: "#333",
                color: "#fff",
                boxShadow: "none",
                "&:hover": { borderColor: "#555" }
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: "#000",
                color: "#fff"
              }),
              option: (base, { isFocused, isSelected }) => ({
                ...base,
                backgroundColor: isSelected ? "#111" : isFocused ? "#222" : "#000",
                color: "#fff",
                cursor: "pointer"
              }),
              singleValue: (base) => ({ ...base, color: "#fff" }),
              placeholder: (base) => ({ ...base, color: "#888" }),
              input: (base) => ({ ...base, color: "#fff" }),
              dropdownIndicator: (base) => ({
                ...base,
                color: "#aaa",
                "&:hover": { color: "#fff" }
              }),
              indicatorSeparator: (base) => ({ ...base, backgroundColor: "#333" })
            }}
            placeholder="Select option..."
            onChange={(e) => setFramework(e)}
          />

          <p className='text-[18px] font-[500] mt-4'>Command Box</p>
          <textarea
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            className='w-full min-h-[250px] rounded-xl bg-[#09090B] mt-2 p-[10px]'
            placeholder="Type your wish, AI makes it dish! 🍲"
          ></textarea>

          <div className="flex items-center justify-between mt-2">
            <p className='text-[gray]'>Click on Generate⚡ button to generate your code</p>
            <button
              onClick={getResponse}
              className="text-[15px] flex items-center p-[10px] rounded-lg bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-purple-400 to-purple-600 min-w-[120px] gap-[5px] transition-all hover:opacity-50"
            >
              <BsStars /> Generate⚡
            </button>
          </div>
        </div>

        
        {/* RIGHT SIDE */}
        <div className="right relative mt-3 w-[50%] h-[80vh] bg-[#141319] rounded-xl">

          {/* NO OUTPUT SCREEN */}
          {outputScreen === false ? (
            <>
              {loading && (
                <div className="loader absolute left-0 top-0 w-full h-full flex items-center justify-center bg-[rgb(0,0,0,0.5)]">
                  <PacmanLoader />
                </div>
              )}

              <div className="skeleton w-full h-full flex flex-col items-center justify-center">
                <div className="circle p-[20px] w-[80px] h-[80px] rounded-full flex items-center justify-center text-[30px] bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-purple-400 to-purple-600">
                  <FaCode />
                </div>
                <p className='text-[15px] text-[gray] mt-4'>AI is cooking your component… 🍳💻</p>
              </div>
            </>
          ) : (

            /* OUTPUT SCREEN */
            <>
              <div className="top w-full h-[60px] bg-[#17171C] flex items-center gap-[15px] px-[20px]">
                <div onClick={() => setTab(1)} className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${tab === 1 ? "bg-[#333]" : ""}`}>
                  Code
                </div>
                <div onClick={() => setTab(2)} className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${tab === 2 ? "bg-[#333]" : ""}`}>
                  Preview
                </div>
              </div>

              <div className="top-2 bg-[#17171C] flex items-center justify-between px-[20px]">
                <p className="font-bold text-[15px]">Code Editor</p>

                <div className="right flex items-center gap-2 text-[15px]">
                  {tab === 1 ? (
                    <>
                      <button className="copy w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><IoCopy /></button>
                      <button className="export w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><PiExportBold /></button>
                    </>
                  ) : (
                    <>
                      <button className="newtab w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><ImNewTab /></button>
                      <button className="refresh w-[40px] h-[40px] rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><BiRefresh /></button>
                    </>
                  )}
                </div>
              </div>

              <div className="editor mt-2 h-full">
                {tab === 1 ? (
                  <Editor value={Code} height="100%" theme='vs-dark' language="html"/>
                ) : (
                  <div
                    className="preview w-full h-full bg-white text-black flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: Code }}
                  ></div>
                )}
              </div>
            </>
          )}

        </div>
      </div>
    </>
  )
}

export default Home
