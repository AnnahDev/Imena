"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ArrowRight, Download, Palette, FileText, Cake, Heart, Users, CalendarDays, Flame } from "lucide-react"

interface LandingHeroProps {
  onGetStarted: () => void
}

export function LandingHero({ onGetStarted }: LandingHeroProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
     
      <header className="flex items-center justify-between px-6 py-4 lg:px-12 border-b border-border">
        <div className="flex items-center gap-2.5">
          <Image
            src="/imena-logo.png"
            alt="Imena Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-lg font-semibold tracking-tight text-foreground font-serif">
            Imena Paper Pop
          </span>
        </div>
        <Button onClick={onGetStarted} size="sm">
          Create Invitation
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center py-16">
        <div className="max-w-3xl mx-auto">
          
          <div className="flex items-center justify-center gap-3 mb-8">
            {[
              { icon: <Cake className="w-4 h-4" />, label: "Birthday" },
              { icon: <Heart className="w-4 h-4" />, label: "Valentine" },
              { icon: <Users className="w-4 h-4" />, label: "Gathering" },
              { icon: <CalendarDays className="w-4 h-4" />, label: "Saturday" },
              { icon: <Flame className="w-4 h-4" />, label: "Kwibuka" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </div>
            ))}
          </div>

          <p className="text-sm font-medium uppercase tracking-widest text-primary mb-4">
          
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-foreground text-balance leading-tight">
            Imena Paper Pop,{" "}
            <span className="text-primary">Celebrate Your Days in Style.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
          
Create heirloom-quality invitations for life’s most treasured occasions — effortlessly, in minutes.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button onClick={onGetStarted} size="lg" className="text-base px-8 py-6">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="text-base px-8 py-6 bg-transparent" onClick={onGetStarted}>
              Browse Templates
            </Button>
          </div>
        </div>

        {/* Preview cards */}
        <div className="mt-16 max-w-4xl w-full mx-auto">
          <div className="grid grid-cols-3 gap-4">
            {/* Mini preview cards showing template styles */}
            <PreviewMiniCard
              headerBg="#1C1510"
              accentColor="#B8860B"
              surfaceTint="#FBF3E0"
              label="Birthday"
              borderStyle="double"
            />
            <PreviewMiniCard
              headerBg="#9B1B30"
              accentColor="#9B1B30"
              surfaceTint="#FDF0F2"
              label="Valentine's"
              borderStyle="elegant"
            />
            <PreviewMiniCard
              headerBg="#111111"
              accentColor="#1A1A2E"
              surfaceTint="#EEEEEE"
              label="Kwibuka"
              borderStyle="solemn"
            />
          </div>
        </div>
      </main>

      {/* Feature Cards */}
      <section className="px-6 pb-16 lg:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Palette className="w-6 h-6" />}
            title="Choose a Template"
            description="Pick from 11 beautifully designed templates across 5 event categories, each with a unique visual style."
          />
          <FeatureCard
            icon={<FileText className="w-6 h-6" />}
            title="Fill in Details"
            description="Add your event title, date, time, location, and agenda. See your invitation come to life in real-time preview."
          />
          <FeatureCard
            icon={<Download className="w-6 h-6" />}
            title="Download & Share"
            description="Export your polished invitation as a PDF, ready to print or share digitally with family members."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6 lg:px-12">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>Imena Paper Pop - Imena Dev Team Hackathon</p>
          <p>Made with care for the Imena Family</p>
        </div>
      </footer>
    </div>
  )
}

function PreviewMiniCard({
  headerBg,
  accentColor,
  surfaceTint,
  label,
  borderStyle,
}: {
  headerBg: string
  accentColor: string
  surfaceTint: string
  label: string
  borderStyle: "double" | "elegant" | "solemn"
}) {
  return (
    <div className="rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
      {borderStyle === "double" && (
        <div className="h-1" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
      )}
      {borderStyle === "elegant" && <div className="h-0.5" style={{ backgroundColor: accentColor }} />}
      {borderStyle === "solemn" && <div className="h-0.5" style={{ backgroundColor: accentColor }} />}

      <div className="px-4 py-5 text-center" style={{ backgroundColor: headerBg }}>
        <div className="w-6 h-6 rounded-full mx-auto mb-2 opacity-30" style={{ border: `1px solid ${accentColor === "#1A1A2E" ? "#888" : accentColor}` }} />
        <p className="text-xs font-serif font-bold" style={{ color: accentColor === "#1A1A2E" ? "#E8E8E8" : `${accentColor}` === "#9B1B30" ? "#FFF0F3" : "#F5E6C8" }}>
          {label}
        </p>
      </div>
      <div className="px-4 py-3" style={{ backgroundColor: surfaceTint }}>
        <div className="h-1.5 rounded-full w-full mb-1.5" style={{ backgroundColor: `${accentColor}15` }} />
        <div className="h-1.5 rounded-full w-3/4 mb-1.5" style={{ backgroundColor: `${accentColor}10` }} />
        <div className="h-1.5 rounded-full w-1/2" style={{ backgroundColor: `${accentColor}08` }} />
      </div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
