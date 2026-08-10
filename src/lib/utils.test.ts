import { describe, it, expect } from "vitest"
import { cleanCodeForLiveRender, cn } from "./utils"

describe("utils", () => {
  describe("cn", () => {
    it("merges tailwind classes correctly", () => {
      expect(cn("px-2 py-1", "p-4")).toBe("p-4")
      expect(cn("text-red-500", { "bg-blue-500": true })).toBe("text-red-500 bg-blue-500")
    })
  })

  describe("cleanCodeForLiveRender", () => {
    it("handles empty string", () => {
      expect(cleanCodeForLiveRender("")).toEqual({ code: "", noInline: false })
    })

    it("removes import statements", () => {
      const code = `
import React from 'react';
import { Button } from './ui/button';
const App = () => <div>Hello</div>
      `
      const result = cleanCodeForLiveRender(code)
      expect(result.code).not.toContain("import")
      expect(result.code).toContain("const App = () => <div>Hello</div>")
      expect(result.code).toContain("render(<App />);")
      expect(result.noInline).toBe(true)
    })

    it("removes export statements", () => {
      const code = `
export default function MyComponent() {
  return <div>Test</div>
}
      `
      const result = cleanCodeForLiveRender(code)
      expect(result.code).not.toContain("export default")
      expect(result.code).toContain("function MyComponent()")
      expect(result.code).toContain("render(<MyComponent />);")
      expect(result.noInline).toBe(true)
    })
  })
})
