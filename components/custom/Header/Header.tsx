"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Menu, PlusSquare } from "lucide-react";
import Link from "next/link";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import LoginForm from "../Authentication/Login-Form/LoginForm";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group">
            <p className="text-2xl sm:text-3xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                Ledger
              </span>
              <span className="text-gray-900 group-hover:text-emerald-600 transition-colors">
                ly
              </span>
            </p>
          </Link>

          {/* Right Side */}
          {/* <div>
          <Button className="cursor-pointer md:hidden" variant="outline">
            <Menu size={18} />
          </Button>
        </div> */}
          <div className="hidden md:flex items-center gap-3 sm:gap-4">
            <Link href="/create-transaction">
              <Button className="cursor-pointer" variant="default">
                <PlusSquare size={18} />
                <span className="hidden md:inline">Add Transaction</span>
              </Button>
            </Link>

            <Link href="/dashboard">
              <Button className="cursor-pointer" variant="outline">
                <LayoutDashboard size={18} />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>

            <Button
              className="cursor-pointer hidden sm:inline-flex"
              variant="outline"
              onClick={() => setOpen(true)}
            >
              Login / Signup
            </Button>
          </div>
          <Drawer
            direction="left"
            open={openDrawer}
            onOpenChange={setOpenDrawer}
          >
            <DrawerTrigger asChild>
              <Button className="md:hidden" variant="outline">
                <Menu size={18} />
              </Button>
            </DrawerTrigger>

            <DrawerContent className="p-6">
              <DrawerHeader>
                <DrawerTitle>
                  {" "}
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                    <span className="bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                      Ledger
                    </span>
                    <span className="text-gray-900 group-hover:text-emerald-600 transition-colors">
                      ly
                    </span>
                  </p>
                </DrawerTitle>
              </DrawerHeader>
              <div className="flex flex-col gap-4 mt-6">
                <Link href="/create-transaction">
                  <Button className="w-full">
                    <PlusSquare size={18} />
                    Add Transaction
                  </Button>
                </Link>

                <Link href="/dashboard">
                  <Button variant="outline" className="w-full">
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setOpen(true);
                    setOpenDrawer(false);
                  }}
                >
                  Login / Signup
                </Button>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </nav>
      {open && <LoginForm open={open} setOpen={setOpen} />}
    </>
  );
};

export default Header;
