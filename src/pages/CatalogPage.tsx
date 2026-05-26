import { Link } from 'react-router-dom';
import { products } from '@/data/products';

export default function CatalogPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-4xl">Каталог</h1>
      <p className="max-w-3xl text-zinc-600">Мы показываем только предметы с понятным происхождением и реалистичным сценарием интеграции в интерьер.</p>
      <div className="grid gap-8 md:grid-cols-2">
        {products.map((item) => (
          <article key={item.id} className="grid gap-4 border border-zinc-200 bg-white p-4">
            <img className="h-72 w-full object-cover" src={item.images[0]} alt={item.title} />
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-900">Страна происхождения: {item.country}</p>
              <h2 className="font-serif text-2xl">{item.title}</h2>
              <p className="text-sm text-zinc-600"><span className="font-medium text-zinc-800">Интерьерный сценарий:</span> {item.scenario}</p>
              <Link className="text-sm uppercase tracking-[0.16em] text-zinc-900" to={`/catalog/${item.id}`}>Подробнее</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
