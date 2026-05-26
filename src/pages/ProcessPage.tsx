const steps = [
  'Бриф и референсы: стилистика, функции, сроки и бюджет.',
  'Поиск по дилерской сети и европейским аукционам.',
  'Проверка происхождения, состояния и соответствия проекту.',
  'Резерв/выкуп, упаковка, доставка и таможенное сопровождение.',
  'Реставрация и финишная подготовка к установке.',
];

export default function ProcessPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-4xl">Процесс</h1>
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-4 border-b border-zinc-200 pb-4">
            <span className="font-serif text-2xl text-amber-900">{String(i + 1).padStart(2, '0')}</span>
            <p className="text-zinc-700">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
