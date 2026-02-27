import { useState } from "react";

interface DateFilterProps {
    onFilter: (startDate: string, endDate: string) => void;
    initialStartDate: string;
    initialEndDate: string;
}

export default function DateFilter({ onFilter, initialStartDate, initialEndDate }: DateFilterProps) {
    const [start, setStart] = useState(initialStartDate);
    const [end, setEnd] = useState(initialEndDate);

    return (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'end' }}>
            <div>
                <label style={{ display: 'block', fontSize: '12px' }}>Início</label>
                <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
            </div>
            <div>
                <label style={{ display: 'block', fontSize: '12px' }}>Fim</label>
                <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
            </div>
            <button onClick={() => onFilter(start, end)} style={{ padding: '5px 15px', cursor: 'pointer' }}>
                Filtrar
            </button>
        </div>
    );
}