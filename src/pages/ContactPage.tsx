export default function ContactPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-4xl">Контакты</h1>
      <p className="max-w-2xl text-zinc-600">Основной формат связи — Telegram-запрос с кратким брифом: тип проекта, сроки, бюджетный диапазон и референсы.</p>
      <div className="border border-zinc-200 bg-white p-8">
        <a className="inline-block border border-amber-900 px-6 py-3 text-sm uppercase tracking-[0.16em] text-amber-900" href="https://t.me" target="_blank" rel="noreferrer">Оставить запрос в Telegram</a>
        <p className="mt-4 text-sm text-zinc-500">Также можно написать на hello@ateliernordest.eu</p>
      </div>
    </div>
  );
}
