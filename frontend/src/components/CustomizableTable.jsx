import React, { useState } from 'react';

// Customizable Table Component
const CustomizableTable = () => {
    // State for columns and rows
    const [columns, setColumns] = useState(['Column 1', 'Column 2']);
    const [rows, setRows] = useState([['', '']]);

    // Add a new column
    const addColumn = () => {
        setColumns([...columns, `Column ${columns.length + 1}`]);
        setRows(rows.map(row => [...row, '']));  // Add empty cell to each row
    };

    // Remove a column
    const removeColumn = (index) => {
        setColumns(columns.filter((_, colIndex) => colIndex !== index));
        setRows(rows.map(row => row.filter((_, colIndex) => colIndex !== index)));
    };

    // Add a new row
    const addRow = () => {
        setRows([...rows, new Array(columns.length).fill('')]);
    };

    // Remove a row
    const removeRow = (index) => {
        setRows(rows.filter((_, rowIndex) => rowIndex !== index));
    };

    // Handle editing a cell
    const handleCellChange = (rowIndex, colIndex, value) => {
        const updatedRows = rows.map((row, rIndex) =>
            rIndex === rowIndex ? row.map((cell, cIndex) => cIndex === colIndex ? value : cell) : row
        );
        setRows(updatedRows);
    };

    return (
        <div className="table-container">
            <h1>Customizable Table</h1>

            {/* Table */}
            <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        {columns.map((column, colIndex) => (
                            <th key={colIndex}>
                                {column}
                                <button onClick={() => removeColumn(colIndex)} style={{ marginLeft: '5px' }}>Remove</button>
                            </th>
                        ))}
                        <th>
                            <button onClick={addColumn}>Add Column</button>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {row.map((cell, colIndex) => (
                                <td key={colIndex}>
                                    <input
                                        type="text"
                                        value={cell}
                                        onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                                    />
                                </td>
                            ))}
                            <td>
                                <button onClick={() => removeRow(rowIndex)}>Remove Row</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Add Row Button */}
            <div style={{ marginTop: '10px' }}>
                <button onClick={addRow}>Add Row</button>
            </div>
        </div>
    );
};

export default CustomizableTable;
