"use client"

import type { InvitationData } from "@/lib/templates"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { CalendarDays, Clock, MapPin, Users, FileText, MessageSquare } from "lucide-react"

interface InvitationFormProps {
  data: InvitationData
  onChange: (data: InvitationData) => void
}

export function InvitationForm({ data, onChange }: InvitationFormProps) {
  function update(field: keyof InvitationData, value: string) {
    onChange({ ...data, [field]: value })
  }

  const inputBase = cn(
    "transition-all duration-200",
    "border-border/60 focus:border-primary/70 focus:ring-2 focus:ring-primary/20",
    "bg-background/70 backdrop-blur-sm",
    "shadow-sm hover:shadow-md",
    "placeholder:text-muted-foreground/70"
  )

  const labelBase = cn(
    "text-sm font-medium flex items-center gap-2",
    "text-foreground/90"
  )

  return (
    <div className="space-y-8 p-6 sm:p-8 bg-gradient-to-b from-background to-muted/30 rounded-2xl border shadow-sm">
      {/* Header */}
      <div className="space-y-2 text-center pb-4 border-b">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          Create Your Invitation
        </h2>
        <p className="text-muted-foreground">
          Fill in the details to craft a beautiful event invitation
        </p>
      </div>

      {/* Form Fields */}
      <div className="grid gap-6 md:gap-8">
        {/* Event Title & Subtitle */}
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className={labelBase}>
              <Users className="h-4 w-4 text-primary" />
              Event Title
            </Label>
            <Input
              id="title"
              placeholder="e.g. Birthday Celebration for John"
              value={data.title}
              onChange={(e) => update("title", e.target.value)}
              className={cn(inputBase, "text-lg font-medium")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle" className={labelBase}>
              Subtitle / Tagline
            </Label>
            <Input
              id="subtitle"
              placeholder="e.g. You are warmly invited to join us"
              value={data.subtitle}
              onChange={(e) => update("subtitle", e.target.value)}
              className={inputBase}
            />
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="date" className={labelBase}>
              <CalendarDays className="h-4 w-4 text-primary" />
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={data.date}
              onChange={(e) => update("date", e.target.value)}
              className={inputBase}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className={labelBase}>
              <Clock className="h-4 w-4 text-primary" />
              Time
            </Label>
            <Input
              id="time"
              type="time"
              value={data.time}
              onChange={(e) => update("time", e.target.value)}
              className={inputBase}
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location" className={labelBase}>
            <MapPin className="h-4 w-4 text-primary" />
            Location / Venue
          </Label>
          <Input
            id="location"
            placeholder="e.g. Imena Family Home, Kigali"
            value={data.location}
            onChange={(e) => update("location", e.target.value)}
            className={inputBase}
          />
        </div>

        {/* Agenda */}
        <div className="space-y-2">
          <Label htmlFor="agenda" className={labelBase}>
            <FileText className="h-4 w-4 text-primary" />
            Agenda / Program
          </Label>
          <Textarea
            id="agenda"
            placeholder="e.g.\n• Welcome & Prayer\n• Main Discussion\n• Announcements\n• Closing"
            rows={5}
            value={data.agenda}
            onChange={(e) => update("agenda", e.target.value)}
            className={cn(inputBase, "resize-y min-h-[120px]")}
          />
        </div>

        {/* Organizer & RSVP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="organizer" className={labelBase}>
              Organized By
            </Label>
            <Input
              id="organizer"
              placeholder="e.g. Imena Family / Wihogora Sub-family"
              value={data.organizer}
              onChange={(e) => update("organizer", e.target.value)}
              className={inputBase}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rsvpContact" className={labelBase}>
              RSVP / Contact
            </Label>
            <Input
              id="rsvpContact"
              placeholder="e.g. +250 78X XXX XXX"
              value={data.rsvpContact}
              onChange={(e) => update("rsvpContact", e.target.value)}
              className={inputBase}
            />
          </div>
        </div>

        {/* Additional Note */}
        <div className="space-y-2">
          <Label htmlFor="additionalNote" className={labelBase}>
            <MessageSquare className="h-4 w-4 text-primary" />
            Additional Note
          </Label>
          <Textarea
            id="additionalNote"
            placeholder="Any special message, dress code, parking info..."
            rows={3}
            value={data.additionalNote}
            onChange={(e) => update("additionalNote", e.target.value)}
            className={cn(inputBase, "resize-y")}
          />
        </div>
      </div>

      {/* Optional subtle footer hint */}
      <p className="text-xs text-center text-muted-foreground pt-4">
        Your invitation preview will update in real-time
      </p>
    </div>
  )
}