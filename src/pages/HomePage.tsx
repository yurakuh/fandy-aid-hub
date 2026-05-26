import { Link } from 'react-router-dom';
import { products } from '@/data/products';

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Европейский винтаж под проект</p>
          <h1 className="font-serif text-5xl leading-tight text-zinc-900">Подбираем мебель, свет и декор с характером — тихо, точно, под ваш интерьер.</h1>
          <p className="max-w-xl text-lg leading-relaxed text-zinc-600">Сопровождаем дизайнеров и частных клиентов: sourcing в Европе, проверка состояния и происхождения, покупка, логистика и реставрация.</p>
          <a className="inline-block border border-amber-900 px-6 py-3 text-sm uppercase tracking-[0.16em] text-amber-900" href="https://t.me" target="_blank" rel="noreferrer">Обсудить проект в Telegram</a>
        </div>
        <img className="h-[540px] w-full object-cover" src={products[0].images[0]} alt={products[0].title} />
      </section>

      <section className="space-y-8">
        <h2 className="font-serif text-3xl">Выборка текущих находок</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {products.map((item) => (
            <article key={item.id} className="space-y-4">
              <img className="h-64 w-full object-cover" src={item.images[0]} alt={item.title} />
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{item.country} · {item.period}</p>
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="text-sm text-zinc-600"><span className="font-medium text-zinc-800">Сценарий:</span> {item.scenario}</p>
              <Link className="text-sm uppercase tracking-[0.16em] text-amber-900" to={`/catalog/${item.id}`}>Смотреть предмет</Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
