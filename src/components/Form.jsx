import { useState } from "react";

export function Form({ onAddItem }) {
    const [formData, setFormData] = useState({
        date: '',
        distance: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.date || !formData.distance) {
            alert('Пожалуйста, заполните все поля');
            return;
        }

        const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;
        if (!dateRegex.test(formData.date)) {
            alert('Дата должна быть в формате ДД.ММ.ГГГГ');
            return;
        }

        onAddItem(formData);
        
        setFormData({
            date: '',
            distance: ''
        });
    };

    return (
        <div className="form-container">
            <form id="trainingForm" onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Дата (ДД.ММ.ГГГГ)</label>
                        <input 
                            onChange={handleChange}
                            value={formData.date}
                            type="text" 
                            id="date" 
                            name="date" 
                            placeholder="20.07.2019" 
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="distance">Пройдено км</label>
                        <input 
                            onChange={handleChange}
                            value={formData.distance}
                            type="number" 
                            id="distance" 
                            name="distance" 
                            placeholder="5.7" 
                            step="0.1" 
                            min="0" 
                            required
                        />
                    </div>
                    <button type="submit" className="submit-btn">OK</button>
                </div>
            </form>
        </div>
    );
}