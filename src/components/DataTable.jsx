export function DataTable({ items, onRemoveItem }) {
    const handleEdit = () => {
        console.log('Редактирование');
    };

    if (!items || items.length === 0) {
        return <div className="empty-state">Нет данных о тренировках</div>;
    }

    return (
        <div className="data-table">
            <div className="table-header">
                <div className="col-date">Дата (ДД.ММ.ГГГГ)</div>
                <div className="col-distance">Пройдено км</div>
                <div className="col-actions">Действия</div>
            </div>
            <div className="table-body" id="tableBody">
                {items.map(item => (
                    <div key={item.id} className="table-row">
                        <div className="col-date">{item.date}</div>
                        <div className="col-distance">{item.distance}</div>
                        <div className="col-actions">
                            <button 
                                className="action-btn edit-btn" 
                                title="Редактировать"
                                onClick={() => handleEdit()}
                            >
                                ✎
                            </button>
                            <button 
                                className="action-btn delete-btn" 
                                title="Удалить"
                                onClick={() => onRemoveItem(item.id)}
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}