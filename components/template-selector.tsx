"use client"

import React from "react"
import { useState } from "react"
import Image from "next/image"
import {
  templates,
  categoryLabels,
  categoryDescriptions,
  type Template,
  type TemplateCategory,
} from "@/lib/templates"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Cake,
  Heart,
  Users,
  CalendarDays,
  Flame,
  Sparkles,
  ArrowLeft,
  Check,
} from "lucide-react"

const categoryIcons: Record<TemplateCategory, React.ReactNode> = {
  birthday: <Cake className="w-4 h-4" />,
  valentine: <Heart className="w-4 h-4" />,
  "tuesday-gathering": <Users className="w-4 h-4" />,
  "saturday-gathering": <CalendarDays className="w-4 h-4" />,
  commemoration: <Flame className="w-4 h-4" />,
}

const templateIcons: Record<string, React.ReactNode> = {
  cake: <Cake className="w-6 h-6" />,
  sparkles: <Sparkles className="w-6 h-6" />,
  heart: <Heart className="w-6 h-6" />,
  users: <Users className="w-6 h-6" />,
  calendar: <CalendarDays className="w-6 h-6" />,
  flame: <Flame className="w-6 h-6" />,
}

interface TemplateSelectorProps {
  onSelect: (template: Template) => void
  onBack: () => void
  selectedId?: string
}

export function TemplateSelector({ onSelect, onBack, selectedId }: TemplateSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory | "all">("all")

  const categories = Object.keys(categoryLabels) as TemplateCategory[]
  const filteredTemplates =
    activeCategory === "all"
      ? templates
      : templates.filter((t) => t.category === activeCategory)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-4 px-6 py-4 lg:px-12 border-b border-border bg-card">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Image
          src="/imena-logo.png"
          alt="Imena"
          width={36}
          height={36}
          className="rounded-lg hidden sm:block"
        />
        <div>
          <h1 className="text-xl font-semibold font-serif text-foreground">Choose Your Template</h1>
          <p className="text-sm text-muted-foreground">Select a design that fits your event</p>
        </div>
      </header>

      {/* Category Filters */}
      <div className="px-6 py-4 lg:px-12 border-b border-border bg-card">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory("all")}
            className={activeCategory !== "all" ? "bg-transparent" : ""}
          >
            All Templates
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className={`gap-2 ${activeCategory !== cat ? "bg-transparent" : ""}`}
            >
              {categoryIcons[cat]}
              {categoryLabels[cat]}
            </Button>
          ))}
        </div>
        {activeCategory !== "all" && (
          <p className="mt-3 text-sm text-muted-foreground">
            {categoryDescriptions[activeCategory]}
          </p>
        )}
      </div>

      {/* Template Grid */}
      <main className="flex-1 px-6 py-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedId === template.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </main>
    </div>
  )
}

function TemplateCard({
  template,
  isSelected,
  onSelect,
}: {
  template: Template
  isSelected: boolean
  onSelect: (t: Template) => void
}) {
  const { colors } = template
  return (
    <button
      type="button"
      onClick={() => onSelect(template)}
      className={`group relative text-left rounded-xl border-2 overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 ${
        isSelected
          ? "border-primary ring-2 ring-primary/20"
          : "border-border hover:border-primary/40"
      }`}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg">
          <Check className="w-4 h-4 text-primary-foreground" />
        </div>
      )}

      {/* Template Preview Mini - styled per template */}
      <div className="relative overflow-hidden" style={{ backgroundColor: colors.bg }}>
        {/* Top accent */}
        {template.style === "regal" && (
          <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${colors.bg}, ${colors.accent}, ${colors.secondaryAccent}, ${colors.accent}, ${colors.bg})` }} />
        )}
        {template.style === "festive" && (
          <div className="h-2 flex">
            {[colors.accent, colors.secondaryAccent, colors.border, colors.accent, colors.secondaryAccent, colors.border].map((c, i) => (
              <div key={i} className="flex-1" style={{ backgroundColor: c }} />
            ))}
          </div>
        )}
        {template.style === "modern" && (
          <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: colors.accent }} />
        )}
        {(template.style === "solemn" || template.style === "minimal") && (
          <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
        )}
        {template.style === "elegant" && (
          <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
        )}
        {template.style === "garden" && (
          <div className="h-1" style={{ backgroundColor: colors.accent }} />
        )}
        {template.style === "classic" && (
          <>
            <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
            <div className="h-0.5" style={{ backgroundColor: colors.bg }} />
            <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
          </>
        )}

        {/* Header area */}
        <div
          className="px-5 pt-6 pb-5 flex flex-col items-center justify-center gap-2 min-h-[140px] relative"
          style={{ backgroundColor: colors.headerBg, color: colors.headerText }}
        >
          {/* Decorative elements based on style */}
          {template.style === "regal" && (
            <>
              <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 opacity-30">
                <div className="w-4 h-px" style={{ backgroundColor: colors.secondaryAccent }} />
                <div className="w-1 h-1 rotate-45" style={{ backgroundColor: colors.secondaryAccent }} />
                <div className="w-6 h-px" style={{ backgroundColor: colors.secondaryAccent }} />
                <div className="w-1 h-1 rotate-45" style={{ backgroundColor: colors.secondaryAccent }} />
                <div className="w-4 h-px" style={{ backgroundColor: colors.secondaryAccent }} />
              </div>
            </>
          )}

          {template.style === "festive" && (
            <>
              <div className="absolute top-3 left-4 w-2 h-2 rounded-full opacity-20" style={{ backgroundColor: colors.secondaryAccent }} />
              <div className="absolute top-5 right-6 w-1.5 h-1.5 rounded-full opacity-25" style={{ backgroundColor: colors.border }} />
              <div className="absolute bottom-4 left-8 w-1.5 h-1.5 rounded-full opacity-15" style={{ backgroundColor: colors.headerText }} />
            </>
          )}

          {template.style === "garden" && (
            <>
              <svg className="absolute top-0 left-0 w-12 h-12 opacity-10" viewBox="0 0 100 100" fill="none">
                <path d="M10,90 Q10,10 90,10 Q50,50 10,90Z" fill="currentColor" />
              </svg>
            </>
          )}

          <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden" style={{ borderColor: `${colors.headerText}30`, color: colors.headerText, border: `1px solid ${colors.headerText}30` }}>
            {template.category === "commemoration" ? (
              <Image
                src="/kwibuka.png"
                alt="Kwibuka"
                width={24}
                height={14}
                className="brightness-200 opacity-70"
              />
            ) : (
              <Image
                src="/imena-logo.png"
                alt="Imena"
                width={32}
                height={32}
              />
            )}
          </div>
          <p className="font-serif text-base font-bold text-center leading-tight">
            {template.name}
          </p>
          <div className="w-10 h-px opacity-30 mt-1" style={{ backgroundColor: colors.headerText }} />
        </div>

        {/* Mini body preview */}
        <div className="px-5 py-4 flex flex-col gap-2" style={{ backgroundColor: colors.surfaceTint }}>
          {/* Fake content lines */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: `${colors.accent}20` }} />
            <div className="h-2 rounded-full flex-1" style={{ backgroundColor: `${colors.accent}15` }} />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: `${colors.accent}20` }} />
            <div className="h-2 rounded-full w-3/4" style={{ backgroundColor: `${colors.accent}10` }} />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: `${colors.accent}20` }} />
            <div className="h-2 rounded-full w-1/2" style={{ backgroundColor: `${colors.accent}10` }} />
          </div>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-4 bg-card border-t border-border">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {categoryLabels[template.category]}
          </Badge>
          <Badge variant="outline" className="text-xs capitalize bg-transparent">
            {template.style}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{template.description}</p>
      </div>
    </button>
  )
}
