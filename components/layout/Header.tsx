// components/Header.tsx
"use client";
import { FC, useState } from "react";
import { Search, Plus, User, HamIcon, HamburgerIcon, Hamburger, LucideHamburger, Menu, UserPlus, Mic, CalendarPlus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import Dropdown from "../ui/Dropdown"
import Modal from "../ui/Modal";

const Header: FC = () => {
    const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  const handleSave = () => {
    console.log("New Client:", name);
    setOpen(false);
    setName("");
  };
    const handleNewClient = (clientData: { name: string; email?: string }) => {
    console.log("New Client Added:", clientData);
    // Here you can save to your database or state
  };
  return (
    <>
    <header className="w-full h-14 bg-white border-b flex items-center justify-between px-4 shadow-sm">
      {/* Left - Logo */}
      <div className="flex items-center space-x-2">
        <span className="text-lg font-bold text-gray-800">PodPilot</span>
      </div>

      {/* Middle - Search */}
      <div className="hidden sm:flex items-center bg-gray-100 rounded-lg px-3 py-1 w-1/3">
        <Search className="w-4 h-4 text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent p-2 flex-1 outline-none text-sm text-gray-700"
        />
      </div>

      {/* Right - Quick Add + Profile */}
      
      <div className="hidden sm:flex items-center space-x-4  ">
  
<Dropdown />
  
        <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
          <User className="w-5 h-5 text-gray-600" />
        </button>
        
      </div>
      <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 md:hidden">
          <Menu className="w-5 h-5 text-gray-600" />
        </button>
    </header>
    </>
  );
};

export default Header;
