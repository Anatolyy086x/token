"use client";

import { appConfig } from "@/app.config";
import { Button } from "@/components/ui/button";
import { SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import { FaXTwitter } from "react-icons/fa6";
import { CustomUserButton } from "../../components/custom-user-button";

export function Header() {
  return (
    <header className="top-0  sticky z-20 shadow-sm border-b backdrop-blur-md backdrop-saturate-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          <div className="flex items-center text-xl md:text-2xl">
            {/* <Image src="/GENFT.svg" alt="Logo" width={42} height={42} /> */}
            cr7<span className="text-primary">.</span>vercel
            <span className="text-primary">.</span>com{" "}
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href={appConfig.socials.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-1 text-foreground hover:text-muted-foreground transition-colors"
            >
              <FaXTwitter className="h-7 w-7" />
            </Link>
            <SignedOut>
              <div className="flex space-x-2">
                <SignInButton mode="modal">
                  <Button
                    variant="default"
                    className="bg-primary hover:bg-primary/90"
                  >
                    Sign in
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button variant="outline">Sign up</Button>
                </SignUpButton>
              </div>
            </SignedOut>
            <SignedIn>
              <CustomUserButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  );
}
