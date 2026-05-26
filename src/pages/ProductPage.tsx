import { useParams } from 'react-router-dom';
import { products } from '@/data/products';

export default function ProductPage() {
  const { id } = useParams();
  const item = products.find((p) => p.id === id) ?? products[0];

  return (
    <div className="space-y-10">
      <img className="h-[520px] w-full object-cover" src={item.images[0]} alt={item.title} />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{item.country} · {item.period}</p>
          <h1 className="font-serif text-4xl">{item.title}</h1>
          <p className="text-zinc-700"><span className="font-medium">Где предмет работает в интерьере:</span> {item.interiorFit}</p>
          <p className="text-zinc-700"><span className="font-medium">Возможная реставрация:</span> {item.restorationPotential}</p>
          <a className="inline-block border border-amber-900 px-5 py-3 text-xs uppercase tracking-[0.16em] text-amber-900" href="https://t.me" target="_blank" rel="noreferrer">Запросить через Telegram</a>
        </div>
        <dl className="space-y-3 text-sm text-zinc-700">
          <div><dt className="font-medium">Категория</dt><dd>{item.category}</dd></div>
          <div><dt className="font-medium">Материалы</dt><dd>{item.materials}</dd></div>
          <div><dt className="font-medium">Габариты</dt><dd>{item.dimensions}</dd></div>
          <div><dt className="font-medium">Состояние</dt><dd>{item.condition}</dd></div>
          <div><dt className="font-medium">Стили</dt><dd>{item.styles.join(', ')}</dd></div>
          <div><dt className="font-medium">Ориентировочная доставка</dt><dd>{item.estimatedDelivery}</dd></div>
        </dl>
      </div>
    </div>
  );
}
