import React from 'react'

export default function ColorBox() {
    return (
        <div style={{ display: "flex", gap: "20px", color: "white" }}>
            <div style={{ backgroundColor: "red", width: "200px", height: "200px", textAlign: "center", lineHeight: "200px" }}>Box</div>
            <div style={{ backgroundColor: "blue", width: "200px", height: "200px", textAlign: "center", lineHeight: "200px" }}>Box</div>
            <div style={{ backgroundColor: "green", width: "200px", height: "200px", textAlign: "center", lineHeight: "200px" }}>Box</div>
        </div>
    )
}