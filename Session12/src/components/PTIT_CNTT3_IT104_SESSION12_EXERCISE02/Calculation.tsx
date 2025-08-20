import React from 'react';

export default function Calculation() {
    const add = (a: number, b: number): number => a + b;
    const minus = (a: number, b: number): number => a - b;
    const multiply = (a: number, b: number): number => a * b;
    const divide = (a: number, b: number): number => a / b;

    const a = 10;
    const b = 10;

    return (
        <div>
            <h3>Danh sách kết quả</h3>
            <ul>
                <li>{a} + {b} = {add(a, b)}</li>
                <li>{a} - {b} = {minus(a, b)}</li>
                <li>{a} * {b} = {multiply(a, b)}</li>
                <li>{a} / {b} = {divide(a, b)}</li>
            </ul>
        </div>
    )
}