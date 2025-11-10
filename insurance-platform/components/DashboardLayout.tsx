"use client";

import { ReactNode, useState } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export default function DashboardLayout({ children, activeModule, onModuleChange }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const modules = [
    { id: "dashboard", name: "Dashboard", icon: "🏠" },
    { id: "clients", name: "Client Management", icon: "👥" },
    { id: "policies", name: "Policy Management", icon: "📄", disabled: true },
    { id: "quotes", name: "Quotation Engine", icon: "💰", disabled: true },
    { id: "claims", name: "Claims Management", icon: "⚠️", disabled: true },
    { id: "commissions", name: "Commissions", icon: "💵", disabled: true },
    { id: "renewals", name: "Renewals", icon: "🔄", disabled: true },
    { id: "documents", name: "Document Management", icon: "📁", disabled: true },
    { id: "reports", name: "Reports & Analytics", icon: "📊", disabled: true },
    { id: "compliance", name: "Compliance", icon: "✅", disabled: true },
    { id: "integrations", name: "Integrations", icon: "🔗", disabled: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-lg hover:bg-blue-800 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold">InsuraLink Pro</h1>
                  <p className="text-xs text-blue-200">Insurance Broking Platform</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-blue-800 transition-colors relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-300 rounded-full flex items-center justify-center">
                  <span className="text-blue-900 font-semibold text-sm">A</span>
                </div>
                <span className="text-sm font-medium">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            isSidebarOpen ? "w-64" : "w-0"
          } bg-white border-r border-gray-200 transition-all duration-300 overflow-hidden`}
        >
          <div className="p-4 h-[calc(100vh-72px)] overflow-y-auto">
            <nav className="space-y-1">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => !module.disabled && onModuleChange(module.id)}
                  disabled={module.disabled}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeModule === module.id
                      ? "bg-blue-50 text-blue-700 font-medium"
                      : module.disabled
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-2xl">{module.icon}</span>
                  <span className="text-sm">{module.name}</span>
                  {module.disabled && (
                    <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                      Soon
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 p-6 ${isSidebarOpen ? "ml-0" : "ml-0"}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
