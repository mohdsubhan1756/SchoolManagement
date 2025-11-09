import React from 'react';

const MarksInput = ({ name, subject, type, value, setValue, index, min, max }) => {
    const handleChange = (e) => {
        const inputValue = e.target.value;
        setValue((prev) => {
            const newValue = [...prev];
            newValue[index] = inputValue === '' ? '' : Number(inputValue);
            return newValue;
        });
    };

    return (
        <div>
            <label htmlFor={name}>{subject}</label>
            <input
                type={type}
                id={name}
                name={name}
                placeholder="Enter marks"
                value={value !== undefined && value !== null ? value : ''}
                onChange={handleChange}
                min={min}
                max={max}
                required
            />
        </div>
    );
};

export default MarksInput;
