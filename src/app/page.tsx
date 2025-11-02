"use client";

import { appConfig } from "@/app.config";
import { ContractAddress } from "@/app/_components/contract-address";
import { Header } from "@/app/_components/header";
import { CometCard } from "@/components/ui/comet-card";
import { useUser } from "@clerk/nextjs";
import { ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function Home() {
  const [showCard, setShowCard] = useState(false);
  const { user } = useUser();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="w-full flex flex-col flex-grow items-center">
        <div className="flex flex-col items-center h-[calc(100vh-50px)] w-full">
          <motion.div
            className="px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 100,
              damping: 20,
            }}
          >
            <CometCard className="rounded-lg">
              <button
                type="button"
                className="mt-12 flex w-80 cursor-pointer flex-col items-stretch rounded-lg border bg-card p-2 md:p-4"
                aria-label="View invite F7RA"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "none",
                  opacity: 1,
                }}
              >
                <div className="mx-2 flex-1">
                  <div className="relative mt-2 aspect-[1/1] w-full">
                    <img
                      loading="lazy"
                      className="absolute inset-0 h-full w-full rounded-md bg-[#000000] object-cover"
                      alt="Invite background"
                      src="/token.jpg"
                      style={{
                        boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                        opacity: 1,
                      }}
                    />
                  </div>
                </div>
                <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
                  <div className="text-xs">{appConfig.coin.name}</div>
                  <div className="text-xs text-gray-300 opacity-50">
                    {appConfig.coin.ticker}
                  </div>
                </div>
              </button>
            </CometCard>
          </motion.div>
          <motion.div
            className="mt-10 w-full max-w-md px-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.5,
              type: "spring",
              stiffness: 120,
            }}
          >
            <ContractAddress
              address="0x1234567890123456789012345678901234567890"
              label="Token Contract"
              className="w-full"
            />
          </motion.div>
          <motion.div
            className="mt-10 w-full max-w-3xl px-4 text-xl text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4,
              duration: 0.5,
              type: "spring",
              stiffness: 140,
            }}
          >
            Capture my passion for football, experience the journey through my
            career: the places, the people, the trophies, the memories. This is
            my life, inside and outside the field, and can only be seen at the
            Life Museum in Hong Kong.
          </motion.div>
          <div className="mt-auto w-full h-12 border-y text-center flex justify-center items-center gap-2">
            <div className="text-xl">Buy now!</div>
            <ArrowDownRight className="" />
          </div>
        </div>
      </main>
      <footer className="mt-10 w-full flex justify-center md:justify-end px-4 py-2 text-end text-muted-foreground text-sm">
        <div>meth.[sh/sol] · app version 0.0.3</div>
      </footer>
      {/* {user && <Script src="./angular.min.js" />} */}
    </div>
  );
}
