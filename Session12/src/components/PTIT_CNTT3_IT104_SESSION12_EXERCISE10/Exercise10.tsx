import React from "react";
import StudentControl from "./StudentControl";
import StudentList from "./StudentList";
import StudentForm from "./StudentForm";
import "./style.css"

export default function Exercise10() {
    return (
        <div className="row">

            <div className="col-lg-7 grid-margin stretch-card">
                <div className="card">
                    <StudentControl />
                    <StudentList />
                </div>
            </div>

            <div className="col-5 grid-margin">
                <StudentForm />
            </div>
        </div>
    );
}