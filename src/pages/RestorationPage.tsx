export default function RestorationPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-4xl">Реставрация</h1>
      <p className="max-w-3xl text-zinc-600">Проводим только бережные и обоснованные вмешательства, сохраняя историческую ценность предмета.</p>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-zinc-200 bg-white p-6">
          <h2 className="mb-3 font-serif text-2xl">Что делаем</h2>
          <p className="text-zinc-700">Столярная реставрация, перетяжка, обновление лака, ревизия электрики, патинирование, подбор отделок под проект.</p>
        </div>
        <div className="border border-zinc-200 bg-white p-6">
          <h2 className="mb-3 font-serif text-2xl">Что фиксируем</h2>
          <p className="text-zinc-700">Фото до/после, перечень работ, рекомендации по уходу и прогноз сохранности.</p>
        </div>
      </div>
    </div>
  );
}
