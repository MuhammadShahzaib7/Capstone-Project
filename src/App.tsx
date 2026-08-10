import { Suspense, lazy } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/theme-provider"
import { Layout } from "./components/layout/Layout"
import { Toaster } from "sonner"
import { Wand2 } from "lucide-react"

// Lazy-loaded Pages
const Dashboard = lazy(() => import("./pages/Dashboard"))
const Analyze = lazy(() => import("./pages/Analyze"))
const AnalysisReport = lazy(() => import("./pages/AnalysisReport"))
const Evolution = lazy(() => import("./pages/Evolution"))
const History = lazy(() => import("./pages/History"))
const Settings = lazy(() => import("./pages/Settings"))
const ImprovementLab = lazy(() => import("./pages/ImprovementLab"))
const About = lazy(() => import("./pages/About"))
const NotFound = lazy(() => import("./pages/NotFound"))

// Loading Fallback
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] animate-in fade-in zoom-in duration-500">
    <div className="w-16 h-16 relative flex items-center justify-center mb-6">
      <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
      <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
      <Wand2 className="w-6 h-6 text-primary animate-pulse" />
    </div>
    <h2 className="text-xl font-bold tracking-tight text-muted-foreground">Loading Module...</h2>
  </div>
)

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ui-evolution-theme">
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="analyze" element={<Analyze />} />
              <Route path="analysis/:id" element={<AnalysisReport />} />
              <Route path="improve/:id" element={<ImprovementLab />} />
              <Route path="evolution" element={<Evolution />} />
              <Route path="history" element={<History />} />
              <Route path="settings" element={<Settings />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster theme="system" position="bottom-right" />
    </ThemeProvider>
  )
}

export default App
