import React from 'react';
import { CATEGORIES } from '../../utils/constants';
import '../../styles/general.css';

export default function CategoryPills({ active = 'All', onChange }) {
    return (
        <div className="category-pills-container">
            <div className="category-pills">
                {CATEGORIES.map((category) => (
                    <button
                        key={category}
                        className={`pill ${active === category ? 'active' : ''}`}
                        onClick={() => onChange?.(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
}
