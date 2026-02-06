"use client"

import { useState } from "react"
import type { Template } from "@/lib/templates"
import { LandingHero } from "@/components/landing-hero"
import { TemplateSelector } from "@/components/template-selector"
import { InvitationCreator } from "@/components/invitation-creator"

type AppView = "landing" | "templates" | "creator"

export default function Page() {
  const [view, setView] = useState<AppView>("landing")
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

  function handleSelectTemplate(template: Template) {
    setSelectedTemplate(template)
    setView("creator")
  }

  function handleGoToTemplates() {
    setView("templates")
  }

  function handleGoToLanding() {
    setView("landing")
    setSelectedTemplate(null)
  }

  function handleBackToTemplates() {
    setView("templates")
  }

  if (view === "creator" && selectedTemplate) {
    return (
      <InvitationCreator
        initialTemplate={selectedTemplate}
        onBack={handleBackToTemplates}
      />
    )
  }

  if (view === "templates") {
    return (
      <TemplateSelector
        onSelect={handleSelectTemplate}
        onBack={handleGoToLanding}
        selectedId={selectedTemplate?.id}
      />
    )
  }

  return <LandingHero onGetStarted={handleGoToTemplates} />
}
