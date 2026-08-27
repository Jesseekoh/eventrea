"use client";

import Link from "next/link";
import { ButtonColorful } from "@/components/ui/button-colorful";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Discover Events,{" "}
                <span className="text-primary">Build Community</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Connect with like-minded people through unforgettable
                experiences. From local meetups to large conferences, find your
                next adventure here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <ButtonColorful
                  label="Create your first Event"
                >
                  Create Event
                </ButtonColorful>
              </div>
              <div className="pt-8 flex items-center gap-8 text-sm text-muted-foreground">
                <div>
                  <span className="text-2xl font-bold text-foreground">
                    10K+
                  </span>
                  <p className="mt-1">Active Users</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-foreground">
                    5K+
                  </span>
                  <p className="mt-1">Events Monthly</p>
                </div>
                <div>
                  <span className="text-2xl font-bold text-foreground">
                    100+
                  </span>
                  <p className="mt-1">Cities</p>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-48 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600" />
                  <div className="h-32 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600" />
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-32 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600" />
                  <div className="h-48 rounded-xl bg-gradient-to-br from-green-500 to-green-600" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}