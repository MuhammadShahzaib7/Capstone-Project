import React, { useState, useEffect, useCallback, useMemo, useRef } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Monitor, Code2, Copy, Wand2 } from "lucide-react"
import { LiveProvider, LiveError, LivePreview } from "react-live"
import { toast } from "sonner"
import { cleanCodeForLiveRender } from "@/lib/utils"

interface VisualDiffViewerProps {
  originalCode: string
  improvedCode: string
}

export function VisualDiffViewer({ originalCode, improvedCode }: VisualDiffViewerProps) {
  const [viewModeOriginal, setViewModeOriginal] = useState<"code" | "preview">("preview")
  const [viewModeImproved, setViewModeImproved] = useState<"code" | "preview">("preview")

  const liveScope = {
    React,
    useState,
    useEffect,
    useCallback,
    useMemo,
    useRef
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6 print:block print:space-y-8">
      {/* Original Code Card */}
      <Card className="flex flex-col h-[600px] print:h-auto">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-muted-foreground flex items-center gap-2">
            Original Code
            <div className="flex bg-muted/50 rounded-md p-0.5 ml-4">
              <Button 
                variant={viewModeOriginal === "preview" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-7 text-xs px-2"
                onClick={() => setViewModeOriginal("preview")}
              >
                <Monitor className="w-3 h-3 mr-1" /> Preview
              </Button>
              <Button 
                variant={viewModeOriginal === "code" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-7 text-xs px-2"
                onClick={() => setViewModeOriginal("code")}
              >
                <Code2 className="w-3 h-3 mr-1" /> Code
              </Button>
            </div>
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={() => copyToClipboard(originalCode)} className="print:hidden">
            <Copy className="w-4 h-4 mr-2" /> Copy
          </Button>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-y-auto relative border-t print:overflow-visible print:block">
          {viewModeOriginal === "code" ? (
            <>
              <textarea 
                readOnly
                value={originalCode}
                className="absolute inset-0 w-full h-full p-4 bg-muted/10 font-mono text-xs resize-none outline-none text-muted-foreground print:hidden"
              />
              <pre className="hidden print:block p-4 font-mono text-xs whitespace-pre-wrap break-words text-muted-foreground">
                {originalCode}
              </pre>
            </>
          ) : (
            <div className="h-full bg-white text-black p-4 overflow-auto">
              {(() => {
                const { code: cleanCode, noInline } = cleanCodeForLiveRender(originalCode)
                return (
                  <LiveProvider code={cleanCode} noInline={noInline} scope={liveScope}>
                    <LivePreview />
                    <LiveError className="mt-4 p-2 bg-red-100 text-red-700 font-mono text-xs rounded-md whitespace-pre-wrap" />
                  </LiveProvider>
                )
              })()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Improved Code Card */}
      <Card className="flex flex-col h-[600px] border-primary/30 shadow-md print:h-auto print:mt-8">
        <CardHeader className="flex flex-row items-center justify-between pb-2 bg-primary/5">
          <CardTitle className="text-primary flex items-center gap-2">
            <Wand2 className="w-4 h-4"/> Improved Code
            <div className="flex bg-primary/10 rounded-md p-0.5 ml-4">
              <Button 
                variant={viewModeImproved === "preview" ? "default" : "ghost"} 
                size="sm" 
                className="h-7 text-xs px-2"
                onClick={() => setViewModeImproved("preview")}
              >
                <Monitor className="w-3 h-3 mr-1" /> Preview
              </Button>
              <Button 
                variant={viewModeImproved === "code" ? "default" : "ghost"} 
                size="sm" 
                className="h-7 text-xs px-2"
                onClick={() => setViewModeImproved("code")}
              >
                <Code2 className="w-3 h-3 mr-1" /> Code
              </Button>
            </div>
          </CardTitle>
          <Button variant="outline" size="sm" onClick={() => copyToClipboard(improvedCode)} className="bg-background print:hidden">
            <Copy className="w-4 h-4 mr-2" /> Copy
          </Button>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-y-auto relative border-t print:overflow-visible print:block">
          {viewModeImproved === "code" ? (
            <>
              <textarea 
                readOnly
                value={improvedCode}
                className="absolute inset-0 w-full h-full p-4 bg-blue-500/5 font-mono text-xs resize-none outline-none print:hidden"
              />
              <pre className="hidden print:block p-4 font-mono text-xs whitespace-pre-wrap break-words">
                {improvedCode}
              </pre>
            </>
          ) : (
            <div className="h-full bg-white text-black p-4 overflow-auto">
              {(() => {
                const { code: cleanCode, noInline } = cleanCodeForLiveRender(improvedCode)
                return (
                  <LiveProvider code={cleanCode} noInline={noInline} scope={liveScope}>
                    <LivePreview />
                    <LiveError className="mt-4 p-2 bg-red-100 text-red-700 font-mono text-xs rounded-md whitespace-pre-wrap" />
                  </LiveProvider>
                )
              })()}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
