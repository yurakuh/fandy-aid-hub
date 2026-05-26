import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import ForDesignersPage from './pages/ForDesignersPage';
import ProcessPage from './pages/ProcessPage';
import RestorationPage from './pages/RestorationPage';
import ContactPage from './pages/ContactPage';

const links = [
  ['Главная', '/'],
  ['Каталог', '/catalog'],
  ['Для дизайнеров', '/for-designers'],
  ['Процесс', '/process'],
  ['Реставрация', '/restoration'],
  ['Контакты', '/contact'],
];

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-stone-50 text-zinc-800">
        <header className="border-b border-zinc-200/80">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <div>
              <p className="font-serif text-2xl tracking-wide">Atelier Nord Est</p>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Vintage Sourcing Bureau · Europe</p>
            </div>
            <nav className="hidden gap-6 text-sm md:flex">
              {links.map(([label, href]) => (
                <NavLink key={href} to={href} className={({ isActive }) => (isActive ? 'text-amber-900' : 'text-zinc-700')}>
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-12">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:id" element={<ProductPage />} />
            <Route path="/for-designers" element={<ForDesignersPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/restoration" element={<RestorationPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
