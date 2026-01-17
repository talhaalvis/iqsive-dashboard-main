import Image from "next/image"
import { LoginForm } from "@/components/LoginForm"

export const metadata = {
  title: "Login | Iqsive Dashboard",
  description: "Login to your Iqsive Dashboard account",
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      {/* Left Side - Hero Section */}
      <div className="relative hidden w-full md:flex md:w-1/2 flex-col justify-between p-12 text-white overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#072021] backdrop-blur-[2px]" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/assets/images/logo.svg"
              alt="Logo"
              width={220}
              height={220}
              className=""
              priority
            />
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <h2 className="text-5xl font-extrabold leading-tight mb-6">
            Empower your workflow with <span className="text-[#81E541]">Intelligent</span> Insights.
          </h2>
          <p className="text-xl text-white leading-relaxed font-light">
            Capture, analyze, and optimize your business performance with our state-of-the-art dashboard platform. Join thousands of creators today.
          </p>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-4 py-4 px-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 w-fit shadow-lg">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="size-8 rounded-full border-2 border-[#81E541] bg-[#81E541]" />
              ))}
            </div>
            <p className="text-sm font-medium">Joined by 10,000+ authors globally</p>
          </div>
        </div>
      </div>

      {/* Mobile Header (Visible only on small screens) */}
      <div className="md:hidden flex items-center justify-center p-8 bg-[#072021] text-white">
        <Image
          src="/assets/images/logo.svg"
          alt="Logo"
          width={150}
          height={150}
        />
      </div>

      {/* Right Side - Form Section */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 md:p-12 lg:p-20 bg-background">
        <div className="w-full max-w-[400px]">
          <LoginForm />
        </div>
      </div>
    </main>
  )
}
