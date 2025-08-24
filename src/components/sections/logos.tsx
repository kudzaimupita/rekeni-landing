"use client";

import { Section } from "@/components/section";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiUsers,
  FiBarChart2,
  FiPackage,
  FiCheckSquare,
  FiUser,
  FiHeadphones,
  FiTrendingUp,
  FiMail,
  FiFolder,
  FiMessageCircle,
  FiFileText,
  FiCreditCard
} from "react-icons/fi";

const companies = [
  { icon: FiUsers, text: "CRM System" },
  { icon: FiBarChart2, text: "Analytics" },
  { icon: FiPackage, text: "Inventory" },
  { icon: FiCheckSquare, text: "Project Tracker" },
  { icon: FiUser, text: "HR Portal" },
  { icon: FiHeadphones, text: "Support Desk" },
];

const companies2 = [
  { icon: FiTrendingUp, text: "Sales Pipeline" },
  { icon: FiMail, text: "Email Tool" },
  { icon: FiFolder, text: "File Manager" },
  { icon: FiMessageCircle, text: "Team Chat" },
  { icon: FiFileText, text: "Reports" },
  { icon: FiCreditCard, text: "Billing" },
];

export function Logos() {
  const [currentSet, setCurrentSet] = useState(companies);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSet((prev) => (prev === companies ? companies2 : companies));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="logos">
      <div className="border-x border-t">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
          {companies.map((_, idx) => {
            const item = currentSet[idx];
            const IconComponent = item.icon;

            return (
              <div
                key={idx}
                className="flex group items-center justify-center p-4 border-r border-t last:border-r-0 sm:last:border-r md:[&:nth-child(3n)]:border-r md:[&:nth-child(6n)]:border-r-0 md:[&:nth-child(3)]:border-r [&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+3)]:border-t-0 sm:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(-n+6)]:border-t-0 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      duration: 0.5,
                      ease: "easeInOut",
                      delay: Math.random() * 0.5,
                    }}
                    className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-200 text-slate-300"
                  >
                    <IconComponent className="h-6 w-6" />
                    <span className="text-xs font-medium text-center">{item.text}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}