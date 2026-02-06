"use client"

import { useState, useCallback, useRef } from "react"
import Image from "next/image"
import type { Template, InvitationData } from "@/lib/templates"
import { templates, getDefaultData, categoryLabels } from "@/lib/templates"
import { InvitationForm } from "@/components/invitation-form"
import { InvitationPreview } from "@/components/invitation-preview"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Download,
  Eye,
  PenLine,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface InvitationCreatorProps {
  initialTemplate: Template
  onBack: () => void
}

export function InvitationCreator({ initialTemplate, onBack }: InvitationCreatorProps) {
  const [template, setTemplate] = useState<Template>(initialTemplate)
  const [data, setData] = useState<InvitationData>(getDefaultData(initialTemplate))
  const [mobileView, setMobileView] = useState<"form" | "preview">("form")
  const [isDownloading, setIsDownloading] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const handleTemplateChange = useCallback(
    (direction: "prev" | "next") => {
      const currentIndex = templates.findIndex((t) => t.id === template.id)
      const sameCategory = templates.filter((t) => t.category === template.category)
      const catIndex = sameCategory.findIndex((t) => t.id === template.id)
      let newIndex: number

      if (direction === "next") {
        newIndex = (catIndex + 1) % sameCategory.length
      } else {
        newIndex = (catIndex - 1 + sameCategory.length) % sameCategory.length
      }

      const newTemplate = sameCategory[newIndex]
      setTemplate(newTemplate)
      setData((prev) => ({ ...prev, templateId: newTemplate.id }))
    },
    [template]
  )

  const handleReset = useCallback(() => {
    setData(getDefaultData(template))
  }, [template])

  const handleDownload = useCallback(async () => {
    setIsDownloading(true)
    try {
      const element = document.getElementById("invitation-preview")
      if (!element) return

      const html2canvas = (await import("html2canvas")).default
      const { jsPDF } = await import("jspdf")

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      })

      const imgData = canvas.toDataURL("image/png")
      const imgWidth = 190
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      const pdf = new jsPDF("p", "mm", "a4")
      const xOffset = (210 - imgWidth) / 2
      const yOffset = 10

      pdf.addImage(imgData, "PNG", xOffset, yOffset, imgWidth, imgHeight)
      pdf.save(`${data.title.replace(/\s+/g, "-").toLowerCase()}-invitation.pdf`)
    } catch (err) {
      console.error("Download failed:", err)
    } finally {
      setIsDownloading(false)
    }
  }, [data.title])

  const sameCategory = templates.filter((t) => t.category === template.category)
  const hasMultipleVariants = sameCategory.length > 1

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 py-3 lg:px-8 border-b border-border bg-card">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Templates</span>
          </Button>
          <div className="h-6 w-px bg-border" />
          <div className="flex items-center gap-2">
            <Image
              src={template.category === "commemoration" ? "/kwibuka.png" : "/imena-logo.png"}
              alt={template.category === "commemoration" ? "Kwibuka" : "Imena"}
              width={24}
              height={14}
              className="rounded hidden sm:block"
            />
            <Badge variant="secondary">{categoryLabels[template.category]}</Badge>
            <span className="text-sm font-medium text-foreground hidden sm:inline">{template.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Template variant switcher */}
          {hasMultipleVariants && (
            <div className="hidden sm:flex items-center gap-1 mr-2">
              <Button variant="outline" size="sm" onClick={() => handleTemplateChange("prev")}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-xs text-muted-foreground px-1">Style</span>
              <Button variant="outline" size="sm" onClick={() => handleTemplateChange("next")}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          <Button variant="outline" size="sm" onClick={handleReset} className="hidden sm:flex bg-transparent">
            <RotateCcw className="w-4 h-4 mr-1" />
            Reset
          </Button>
          <Button size="sm" onClick={handleDownload} disabled={isDownloading}>
            <Download className="w-4 h-4 mr-1" />
            {isDownloading ? "Generating..." : "Download PDF"}
          </Button>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-border">
        <button
          type="button"
          onClick={() => setMobileView("form")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
            mobileView === "form"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground"
          }`}
        >
          <PenLine className="w-4 h-4" />
          Edit Details
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
            mobileView === "preview"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground"
          }`}
        >
          <Eye className="w-4 h-4" />
          Preview
        </button>
      </div>

      {/* Main Content: Form + Preview */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Form Panel */}
        <div
          className={`lg:w-[440px] lg:flex-shrink-0 lg:border-r lg:border-border overflow-y-auto ${
            mobileView === "form" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="p-6 lg:p-8">
            <InvitationForm data={data} onChange={setData} />

            {/* Mobile variant switcher */}
            {hasMultipleVariants && (
              <div className="sm:hidden mt-6 flex items-center justify-between p-3 rounded-lg bg-secondary">
                <Button variant="ghost" size="sm" onClick={() => handleTemplateChange("prev")}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-secondary-foreground">Change Style Variant</span>
                <Button variant="ghost" size="sm" onClick={() => handleTemplateChange("next")}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            <div className="mt-6 flex gap-2 sm:hidden">
              <Button variant="outline" size="sm" onClick={handleReset} className="flex-1 bg-transparent">
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
              <Button size="sm" onClick={() => setMobileView("preview")} className="flex-1">
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </Button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div
          ref={previewRef}
          className={`flex-1 overflow-y-auto bg-muted ${
            mobileView === "preview" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="p-6 lg:p-10 flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-medium">Live Preview</span>
            </div>
            <InvitationPreview template={template} data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
