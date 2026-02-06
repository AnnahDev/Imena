"use client"

import React from "react"
import Image from "next/image"
import type { Template, InvitationData } from "@/lib/templates"
import {
  Cake,
  Heart,
  Users,
  CalendarDays,
  Flame,
  Sparkles,
  MapPin,
  Clock,
  CalendarIcon,
  Phone,
  User,
} from "lucide-react"

const IMENA_LOGO = "/imena-logo.png"
const FLAME_LOGO = "/kwibuka.png"

interface InvitationPreviewProps {
  template: Template
  data: InvitationData
}

function formatDate(dateStr: string) {
  if (!dateStr) return "Date to be announced"
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function formatTime(timeStr: string) {
  if (!timeStr) return "Time to be announced"
  return new Date(`2000-01-01T${timeStr}`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

function getIcon(icon: string, className = "w-8 h-8") {
  const icons: Record<string, React.ReactNode> = {
    cake: <Cake className={className} />,
    sparkles: <Sparkles className={className} />,
    heart: <Heart className={className} />,
    users: <Users className={className} />,
    calendar: <CalendarDays className={className} />,
    flame: <Flame className={className} />,
  }
  return icons[icon] || null
}

export function InvitationPreview({ template, data }: InvitationPreviewProps) {
  const { colors, style, category } = template
  const isCommemoration = category === "commemoration"
  const formattedDate = formatDate(data.date)
  const formattedTime = formatTime(data.time)
  const agendaLines = data.agenda ? data.agenda.split("\n").filter((l) => l.trim()) : []

  // Route to the right layout based on style
  switch (style) {
    case "regal":
      return <RegalLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "festive":
      return <FestiveLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "garden":
      return <GardenLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "elegant":
      return <ElegantLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "warm":
      return <WarmLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "solemn":
      return <SolemnLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "minimal":
      return <MinimalLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "modern":
      return <ModernLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    case "classic":
      return <ClassicLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
    default:
      return <ModernLayout template={template} data={data} formattedDate={formattedDate} formattedTime={formattedTime} agendaLines={agendaLines} />
  }
}

interface LayoutProps {
  template: Template
  data: InvitationData
  formattedDate: string
  formattedTime: string
  agendaLines: string[]
}

// =====================================================
// REGAL: Birthday Golden - Ornate gold borders, centered
// =====================================================
function RegalLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto" style={{ color: colors.text }}>
      {/* Outer ornate border */}
      <div className="p-3 rounded-xl" style={{ backgroundColor: colors.accent }}>
        <div className="p-1 rounded-lg" style={{ backgroundColor: colors.bg }}>
          <div className="p-1 rounded-md" style={{ backgroundColor: colors.border }}>
            <div className="rounded-md overflow-hidden" style={{ backgroundColor: colors.bg }}>
              {/* Header */}
              <div className="px-8 pt-10 pb-8 text-center" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
                <div className="flex justify-center mb-4">
                  <Image
                    src={IMENA_LOGO || "/placeholder.svg"}
                    alt="Imena Family"
                    width={56}
                    height={56}
                    className="rounded-full"
                  />
                </div>
                <div className="flex justify-center mb-3">
                  <OrnamentDivider color={colors.secondaryAccent} />
                </div>
                <p className="text-xs uppercase tracking-[0.4em] mb-3 opacity-70" style={{ color: colors.secondaryAccent }}>
                  Imena Family Presents
                </p>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight font-serif">
                  {data.title || "Event Title"}
                </h1>
                {data.subtitle && (
                  <p className="mt-3 text-sm italic opacity-80 max-w-md mx-auto leading-relaxed">{data.subtitle}</p>
                )}
                <div className="flex justify-center mt-4">
                  <OrnamentDivider color={colors.secondaryAccent} />
                </div>
              </div>

              {/* Gold accent stripe */}
              <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${colors.bg}, ${colors.accent}, ${colors.secondaryAccent}, ${colors.accent}, ${colors.bg})` }} />

              {/* Body */}
              <div className="px-8 py-8 flex flex-col gap-6" style={{ backgroundColor: colors.surfaceTint }}>
                {/* Date & Time centered */}
                <div className="text-center flex flex-col gap-1">
                  <p className="text-xs uppercase tracking-[0.3em] font-medium" style={{ color: colors.accent }}>Save the Date</p>
                  <p className="text-xl font-serif font-semibold">{formattedDate}</p>
                  <p className="text-sm" style={{ color: colors.secondaryAccent }}>at {formattedTime}</p>
                </div>

                <DotDivider color={colors.accent} />

                {/* Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
                  {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.accent} />}
                </div>

                <AgendaSection agendaLines={agendaLines} colors={colors} />
                <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
                <RsvpSection contact={data.rsvpContact} colors={colors} />
              </div>

              {/* Footer */}
              <div className="px-8 py-4 text-center" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
                <p className="text-xs opacity-50">Made with Imena Paper Pop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// =====================================================
// FESTIVE: Confetti Birthday - Colorful dots, playful
// =====================================================
function FestiveLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto rounded-2xl overflow-hidden shadow-xl" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Confetti bar */}
      <div className="h-4 flex">
        {[colors.accent, colors.secondaryAccent, colors.border, colors.accent, colors.secondaryAccent, colors.border, colors.accent, colors.secondaryAccent].map((c, i) => (
          <div key={i} className="flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>

      {/* Header */}
      <div className="px-8 pt-10 pb-8 text-center relative" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        {/* Floating dots decoration */}
        <div className="absolute top-4 left-6 w-3 h-3 rounded-full opacity-30" style={{ backgroundColor: colors.secondaryAccent }} />
        <div className="absolute top-8 right-10 w-2 h-2 rounded-full opacity-40" style={{ backgroundColor: colors.border }} />
        <div className="absolute bottom-6 left-12 w-2.5 h-2.5 rounded-full opacity-25" style={{ backgroundColor: colors.headerText }} />
        <div className="absolute top-12 left-1/4 w-1.5 h-1.5 rounded-full opacity-30" style={{ backgroundColor: colors.secondaryAccent }} />
        <div className="absolute bottom-8 right-1/4 w-2 h-2 rounded-full opacity-20" style={{ backgroundColor: colors.border }} />

        <div className="relative z-10">
          <div className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-4 rotate-3 overflow-hidden" style={{ backgroundColor: `${colors.headerText}15`, border: `2px dashed ${colors.headerText}30` }}>
            <Image
              src={IMENA_LOGO || "/placeholder.svg"}
              alt="Imena Family"
              width={52}
              height={52}
              className="-rotate-3"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.35em] mb-2 font-semibold" style={{ color: `${colors.headerText}99` }}>
            You're Invited!
          </p>
          <h1 className="text-3xl md:text-4xl font-bold font-serif leading-tight">{data.title || "Event Title"}</h1>
          {data.subtitle && <p className="mt-3 text-sm opacity-80 max-w-sm mx-auto">{data.subtitle}</p>}
        </div>
      </div>

      {/* Wavy accent */}
      <svg viewBox="0 0 600 20" className="w-full block -mt-px" preserveAspectRatio="none" style={{ color: colors.headerBg }}>
        <path d="M0,0 L600,0 L600,20 Q450,0 300,20 Q150,0 0,20 Z" fill="currentColor" />
      </svg>

      {/* Body */}
      <div className="px-8 py-8 flex flex-col gap-6">
        {/* Date Time row */}
        <div className="flex items-stretch rounded-xl overflow-hidden border" style={{ borderColor: colors.border }}>
          <div className="flex-1 p-4 text-center" style={{ backgroundColor: colors.surfaceTint }}>
            <CalendarIcon className="w-5 h-5 mx-auto mb-1" style={{ color: colors.accent }} />
            <p className="text-xs uppercase tracking-wider font-medium opacity-50">Date</p>
            <p className="text-sm font-semibold mt-1">{formattedDate}</p>
          </div>
          <div className="w-px" style={{ backgroundColor: colors.border }} />
          <div className="flex-1 p-4 text-center" style={{ backgroundColor: colors.surfaceTint }}>
            <Clock className="w-5 h-5 mx-auto mb-1" style={{ color: colors.secondaryAccent }} />
            <p className="text-xs uppercase tracking-wider font-medium opacity-50">Time</p>
            <p className="text-sm font-semibold mt-1">{formattedTime}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
          {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.secondaryAccent} />}
        </div>

        <AgendaSection agendaLines={agendaLines} colors={colors} />
        <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      {/* Footer confetti bar */}
      <div className="h-4 flex">
        {[colors.secondaryAccent, colors.accent, colors.border, colors.secondaryAccent, colors.accent, colors.border, colors.secondaryAccent, colors.accent].map((c, i) => (
          <div key={i} className="flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>
    </div>
  )
}

// =====================================================
// GARDEN: Botanical/nature feel, leafy borders
// =====================================================
function GardenLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl rounded-xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Leafy top border */}
      <div className="h-2" style={{ backgroundColor: colors.accent }} />
      <div className="px-8 pt-8 pb-6 text-center relative" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        {/* Leaf decorations */}
        <svg className="absolute top-0 left-0 w-24 h-24 opacity-10" viewBox="0 0 100 100" fill="none">
          <path d="M10,90 Q10,10 90,10 Q50,50 10,90Z" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-20 h-20 opacity-10" viewBox="0 0 100 100" fill="none">
          <path d="M90,10 Q90,90 10,90 Q50,50 90,10Z" fill="currentColor" />
        </svg>

        <div className="relative z-10">
          <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center overflow-hidden" style={{ border: `2px solid ${colors.headerText}30` }}>
            <Image
              src={IMENA_LOGO || "/placeholder.svg"}
              alt="Imena Family"
              width={44}
              height={44}
            />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] opacity-60 mb-2">Imena Family Invites You</p>
          <h1 className="text-3xl font-bold font-serif leading-tight">{data.title || "Event Title"}</h1>
          {data.subtitle && <p className="mt-2 text-sm italic opacity-75 max-w-md mx-auto">{data.subtitle}</p>}
        </div>
      </div>

      {/* Leaf divider */}
      <div className="flex items-center justify-center py-3" style={{ backgroundColor: colors.surfaceTint }}>
        <div className="h-px flex-1 max-w-16" style={{ backgroundColor: colors.border }} />
        <svg className="w-6 h-6 mx-3" viewBox="0 0 24 24" fill="none" style={{ color: colors.accent }}>
          <path d="M12 2C6.5 6 2 12 2 12s4.5 6 10 10c5.5-4 10-10 10-10S17.5 6 12 2z" stroke="currentColor" strokeWidth="1.5" fill={`${colors.accent}20`} />
        </svg>
        <div className="h-px flex-1 max-w-16" style={{ backgroundColor: colors.border }} />
      </div>

      {/* Body */}
      <div className="px-8 py-6 flex flex-col gap-6">
        <div className="text-center">
          <p className="text-lg font-serif font-semibold">{formattedDate}</p>
          <p className="text-sm mt-1" style={{ color: colors.accent }}>at {formattedTime}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
          {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.accent} />}
        </div>

        <AgendaSection agendaLines={agendaLines} colors={colors} />
        <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      <div className="h-2" style={{ backgroundColor: colors.accent }} />
    </div>
  )
}

// =====================================================
// ELEGANT: Valentine Romance - Rich, centered, serif-heavy
// =====================================================
function ElegantLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Thin accent top */}
      <div className="h-1" style={{ backgroundColor: colors.accent }} />

      <div className="px-10 pt-12 pb-10 text-center">
        {/* Imena logo + heart ornament */}
        <div className="flex justify-center mb-4">
          <Image
            src={IMENA_LOGO || "/placeholder.svg"}
            alt="Imena Family"
            width={52}
            height={52}
            className="rounded-full"
          />
        </div>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px flex-1 max-w-20" style={{ backgroundColor: colors.border }} />
          <Heart className="w-6 h-6" style={{ color: colors.accent }} fill={`${colors.accent}30`} />
          <div className="h-px flex-1 max-w-20" style={{ backgroundColor: colors.border }} />
        </div>

        <p className="text-xs uppercase tracking-[0.4em] font-medium mb-4" style={{ color: colors.secondaryAccent }}>
          With Love from the Imena Family
        </p>

        <h1 className="text-3xl md:text-4xl font-bold font-serif leading-tight" style={{ color: colors.accent }}>
          {data.title || "Event Title"}
        </h1>

        {data.subtitle && (
          <p className="mt-4 text-base italic max-w-md mx-auto leading-relaxed" style={{ color: colors.secondaryAccent }}>
            {data.subtitle}
          </p>
        )}

        <div className="flex items-center justify-center gap-4 my-8">
          <div className="h-px flex-1 max-w-24" style={{ backgroundColor: colors.border }} />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.accent }} />
          <div className="h-px flex-1 max-w-24" style={{ backgroundColor: colors.border }} />
        </div>

        {/* Date & Time */}
        <div className="mb-8">
          <p className="text-xl font-serif font-semibold">{formattedDate}</p>
          <p className="text-sm mt-2 italic" style={{ color: colors.secondaryAccent }}>
            at {formattedTime}
          </p>
        </div>

        {/* Details inline */}
        <div className="flex flex-col gap-3 items-center">
          {data.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" style={{ color: colors.accent }} />
              <span className="text-sm">{data.location}</span>
            </div>
          )}
          {data.organizer && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" style={{ color: colors.accent }} />
              <span className="text-sm">{data.organizer}</span>
            </div>
          )}
        </div>
      </div>

      {/* Agenda & extras in a tinted section */}
      {(agendaLines.length > 0 || data.additionalNote || data.rsvpContact) && (
        <div className="px-10 py-8 flex flex-col gap-6" style={{ backgroundColor: colors.surfaceTint }}>
          <AgendaSection agendaLines={agendaLines} colors={colors} />
          <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
          <RsvpSection contact={data.rsvpContact} colors={colors} />
        </div>
      )}

      {/* Footer */}
      <div className="px-10 py-4 text-center border-t" style={{ borderColor: colors.border }}>
        <p className="text-xs italic opacity-40">Made with Imena Paper Pop</p>
      </div>

      <div className="h-1" style={{ backgroundColor: colors.accent }} />
    </div>
  )
}

// =====================================================
// WARM: Valentine Blush / Tuesday Warm - Soft, rounded
// =====================================================
function WarmLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  const isValentine = template.category === "valentine"
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl rounded-2xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Header */}
      <div className="px-8 pt-10 pb-8 text-center relative" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        {/* Soft gradient overlay */}
        <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 30% 20%, ${colors.secondaryAccent}40, transparent 60%), radial-gradient(circle at 70% 80%, ${colors.accent}20, transparent 60%)` }} />

        <div className="relative z-10">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center overflow-hidden" style={{ backgroundColor: `${colors.accent}20` }}>
            <Image
              src={IMENA_LOGO || "/placeholder.svg"}
              alt="Imena Family"
              width={48}
              height={48}
            />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] opacity-70 mb-2">
            {isValentine ? "With Love" : "Imena Family"}
          </p>
          <h1 className="text-3xl font-bold font-serif leading-tight">{data.title || "Event Title"}</h1>
          {data.subtitle && <p className="mt-3 text-sm opacity-80 max-w-sm mx-auto leading-relaxed">{data.subtitle}</p>}
        </div>
      </div>

      {/* Curved divider */}
      <svg viewBox="0 0 600 30" className="w-full block -mt-px" preserveAspectRatio="none" style={{ color: colors.headerBg }}>
        <path d="M0,0 L600,0 L600,10 Q300,30 0,10 Z" fill="currentColor" />
      </svg>

      {/* Body */}
      <div className="px-8 py-6 flex flex-col gap-6">
        <div className="flex items-center justify-center gap-6 py-2">
          <div className="text-center">
            <CalendarIcon className="w-5 h-5 mx-auto mb-1" style={{ color: colors.accent }} />
            <p className="text-xs uppercase tracking-wider opacity-50">Date</p>
            <p className="text-sm font-semibold mt-1">{formattedDate}</p>
          </div>
          <div className="w-px h-12" style={{ backgroundColor: colors.border }} />
          <div className="text-center">
            <Clock className="w-5 h-5 mx-auto mb-1" style={{ color: colors.accent }} />
            <p className="text-xs uppercase tracking-wider opacity-50">Time</p>
            <p className="text-sm font-semibold mt-1">{formattedTime}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
          {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.accent} />}
        </div>

        <AgendaSection agendaLines={agendaLines} colors={colors} />
        <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      <div className="px-8 py-4 text-center border-t" style={{ borderColor: colors.border }}>
        <p className="text-xs opacity-40">Made with Imena Paper Pop</p>
      </div>
    </div>
  )
}

// =====================================================
// SOLEMN: Commemoration primary - Very muted, flame icon
// =====================================================
function SolemnLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Black top bar */}
      <div className="h-1" style={{ backgroundColor: colors.accent }} />

      <div className="px-10 pt-10 pb-8 text-center" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        {/* Flame Logo */}
        <div className="mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center" style={{ border: `1px solid ${colors.headerText}20` }}>
          <Image
            src={FLAME_LOGO || "/placeholder.svg"}
            alt="Kwibuka Flame"
            width={40}
            height={40}
            className="opacity-70 brightness-200"
          />
        </div>

        <p className="text-xs uppercase tracking-[0.5em] opacity-40 mb-4">Kwibuka</p>

        <h1 className="text-2xl md:text-3xl font-serif font-bold leading-tight">{data.title || "Kwibuka - We Remember"}</h1>

        {data.subtitle && (
          <p className="mt-4 text-sm opacity-60 max-w-md mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        )}

        <div className="w-12 h-px mx-auto mt-6 opacity-30" style={{ backgroundColor: colors.headerText }} />
      </div>

      {/* Muted body */}
      <div className="px-10 py-8 flex flex-col gap-6" style={{ backgroundColor: colors.surfaceTint }}>
        <div className="text-center">
          <p className="text-sm font-serif">{formattedDate}</p>
          <p className="text-xs mt-1 opacity-60">{formattedTime}</p>
        </div>

        <div className="h-px" style={{ backgroundColor: colors.border }} />

        <div className="flex flex-col gap-3 items-center text-sm">
          {data.location && (
            <div className="flex items-center gap-2 opacity-70">
              <MapPin className="w-4 h-4" />
              <span>{data.location}</span>
            </div>
          )}
          {data.organizer && (
            <div className="flex items-center gap-2 opacity-70">
              <User className="w-4 h-4" />
              <span>{data.organizer}</span>
            </div>
          )}
        </div>

        <AgendaSection agendaLines={agendaLines} colors={colors} />

        {data.additionalNote && (
          <div className="text-center py-4">
            <p className="text-sm italic opacity-60">&ldquo;{data.additionalNote}&rdquo;</p>
          </div>
        )}

        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      {/* Solemn footer */}
      <div className="px-10 py-5 text-center" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        <p className="text-xs tracking-[0.3em] uppercase opacity-30">Remember. Unite. Renew.</p>
      </div>

      <div className="h-1" style={{ backgroundColor: colors.accent }} />
    </div>
  )
}

// =====================================================
// MINIMAL: Commemoration alternate - Clean, lots of white space
// =====================================================
function MinimalLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  const isCommemoration = template.category === "commemoration"
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl rounded-lg overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      <div className="h-0.5" style={{ backgroundColor: colors.accent }} />

      <div className="px-10 py-12 text-center flex flex-col gap-8">
        {/* Logo */}
        {isCommemoration ? (
          <div className="mx-auto">
            <Image
              src={FLAME_LOGO || "/placeholder.svg"}
              alt="Kwibuka Flame"
              width={36}
              height={36}
              className="opacity-60"
            />
          </div>
        ) : (
          <div className="mx-auto" style={{ color: colors.secondaryAccent }}>
            {getIcon(template.icon, "w-10 h-10")}
          </div>
        )}

        {isCommemoration && <p className="text-xs uppercase tracking-[0.5em] opacity-40">Kwibuka</p>}

        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold leading-tight">{data.title || "Event Title"}</h1>
          {data.subtitle && <p className="mt-3 text-sm opacity-60 max-w-md mx-auto leading-relaxed">{data.subtitle}</p>}
        </div>

        <DotDivider color={colors.border} />

        <div>
          <p className="font-serif text-lg">{formattedDate}</p>
          <p className="text-sm opacity-60 mt-1">{formattedTime}</p>
        </div>

        {(data.location || data.organizer) && (
          <div className="flex flex-col gap-2 text-sm items-center opacity-70">
            {data.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" style={{ color: colors.accent }} />
                <span>{data.location}</span>
              </div>
            )}
            {data.organizer && (
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" style={{ color: colors.accent }} />
                <span>{data.organizer}</span>
              </div>
            )}
          </div>
        )}

        <AgendaSection agendaLines={agendaLines} colors={colors} />

        {data.additionalNote && (
          <p className="text-sm italic opacity-50">
            {isCommemoration ? `"${data.additionalNote}"` : data.additionalNote}
          </p>
        )}

        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      <div className="px-10 py-3 text-center border-t" style={{ borderColor: colors.border }}>
        <p className="text-xs opacity-30">{isCommemoration ? "Remember. Unite. Renew." : "Made with Imena Paper Pop"}</p>
      </div>

      <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
    </div>
  )
}

// =====================================================
// MODERN: Tuesday Formal / Saturday Active - Clean sidebar accent
// =====================================================
function ModernLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl rounded-xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      <div className="flex">
        {/* Left accent bar */}
        <div className="w-2 flex-shrink-0" style={{ backgroundColor: colors.accent }} />

        <div className="flex-1">
          {/* Header */}
          <div className="px-8 pt-8 pb-6" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden" style={{ backgroundColor: `${colors.headerText}15` }}>
                <Image
                  src={IMENA_LOGO || "/placeholder.svg"}
                  alt="Imena Family"
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] opacity-60">Imena Family</p>
                <h1 className="text-2xl font-bold font-serif leading-tight">{data.title || "Event Title"}</h1>
              </div>
            </div>
            {data.subtitle && <p className="text-sm opacity-70 leading-relaxed">{data.subtitle}</p>}
          </div>

          {/* Quick info bar */}
          <div className="flex flex-wrap border-b" style={{ borderColor: colors.border, backgroundColor: colors.surfaceTint }}>
            <div className="flex items-center gap-2 px-4 py-3 text-sm flex-1">
              <CalendarIcon className="w-4 h-4" style={{ color: colors.accent }} />
              <span className="font-medium">{formattedDate}</span>
            </div>
            <div className="w-px" style={{ backgroundColor: colors.border }} />
            <div className="flex items-center gap-2 px-4 py-3 text-sm">
              <Clock className="w-4 h-4" style={{ color: colors.accent }} />
              <span className="font-medium">{formattedTime}</span>
            </div>
          </div>

          {/* Body */}
          <div className="px-8 py-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
              {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.accent} />}
            </div>

            <AgendaSection agendaLines={agendaLines} colors={colors} />
            <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
            <RsvpSection contact={data.rsvpContact} colors={colors} />
          </div>

          <div className="px-8 py-3 text-center border-t" style={{ borderColor: colors.border }}>
            <p className="text-xs opacity-40">Made with Imena Paper Pop</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// =====================================================
// CLASSIC: Saturday Community - Traditional, centered, warm
// =====================================================
function ClassicLayout({ template, data, formattedDate, formattedTime, agendaLines }: LayoutProps) {
  const { colors } = template
  return (
    <div id="invitation-preview" className="w-full max-w-[600px] mx-auto shadow-xl rounded-xl overflow-hidden" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Double border top */}
      <div className="h-1" style={{ backgroundColor: colors.accent }} />
      <div className="h-0.5" style={{ backgroundColor: colors.bg }} />
      <div className="h-0.5" style={{ backgroundColor: colors.accent }} />

      {/* Header */}
      <div className="px-8 pt-8 pb-6 text-center" style={{ backgroundColor: colors.headerBg, color: colors.headerText }}>
        <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center overflow-hidden" style={{ border: `2px solid ${colors.headerText}25` }}>
          <Image
            src={IMENA_LOGO || "/placeholder.svg"}
            alt="Imena Family"
            width={44}
            height={44}
          />
        </div>
        <p className="text-xs uppercase tracking-[0.4em] opacity-50 mb-3">Imena Family</p>
        <h1 className="text-3xl font-bold font-serif leading-tight">{data.title || "Event Title"}</h1>
        {data.subtitle && <p className="mt-3 text-sm opacity-70 max-w-md mx-auto italic">{data.subtitle}</p>}
      </div>

      <div className="h-1" style={{ background: `linear-gradient(90deg, transparent, ${colors.accent}, transparent)` }} />

      {/* Body */}
      <div className="px-8 py-8 flex flex-col gap-6" style={{ backgroundColor: colors.surfaceTint }}>
        <div className="text-center">
          <p className="text-lg font-serif font-semibold">{formattedDate}</p>
          <p className="text-sm mt-1" style={{ color: colors.accent }}>at {formattedTime}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.location && <DetailBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={data.location} accent={colors.accent} />}
          {data.organizer && <DetailBox icon={<User className="w-4 h-4" />} label="Organized By" value={data.organizer} accent={colors.accent} />}
        </div>

        <AgendaSection agendaLines={agendaLines} colors={colors} />
        <NoteSection note={data.additionalNote} colors={colors} isCommemoration={false} />
        <RsvpSection contact={data.rsvpContact} colors={colors} />
      </div>

      {/* Double border bottom */}
      <div className="h-0.5" style={{ backgroundColor: colors.accent }} />
      <div className="h-0.5" style={{ backgroundColor: colors.bg }} />
      <div className="h-1" style={{ backgroundColor: colors.accent }} />
    </div>
  )
}


// =====================================================
// Shared sub-components
// =====================================================

function OrnamentDivider({ color }: { color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-px" style={{ backgroundColor: color }} />
      <div className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: color }} />
      <div className="w-12 h-px" style={{ backgroundColor: color }} />
      <div className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: color }} />
      <div className="w-8 h-px" style={{ backgroundColor: color }} />
    </div>
  )
}

function DotDivider({ color }: { color: string }) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
    </div>
  )
}

function DetailBox({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: `${accent}12`, color: accent }}>
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider opacity-50 font-medium">{label}</p>
        <p className="text-sm font-medium mt-0.5">{value}</p>
      </div>
    </div>
  )
}

function AgendaSection({ agendaLines, colors }: { agendaLines: string[]; colors: Template["colors"] }) {
  if (agendaLines.length === 0) return null
  return (
    <div className="rounded-lg p-5 border" style={{ borderColor: colors.border, backgroundColor: `${colors.accent}06` }}>
      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: colors.accent }}>
        Program / Agenda
      </h3>
      <ul className="flex flex-col gap-2">
        {agendaLines.map((line, i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.accent }} />
            <span>{line.replace(/^[-*]\s*/, "")}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function NoteSection({ note, colors, isCommemoration }: { note: string; colors: Template["colors"]; isCommemoration: boolean }) {
  if (!note) return null
  return (
    <div className="text-center py-2">
      <p className="text-sm italic leading-relaxed" style={{ color: colors.accent }}>
        {isCommemoration ? `"${note}"` : note}
      </p>
    </div>
  )
}

function RsvpSection({ contact, colors }: { contact: string; colors: Template["colors"] }) {
  if (!contact) return null
  return (
    <div className="text-center rounded-lg p-4 border" style={{ borderColor: colors.border }}>
      <p className="text-xs uppercase tracking-wider font-medium mb-1 opacity-50">RSVP / Contact</p>
      <div className="flex items-center justify-center gap-2">
        <Phone className="w-3.5 h-3.5" style={{ color: colors.accent }} />
        <span className="text-sm font-medium">{contact}</span>
      </div>
    </div>
  )
}
