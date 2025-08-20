import React from 'react'

export default function UserInfo() {
    const user = {
        name: "Nguyễn Văn A",
        gender: "Nam",
        birth: 6/3/2024,
        email: "nva@example.com",
        address: "Thanh Xuân, Hà Nội",
    };

    return (
        <div>
            <h2>Thông tin cá nhân</h2>
            <p><strong>Họ và tên:</strong> {user.name}</p>
            <p><strong>Giới tính:</strong> {user.gender}</p>
            <p><strong>Ngày sinh:</strong> {user.birth}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Địa chỉ:</strong> {user.address}</p>
        </div>
    )
}
