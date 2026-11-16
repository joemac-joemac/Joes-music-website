"use client"

import { useEffect } from "react"
import Link from "next/link"
import { InstagramIcon } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"

const INSTAGRAM_URL = "https://www.instagram.com/joemac_joemac/"
const INSTAGRAM_EMBED_PERMALINK =
  "https://www.instagram.com/joemac_joemac/?utm_source=ig_embed&utm_campaign=loading"

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } }
  }
}

export function InstagramFeed() {
  useEffect(() => {
    const processEmbeds = () => window.instgrm?.Embeds.process()
    const scriptId = "instagram-embed-script"
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null

    if (existing) {
      processEmbeds()
      return
    }

    const script = document.createElement("script")
    script.id = scriptId
    script.src = "https://www.instagram.com/embed.js"
    script.async = true
    script.onload = processEmbeds
    document.body.appendChild(script)
  }, [])

  return (
    <section id="instagram" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Instagram</h2>
          <p className="mt-4 text-foreground/70 text-lg">
            What I&apos;ve been up to lately
          </p>
          <div className="section-title-underline" />
        </div>

        <div className="flex justify-center overflow-x-auto">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={INSTAGRAM_EMBED_PERMALINK}
            data-instgrm-version="14"
            style={{
              background: "#FFF",
              border: 0,
              borderRadius: 12,
              boxShadow: "0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)",
              margin: "1px auto",
              maxWidth: 540,
              minWidth: 326,
              padding: 0,
              width: "calc(100% - 2px)",
            }}
          >
            <div className="p-8 text-center">
              <Link
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/70 hover:text-[var(--neon-pink)] transition-colors"
              >
                View @joemac_joemac on Instagram
              </Link>
            </div>
          </blockquote>
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="ghost" className="btn-neon-pink rounded-[10px]">
            <Link href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="h-5 w-5 text-[#E4405F]" />
              Follow @joemac_joemac
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
