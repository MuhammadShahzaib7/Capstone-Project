import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/theme-provider"
import { Layout } from "./components/layout/Layout"
import { Toaster } from "sonner"

// Pages
import Dashboard from "./pages/Dashboard"
import Analyze from "./pages/Analyze"
import AnalysisReport from "./pages/AnalysisReport"
import Evolution from "./pages/Evolution"
import History from "./pages/History"
import Settings from "./pages/Settings"
import ImprovementLab from "./pages/ImprovementLab"
import About from "./pages/About"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ui-evolution-theme">
      <BrowserRouter>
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
      </BrowserRouter>
      <Toaster theme="system" position="bottom-right" />
    </ThemeProvider>
  )
}

export default App
