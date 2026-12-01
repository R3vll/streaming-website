import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomePage } from '@/pages/HomePage'
import { CatalogPage } from '@/pages/CatalogPage'
import { GenrePage } from '@/pages/GenrePage'
import { BookmarksPage } from '@/pages/BookmarksPage'
import { SearchPage } from '@/pages/SearchPage'

export default function App() {
  return (
    <HashRouter>
      <TooltipProvider>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Header />
          <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-16 pt-20 sm:px-6 xl:px-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movies" element={<CatalogPage kind="movie" />} />
              <Route path="/tv" element={<CatalogPage kind="tv" />} />
              <Route path="/anime" element={<CatalogPage kind="anime" />} />
              <Route path="/live-sports" element={<CatalogPage kind="sports" />} />
              <Route path="/genre" element={<GenrePage />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </HashRouter>
  )
}
