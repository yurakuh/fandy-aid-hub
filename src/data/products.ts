export type Product = {
  id: string;
  title: string;
  country: string;
  period: string;
  category: string;
  materials: string;
  dimensions: string;
  condition: string;
  restorationPotential: string;
  interiorFit: string;
  styles: string[];
  estimatedDelivery: string;
  images: string[];
  scenario: string;
};

export const products: Product[] = [
  {
    id: 'italian-console-1960',
    title: 'Итальянская консоль из ореха, 1960-е',
    country: 'Италия',
    period: '1960-е',
    category: 'Мебель',
    materials: 'Орех, латунь, стекло',
    dimensions: 'Ш 148 × Г 42 × В 82 см',
    condition: 'Хорошее антикварное состояние, легкая патина на латуни',
    restorationPotential: 'Деликатная полировка фасада и обновление защитного лака',
    interiorFit: 'Идеальна для входной группы, за диваном или в столовой как буфет-консоль',
    styles: ['Mid-century', 'Тихая классика', 'Современная эклектика'],
    estimatedDelivery: '5–7 недель до Москвы/Санкт-Петербурга',
    images: ['https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80'],
    scenario: 'Прихожая в квартире с высокими потолками; зона welcome в бутиковом офисе.',
  },
  {
    id: 'french-floor-lamp-1970',
    title: 'Французский торшер с пергаментным абажуром, 1970-е',
    country: 'Франция',
    period: '1970-е',
    category: 'Свет',
    materials: 'Бронза, пергамент, текстильный шнур',
    dimensions: 'В 164 × Ø 46 см',
    condition: 'Очень хорошее состояние, электрика проверена',
    restorationPotential: 'Замена внутреннего диффузора и мягкая чистка пергамента',
    interiorFit: 'Работает как акцент в гостиной, библиотеке или мастер-спальне',
    styles: ['Parisian', 'Modern Classic', 'Japandi Luxe'],
    estimatedDelivery: '4–6 недель',
    images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80'],
    scenario: 'Читальный угол у кресла; камерное освещение в lounge-зоне отеля.',
  },
  {
    id: 'danish-dining-set-1950',
    title: 'Датский обеденный комплект, тиковое дерево, 1950-е',
    country: 'Дания',
    period: '1950-е',
    category: 'Мебель',
    materials: 'Тик, шерстяная обивка',
    dimensions: 'Стол 180 × 92 × 74 см; 6 стульев',
    condition: 'Требует локальной перетяжки двух сидений',
    restorationPotential: 'Реставрация шпона столешницы и новая обивка в европейской ткани',
    interiorFit: 'Подходит для семейной кухни-гостиной и для переговорных комнат в жилом стиле',
    styles: ['Scandinavian', 'Organic Modern', 'Soft Minimal'],
    estimatedDelivery: '6–8 недель',
    images: ['https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=80'],
    scenario: 'Большая кухня-гостиная; переговорная private office.',
  },
];
