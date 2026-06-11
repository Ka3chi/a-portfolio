import { MenuNav } from "./components/Menu-Nav"
import { Footer } from "./components/Footer"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="mx-auto flex h-16 max-w-6xl justify-center items-center px-8 py-28 bg-amber-200">

          <h1 className="font-black">AA</h1>
          <div className="flex w-[100%]"> </div>
          <MenuNav />

        </header>

        <main>
          {children}
        </main>

        <footer className="mx-auto flex h-16 max-w-6xl justify-center items-center px-8 py-28 bg-amber-200">

          <Footer />

        </footer>
      </body>
    </html>
  )
}