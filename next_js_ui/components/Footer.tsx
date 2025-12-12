import Image from "next/image"


export default function Footer() {
  return (
    <footer className="w-screen border-t bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="container px-6 py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/softwareLogo.png"
            alt="App logo"
            width={47}
            height={47}
            className="rounded-md"
            priority
          />
          <div>
            <div className="font-semibold">Your Ai Chatbot, enabling your curious ventures.</div>
            <div className="text-sm text-white">Web app uses a locally installed LLM</div>
          </div>
        </div>
        
      </div>
      <div className="border-t">
        <div className="container px-6 py-4 text-xs text-white text-center">
          © {new Date().getFullYear()} Launch Narrative Sofware. All rights reserved.
        </div>
      </div>
    </footer>
  )
}


