"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

export default function WealthSenseAd() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Trigger initial load animation
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 100)

    // Set up intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 },
    )

    // Observe all sections
    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => observer.observe(section))

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50 to-indigo-100 text-slate-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Header with decorative lines */}
        <div className="relative mb-16">
          {/* Animated decorative lines */}
          <div
            className={`absolute top-0 left-0 h-1 bg-emerald-500 transition-all duration-1000 ease-out ${
              isLoaded ? "w-32" : "w-0"
            }`}
          ></div>
          <div
            className={`absolute top-4 left-0 h-1 bg-emerald-500 transition-all duration-1000 ease-out delay-200 ${
              isLoaded ? "w-24" : "w-0"
            }`}
          ></div>
          <div
            className={`absolute top-0 left-0 w-1 bg-emerald-500 transition-all duration-1000 ease-out delay-100 ${
              isLoaded ? "h-32" : "h-0"
            }`}
          ></div>
          <div
            className={`absolute top-0 left-4 w-1 bg-emerald-500 transition-all duration-1000 ease-out delay-300 ${
              isLoaded ? "h-24" : "h-0"
            }`}
          ></div>

          <div
            className={`absolute top-0 right-0 h-1 bg-slate-600 transition-all duration-1000 ease-out delay-500 ${
              isLoaded ? "w-48" : "w-0"
            }`}
          ></div>
          <div
            className={`absolute top-0 right-0 w-1 bg-slate-600 transition-all duration-1000 ease-out delay-600 ${
              isLoaded ? "h-16" : "h-0"
            }`}
          ></div>

          <div className="pt-16 flex flex-col lg:flex-row justify-between items-start">
            <div className="mb-8 lg:mb-0 pl-8">
              <h1
                className={`text-5xl lg:text-7xl font-bold mb-4 transition-all duration-1000 ease-out ${
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                WealthSense
              </h1>
              <p
                className={`text-2xl lg:text-3xl text-emerald-600 font-medium transition-all duration-1000 ease-out delay-300 ${
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Smart Financial Insights With AI
              </p>
               <div
                className={`text-left space-y-2 transition-all duration-1000 ease-out delay-700 ${
                  isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                } p-6 pt-10`}
              >
                <p className="text-lg text-slate-700 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
                  Alperen Albayrak
                </p>
                <p className="text-lg text-slate-700 animate-fade-in-up" style={{ animationDelay: "0.9s" }}>
                  Eyüil Kartal
                </p>
                <p className="text-lg text-slate-700 animate-fade-in-up" style={{ animationDelay: "1.0s" }}>
                  Ahmet Yiğit Kılıç
                </p>
                <p className="text-sm text-slate-500 mt-4 animate-fade-in-up" style={{ animationDelay: "1.1s" }}>
                  Supervisor: Assoc. Prof. Ali Seydi Keceli
                </p>
              </div>
            </div>

           <div style={{ width: "100%", maxWidth: "700px", marginLeft: "auto" }}>
            <img
              src="/human.svg"
              alt="WealthSense AI Robot"
              className={`object-fill transition-all duration-1000 ease-out ${
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-75"
              }`}
              draggable={false}
            />
           </div>
          </div>
        </div>

        {/* Embedded YouTube Video */}
        <div className="flex justify-center my-12">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/7gtnNfgsaVU?si=zMND9EAnVgU0igwC"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="rounded-xl shadow-lg w-full max-w-2xl"
          ></iframe>
        </div>

        {/* Dashboard Mockups */}
        <div
          id="dashboards"
          data-animate
          className={`grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 transition-all duration-1000 ease-out ${
            visibleSections.has("dashboards") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
            <CardContent className="p-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-4 mb-4 h-48 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="text-slate-700 text-center">
                  <div className="w-full h-32 bg-gradient-to-r from-blue-200 to-emerald-200 rounded mb-2 flex items-center justify-center animate-pulse-slow">
                    <span className="text-sm font-medium">Financial Charts & Analytics</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-white/70 p-1 rounded shadow-sm animate-bounce" style={{ animationDelay: "0s" }}>
                      AAPL
                    </div>
                    <div
                      className="bg-white/70 p-1 rounded shadow-sm animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    >
                      GOOGL
                    </div>
                    <div
                      className="bg-white/70 p-1 rounded shadow-sm animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    >
                      MSFT
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center text-slate-800">Dashboard</h3>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group animation-delay-200">
            <CardContent className="p-6">
              <div className="bg-gradient-to-br from-emerald-50 to-blue-100 rounded-lg p-4 mb-4 h-48 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="text-slate-700 text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 via-blue-400 to-yellow-400 mx-auto mb-2 flex items-center justify-center animate-bounce">
                    <span className="text-3xl">🔮</span>
                  </div>
                  <div className="text-xs font-medium">AI Forecasting & Predictions</div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center text-slate-800">Forecasting</h3>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group animation-delay-400">
            <CardContent className="p-6">
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-4 mb-4 h-48 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="text-slate-700 text-center w-full">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between bg-white/70 p-2 rounded shadow-sm animate-slide-in-left">
                      <span className="font-medium">Holdings</span>
                      <span className="font-bold">$10,000</span>
                    </div>
                    <div className="flex justify-between bg-white/70 p-2 rounded shadow-sm animate-slide-in-left animation-delay-100">
                      <span className="font-medium">Gains</span>
                      <span className="text-emerald-600 font-bold">+5.2%</span>
                    </div>
                    <div className="flex justify-between bg-white/70 p-2 rounded shadow-sm animate-slide-in-left animation-delay-200">
                      <span className="font-medium">Total</span>
                      <span className="font-bold">$10,520</span>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center text-slate-800">Portfolio Management</h3>
            </CardContent>
          </Card>
        </div>

        {/* Animated Separator Line */}
        <div
          id="separator"
          data-animate
          className={`w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-16 transition-all duration-1000 ease-out ${
            visibleSections.has("separator") ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
        ></div>

        {/* Description Section */}
        <div
          id="description"
          data-animate
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 transition-all duration-1000 ease-out ${
            visibleSections.has("description") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="space-y-6">
            <p className="text-emerald-700 text-lg leading-relaxed animate-fade-in-up">
              <strong className="text-slate-800">WealthSense</strong> is a web-based financial analysis platform
              designed to help users understand and manage their investments with confidence.
            </p>

            <div className="space-y-4">
              <div className="animate-slide-in-right animation-delay-200">
                <h3 className="text-emerald-700 font-semibold text-lg flex items-center">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
                  Interactive Portfolio Builder
                </h3>
              </div>
              <div className="animate-slide-in-right animation-delay-300">
                <h3 className="text-emerald-700 font-semibold text-lg flex items-center">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
                  Dynamic Financial Charts
                </h3>
              </div>
              <div className="animate-slide-in-right animation-delay-400">
                <h3 className="text-emerald-700 font-semibold text-lg flex items-center">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
                  AI-Powered Forecasting
                </h3>
              </div>
              <div className="animate-slide-in-right animation-delay-500">
                <h3 className="text-emerald-700 font-semibold text-lg flex items-center">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></span>
                  Smart Investment Recommendations
                </h3>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed animate-fade-in-up animation-delay-600">
              Users can manually build and track their portfolios, visualize market movements through rich, responsive
              charts, and receive AI-powered forecasts for asset optimization based on economic indicators at various
              time granularities. The platform also offers personalized investment suggestions and portfolio
              optimization tools, enhancing decision-making through data-driven insights.
            </p>

            <p className="text-slate-600 leading-relaxed animate-fade-in-up animation-delay-700">
              Technically, WealthSense is built with <strong className="text-slate-800">React</strong>,{" "}
              <strong className="text-slate-800">Django REST Framework</strong>,{" "}
              <strong className="text-slate-800">PostgreSQL</strong>, and{" "}
              <strong className="text-slate-800">InfluxDB</strong>, ensuring a responsive, scalable, and efficient
              experience. Forecasting models are trained using <strong className="text-slate-800">Nixtla</strong> and
              other AI libraries, managed via <strong className="text-slate-800">MLflow</strong>, and integrated
              seamlessly into the platform. Financial data is sourced from{" "}
              <strong className="text-slate-800">Alpha Vantage</strong> and updated daily, ensuring users always have
              access to timely and accurate information.
            </p>
          </div>

          <div className="flex items-center justify-center animate-float">
            <div className="bg-gradient-to-br from-emerald-100 to-blue-100 rounded-full p-8 relative shadow-2xl">
              <div className="w-48 h-48 bg-gradient-to-br from-emerald-200 to-blue-200 rounded-full flex items-center justify-center relative animate-pulse-slow">
                <div className="text-emerald-800 text-center">
                  <div className="text-4xl mb-2 animate-bounce">💰</div>
                  <div className="text-sm font-semibold">AI-Powered</div>
                  <div className="text-sm">Financial Insights</div>
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-sm animate-ping">
                  $
                </div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm animate-ping animation-delay-500">
                  📊
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div
          id="architecture"
          data-animate
          className={`mb-16 transition-all duration-1000 ease-out ${
            visibleSections.has("architecture") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <Card className="bg-white/60 backdrop-blur-sm border-slate-200 shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-8 text-center text-slate-800 animate-fade-in-up">
                System Elements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div className="space-y-3 animate-scale-in animation-delay-200">
                  <Badge
                    variant="outline"
                    className="bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200 transition-colors duration-300"
                  >
                    WEB APP
                  </Badge>
                  <div className="text-sm text-slate-600 font-medium">Frontend (NextJS)</div>
                </div>
                <div className="space-y-3 animate-scale-in animation-delay-400">
                  <Badge
                    variant="outline"
                    className="bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200 transition-colors duration-300"
                  >
                    BACKEND
                  </Badge>
                  <div className="text-sm text-slate-600 font-medium">Django REST</div>
                </div>
                <div className="space-y-3 animate-scale-in animation-delay-600">
                  <Badge
                    variant="outline"
                    className="bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200 transition-colors duration-300"
                  >
                    DATABASE
                  </Badge>
                  <div className="text-sm text-slate-600 font-medium">PostgreSQL & InfluxDB</div>
                </div>
                <div className="space-y-3 animate-scale-in animation-delay-800">
                  <Badge
                    variant="outline"
                    className="bg-orange-100 text-orange-800 border-orange-300 hover:bg-orange-200 transition-colors duration-300"
                  >
                    AI PIPELINE
                  </Badge>
                  <div className="text-sm text-slate-600 font-medium">MLflow & Forecasting</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div
          id="footer"
          data-animate
          className={`flex justify-center items-center pt-8 border-t border-slate-200 transition-all duration-1000 ease-out ${
            visibleSections.has("footer") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center animate-fade-in-up animation-delay-300">
            <p className="text-slate-600 font-medium">
              A comprehensive financial analysis platform powered by artificial intelligence
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
