import { Analytics } from "@vercel/analytics/react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { SiteLayout } from "./pages/SiteLayout"
import { HomePage } from "./pages/HomePage"
import { ModulePage } from "./pages/ModulePage"
import { PrivacyPage } from "./pages/PrivacyPage"
import { TermsPage } from "./pages/TermsPage"
import { AboutPage } from "./pages/AboutPage"
import { ProductsHubPage } from "./pages/ProductsHubPage"
import { DocumentFlowPage } from "./pages/DocumentFlowPage"
import { BusinessGrowthPage } from "./pages/BusinessGrowthPage"
import { ServicesPage } from "./pages/ServicesPage"
import { FaqPage } from "./pages/FaqPage"
import { ContactPage } from "./pages/ContactPage"
import { ResourcesHubPage } from "./pages/ResourcesHubPage"
import { ResourceArticlePage } from "./pages/ResourceArticlePage"
import { UserGuidesPage } from "./pages/UserGuidesPage"
import { LiveDemoPage } from "./pages/LiveDemoPage"
import { SignInHelpPage } from "./pages/SignInHelpPage"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="modules/:moduleId" element={<ModulePage />} />
          <Route path="products" element={<ProductsHubPage />} />
          <Route path="document-flow" element={<DocumentFlowPage />} />
          <Route path="business-growth" element={<BusinessGrowthPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="demo" element={<LiveDemoPage />} />
          <Route path="how-to-sign-in" element={<SignInHelpPage />} />
          <Route path="resources" element={<ResourcesHubPage />} />
          <Route path="resources/user-guides" element={<UserGuidesPage />} />
          <Route path="resources/:slug" element={<ResourceArticlePage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
