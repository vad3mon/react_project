import React, { useState, useRef, useEffect } from 'react';
import ProductPanel from './components/ProductPanel';
import './App.css';

function App() {
  const [products, setProducts] = useState([
    { id: Date.now(), name: '', quantity: '', price: '' }
  ]);
  const [totalSum, setTotalSum] = useState('0.00');
  const [focusIndex, setFocusIndex] = useState(0);
  const inputRefs = useRef([]);

  // Установка фокуса на первую панель при первом рендере
  useEffect(() => {
    if (products.length === 1 && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Установка фокуса на новую панель после добавления
  useEffect(() => {
    if (focusIndex !== null && inputRefs.current[focusIndex]) {
      inputRefs.current[focusIndex].focus();
      setFocusIndex(null);
    }
  }, [products, focusIndex]);

  // Добавление нового продукта с учетом индекса нажатого
  const addProductAfter = (index) => {
    const newProduct = {
      id: Date.now(),
      name: '',
      quantity: '',
      price: ''
    };
    const newProducts = [
      ...products.slice(0, index + 1),
      newProduct,
      ...products.slice(index + 1)
    ];
    setProducts(newProducts);
    setFocusIndex(index + 1); //Выставляем фокус
  };

  // Удаление продукта (если больше 1)
  const deleteProduct = (id) => {
    if (products.length > 1) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  // Обновление полей продукта
  const updateProduct = (id, field, value) => {
    setProducts(products.map(product =>
        product.id === id ? { ...product, [field]: value } : product
    ));
  };

  // Подсчет итоговой суммы
  const calculateTotal = () => {
    const total = products.reduce((sum, product) => {
      const quantity = parseFloat(product.quantity) || 0;
      const price = parseFloat(product.price) || 0;
      return sum + (quantity * price);
    }, 0);
    setTotalSum(total.toFixed(2));
  };

  return (
      <div className="container">
        <h1>Список продуктов</h1>

        <div className="product-list">
          {products.map((product, index) => (
              <ProductPanel
                  key={product.id}
                  product={product}
                  onUpdate={updateProduct}
                  onDelete={deleteProduct}
                  onAdd={addProductAfter}
                  index={index}
                  inputRef={el => inputRefs.current[index] = el}
                  canDelete={products.length > 1}
              />
          ))}
        </div>

        <div className="controls">
          <button onClick={calculateTotal} className="btn-calculate">
            Рассчитать сумму
          </button>
          <div className="total">
            Общая сумма: {totalSum} ₽
          </div>
        </div>
      </div>
  );
}

export default App;