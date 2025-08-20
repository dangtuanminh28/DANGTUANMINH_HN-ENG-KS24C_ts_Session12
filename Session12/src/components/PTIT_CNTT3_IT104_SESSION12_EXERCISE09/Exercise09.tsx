import React from "react";
import Header from "./Header";
import TaskForm from "./TabsForm";
import Tabs from "./Tabs";
import TabsList from "./TabsList";

export default function Exercsie09() {
    return (
        <section className="vh-100 gradient-custom">
            <div className="container py-5 h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col col-xl-10">
                        <div className="card">
                            <div className="card-body p-5">
                                <Header />
                                <TaskForm />
                                <Tabs />
                                <TabsList />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}