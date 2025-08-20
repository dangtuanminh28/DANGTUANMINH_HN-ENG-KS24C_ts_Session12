import React from 'react'

export default function FormatName() {
    const user = {
        firstName: "Nguyễn Văn",
        lastName: "Nam"
    };
    return (
        <div>
            Họ và tên: {formatName(user)}
        </div>
    )
}

function formatName(user: { firstName: string, lastName: string }): string {
    return user.firstName + " " + user.lastName;
}