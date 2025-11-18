import React from 'react';

const ProductPanel = ({ product, onUpdate, onDelete, onAdd, index, inputRef, canDelete }) => {
    const formatNumberInput = (value, maxDecimals) => {
        let formatted = value.replace(/[^0-9.]/g, '');

        const parts = formatted.split('.');
        if (parts.length > 2) {
            formatted = parts[0] + '.' + parts.slice(1).join('');
        }

        if (parts.length === 2 && parts[1].length > maxDecimals) {
            formatted = parts[0] + '.' + parts[1].slice(0, maxDecimals);
        }

        return formatted;
    };

    const handleQuantityChange = (e) => {
        const value = formatNumberInput(e.target.value, 5);
        onUpdate(product.id, 'quantity', value);
    };

    const handlePriceChange = (e) => {
        const value = formatNumberInput(e.target.value, 2);
        onUpdate(product.id, 'price', value);
    };

    return (
        <div className="product-panel">
            <input
                name="name"
                ref={inputRef}
                type="text"
                value={product.name}
                onChange={(e) => onUpdate(product.id, 'name', e.target.value)}
                placeholder="Наименование"
            />
            <input
                name="quantity"
                type="text"
                value={product.quantity}
                onChange={handleQuantityChange}
                placeholder="Количество"
                inputMode="decimal"
            />
            <input
                name="price"
                type="text"
                value={product.price}
                onChange={handlePriceChange}
                placeholder="Цена"
                inputMode="decimal"
            />
            <button
                className="btn-add"
                onClick={() => onAdd(index)}
            >
                +
            </button>
            <button
                className='btn-remove'
                onClick={() => onDelete(product.id)}
                disabled={!canDelete}
            >
                -
            </button>
        </div>
    );
};

export default ProductPanel;