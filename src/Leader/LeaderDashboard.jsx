import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, } from "recharts";

import "bootstrap-icons/font/bootstrap-icons.css";
import { fetchMouth } from "../data/month";
import { fetchTechnicians } from "../data/technicians";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LeaderDashboard = () => {

    const [technicians] = useState(fetchTechnicians());
    const navigate = useNavigate();
    const goCheckWork = () => navigate("/leader-work");
    const goReport = () => navigate("/leader-report");
    const months = fetchMouth();
    const [index, setIndex] = useState(10);

    const handlePrev = () => index > 0 && setIndex(index - 1);
    const handleNext = () => index < months.length - 1 && setIndex(index + 1);

    const current = months[index];


    const Prev = () => {
        if (index > 0) {
            setIndex(index - 1);
        }
    };

    const Next = () => {
        if (index < technicians.length - 1) {
            setIndex(index + 1);
        }
    };


    return (
        <div style={{ width: "100%", padding: "30px 40px", marginLeft: "14rem"}}>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>
                Good morning
            </h3>

            <div style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: "30px",
            }}>
                <div>
                    <h5 style={{ marginLeft: "2rem" }}>สถิติช่าง</h5>

                    <div className="shadow"
                        style={{
                            borderRadius: "20px",
                            padding: "25px",
                            width: "70rem",
                            height: "80%",
                        }}>

                        <div style={{ fontWeight: 500, marginBottom: 10 }}>
                            {current.month} 2025
                        </div>

                        <div style={{ marginBottom: 20 }}>
                            <button
                                className="btn btn-light btn-sm me-2"
                                onClick={handlePrev}
                                disabled={index === 0}
                            >
                                <i class="bi bi-arrow-left"></i> Prev
                            </button>

                            <button
                                className="btn btn-light btn-sm"
                                onClick={handleNext}
                                disabled={index === months.length - 1}
                            >
                                Next <i class="bi bi-arrow-right"></i>
                            </button>
                        </div>

                        <div style={{ width: "100%", height: 350 }}>
                            <ResponsiveContainer width="100%" height="80%">
                                <BarChart data={[current]}>
                                    <CartesianGrid stroke="#ccc" />

                                    <XAxis dataKey="month" />
                                    <YAxis />

                                    <Tooltip />
                                    <Legend />
                                    <Bar
                                        dataKey="income"
                                        fill="#3b82f6"
                                        barSize={50}
                                    />
                                    <Bar
                                        dataKey="jobs"
                                        fill="#10b981"
                                        barSize={50}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="shadow-sm"
                    style={{
                        borderRadius: "20px",
                        padding: "25px",
                        width: "90%",
                        height: "50%",
                        background: "#82c7ffff",
                    }}>

                    <h5 className="text-center mb-4">งาน</h5>

                    <div className="text-center">
                        <button className="btn btn-light shadow-sm"
                            style={{
                                width: 110,
                                height: 110,
                                borderRadius: "20px",
                                marginRight: "13rem",
                            }}>
                            <i className="bi bi-bag-plus-fill text-primary"
                                style={{ fontSize: 38 }}
                                onClick={goCheckWork}
                            ></i>
                        </button>
                        <p className="mt-2" style={{ marginRight: "13rem" }}>รอตรวจงานช่าง</p>
                    </div>

                    <div className="text-center mt-4">
                        <button className="btn btn-light shadow-sm"
                            style={{
                                width: 110,
                                height: 110,
                                borderRadius: "20px",
                                marginTop: "-15.5rem",
                                marginLeft: "14rem"
                            }}>
                            <i className="bi bi-bag-x-fill text-danger" style={{ fontSize: 38 }} onClick={goReport}></i>
                        </button>
                        <p style={{ marginLeft: "14rem", marginTop: "-4.3rem" }}>
                            รายงานปัญหา
                        </p>
                        <div>
                    <div className="flex items-center m-20">
                        <div className="text-6xl font-normal text-gray-800">
                            Tech
                        </div>
                        <div className="text-6xl text-white text-center bg-blue-400 rounded-full h-32 w-40 flex items-center justify-center ml-2 shadow-lg">
                            Job
                        </div>
                    </div>
                </div>
                    </div>
                </div>
            </div>
            <div className="shadow-sm bg-white mt-5"
                style={{
                    padding: "10px",
                    borderRadius: "20px",
                    width: "100%",
                }}>
                <iframe
                    title="google-map"
                    width="100%"
                    height="500px"
                    style={{ border: 0, borderRadius: "20px" }}
                    loading="lazy"
                    allowFullScreen
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.909791796097!2d100.52318631535134!3d13.736717501234078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2992c12345678%3A0xabcd1234ef5678!2zR29vZ2xlIE1hcHMgRXhhbXBsZQ!5e0!3m2!1sth!2sth!4v1700000000000"
                ></iframe>
            </div>
        </div>
    );
};

export default LeaderDashboard;