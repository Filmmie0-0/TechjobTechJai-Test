import React, { useState } from "react";
import { fetchTechnicians } from "../data/technicians";
import Form from "react-bootstrap/Form";

const LeaderList = () => {
    const technicians = fetchTechnicians();

    const [selected, setSelected] = useState(null);
    const [search, setSearch] = useState("");
    const [jobFilter, setJobFilter] = useState("");

    const allJobs = [...new Set(technicians.map(t => t.job))];

    const filteredTechs = technicians.filter(t => {
        const matchName = t.name.toLowerCase().includes(search.toLowerCase());
        const matchJob = jobFilter ? t.job === jobFilter : true;
        return matchName && matchJob;
    });

    return (
        <div style={{ width: "100%", minHeight: "100vh", marginLeft: "14rem" }}>
            <div
                style={{
                    padding: "30px 40px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <h3 style={{ fontWeight: 600 }}>รายชื่อช่าง</h3>

                <Form.Select
                    value={jobFilter}
                    onChange={(e) => setJobFilter(e.target.value)}
                    style={{ width: "200px", marginLeft: "1000px" }}
                >
                    <option value="">ประเภทงานทั้งหมด</option>
                    {allJobs.map((job, index) => (
                        <option key={index} value={job}>
                            {job}
                        </option>
                    ))}
                </Form.Select>
                <input
                    type="text"
                    placeholder="ค้นหาช่าง..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "250px",
                        padding: "10px 15px",
                        borderRadius: "25px",
                        border: "1px solid #000000ff",
                        outline: "none",
                        fontSize: "14px",
                    }}
                />
            </div>
            <div style={{ display: "flex", padding: "0 40px", height: "450px" }}>
                <div
                    style={{
                        width: "280px",
                        minHeight: "50px",
                        background: "white",
                        borderRadius: "20px",
                        padding: "20px",
                        boxShadow: "0 0 8px rgba(0,0,0,0.1)",
                        backgroundColor: "#dbfbffff",
                        marginRight: "40px",
                    }}
                >
                    {selected ? (
                        <>
                            <div
                                style={{
                                    width: "120px",
                                    height: "120px",
                                    borderRadius: "50%",
                                    backgroundColor: "#b0d8ff",
                                    margin: "0 auto",
                                }}
                            ></div>

                            <h4 style={{ textAlign: "center", marginTop: "15px" }}>
                                {selected.name}
                            </h4>

                            <p>ประเภทงาน : {selected.job}</p>
                            <p>เงินเดือน : {selected.salary.toLocaleString()} บาท</p>
                            <p>วันที่เริ่มงาน : {selected.startDate}</p>
                            <p>เบอร์โทร : {selected.phone}</p>
                            <p>สถานะ : {selected.status}</p>
                        </>
                    ) : (
                        <p
                            style={{
                                textAlign: "center",
                                marginTop: "80px",
                                color: "#999",
                            }}
                        >
                            เลือกช่างเพื่อดูรายละเอียด
                        </p>
                    )}
                </div>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(5, 1fr)",
                        gap: "20px",
                        flexGrow: 1,
                    }}
                >
                    {filteredTechs.map((t) => (
                        <div
                            key={t.id}
                            onClick={() => setSelected(t)}
                            style={{
                                width: "200px",
                                height: "200px",
                                background: "white",
                                borderRadius: "15px",
                                cursor: "pointer",
                                border:
                                    selected?.id === t.id
                                        ? "3px solid #ffffffff"
                                        : "1px solid #bb2e2eff",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                boxShadow:
                                    selected?.id === t.id
                                        ? "0 0 10px rgba(0, 150, 255, 0.4)"
                                        : "0 0 5px rgba(0,0,0,0.1)",
                            }}
                        >
                            <div
                                style={{
                                    width: "60px",
                                    height: "60px",
                                    borderRadius: "50%",
                                    background: "#D9D9D9",
                                    marginBottom: "10px",
                                }}
                            ></div>

                            <span style={{ fontSize: "14px" }}>{t.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LeaderList;