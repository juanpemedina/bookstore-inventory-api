import type { ComponentType } from 'react'
import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom'
import { Toaster } from 'sonner'
import './App.css'
import { BookCreatePage } from './features/books/pages/BookCreatePage'
import { BookDetailPage } from './features/books/pages/BookDetailPage'
import { BookEditPage } from './features/books/pages/BookEditPage'
import { BookListPage } from './features/books/pages/BookListPage'
import { NotFoundPage } from './features/books/pages/NotFoundPage'

/** Valida el :id de la URL antes de pedir el libro */
function WithBookId({ page: Page }: { page: ComponentType<{ id: number }> }) {
  const { id = '' } = useParams()
  return /^[1-9]\d*$/.test(id) ? <Page key={id} id={Number(id)} /> : <NotFoundPage />
}

export default function App() {
  return (
    <BrowserRouter>
      <header className="topbar">
        <Link to="/" className="topbar__brand">
          Librería-Inventario
        </Link>
        <Link to="/books/new" className="button button--primary">
          Nuevo libro
        </Link>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<BookListPage />} />
          <Route path="/books/new" element={<BookCreatePage />} />
          <Route path="/books/:id" element={<WithBookId page={BookDetailPage} />} />
          <Route path="/books/:id/edit" element={<WithBookId page={BookEditPage} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Toaster richColors closeButton position="bottom-right" />
    </BrowserRouter>
  )
}
