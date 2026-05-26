export default function ForDesignersPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-4xl">Для дизайнеров</h1>
      <p className="max-w-3xl text-zinc-600">Работаем как external sourcing-команда: подбираем позиции в рамках концепции, бюджета и сроков комплектации.</p>
      <div className="grid gap-6 md:grid-cols-3">
        {['White label сопровождение', 'Подбор по moodboard и планировке', 'Консолидация лотов и логистики'].map((item) => (
          <div key={item} className="border border-zinc-200 bg-white p-6 text-zinc-700">{item}</div>
        ))}
      </div>
    </div>
  );
}
