import { useState } from "react";
import { Form } from "./Form";
import { DataTable } from "./DataTable";

export function Container() {
    const [items, setItems] = useState([]);
    const [nextId, setNextId] = useState(1);

    const handleAddItem = (newItem) => {
        const itemWithId = {
            ...newItem,
            id: nextId
        };
        
        setItems(prevItems => {
            const existingIndex = prevItems.findIndex(item => item.date === newItem.date);
            
            if (existingIndex >= 0) {
                const updatedItems = [...prevItems];
                updatedItems[existingIndex] = {
                    ...updatedItems[existingIndex],
                    distance: String(Number(updatedItems[existingIndex].distance) + Number(newItem.distance))
                };
                return updatedItems;
            } else {
                return [...prevItems, itemWithId].sort((a, b) => 
                    new Date(b.date.split('.').reverse().join('-')) - 
                    new Date(a.date.split('.').reverse().join('-'))
                );
            }
        });
        
        setNextId(prevId => prevId + 1);
    };

    const handleRemoveItem = (id) => {
        setItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    return (
        <div className="container">
            <Form onAddItem={handleAddItem} />
            <DataTable items={items} onRemoveItem={handleRemoveItem} />
        </div>
    );
}