import { useState } from 'react'
import Card from './Card.jsx'

const products = [
  { title: 'Тетрадь', description: 'Для заметок и учебных записей.', price: '450 ₸' },
  { title: 'Ручка', description: 'Простая синяя шариковая ручка.', price: '250 ₸' },
  { title: 'Папка', description: 'Чтобы хранить учебные материалы.', price: '700 ₸' },
]

function App() {
  const [selected, setSelected] = useState('')

  return (
    <main className="catalog">
      <header className="catalog-header">
        <p>Практическая работа 2</p>
        <h1>Учебные товары</h1>
      </header>
      <section className="card-list" aria-label="Список товаров">
        {products.map((product) => (
          <Card
            key={product.title}
            {...product}
            onSelect={() => setSelected(product.title)}
          />
        ))}
      </section>
      <p className="selection" aria-live="polite">
        {selected ? `Выбрана карточка: ${selected}` : 'Выберите карточку.'}
      </p>
    </main>
  )
}

export default App
