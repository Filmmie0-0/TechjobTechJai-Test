import React, { useState } from "react";

const mockJobs = [
    { id: 1, name: "ซ่อมหลังคา", date: "18-11-2025" },
    { id: 2, name: "ทาสีห้องนอน", date: "17-11-2025" },
    { id: 3, name: "ติดตั้งหน้าต่าง", date: "16-11-2025" },
    { id: 4, name: "ปูกระเบื้อง", date: "15-11-2025" },
];

const th = {
    padding: "0.8rem",
    textAlign: "left",
    fontWeight: 600,
    color: "#555"
};

const tr = {
    background: "#F4F6F7",
    marginBottom: "10px"
};

const td = {
    padding: "1rem",
    verticalAlign: "middle"
};

const btnReport = {
    padding: "5px 15px",
    background: "#FFB6C1",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
};

const textarea = {
    width: "100%",
    height: "120px",
    background: "#e6e6e6",
    borderRadius: "10px",
    padding: "1rem",
    outline: "none",
    border: "none",
    resize: "none",
    marginTop: "0.5rem"
};

const sendBtn = {
    background: "#FF8090",
    padding: "10px 20px",
    borderRadius: "20px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: "1rem"
};

export default function LeaderReport() {

    const [selectedJob, setSelectedJob] = useState(null);
    const [reports, setReports] = useState([]);

    const [detail, setDetail] = useState("");
    const [note, setNote] = useState("");

    const handleSend = () => {
        const newReport = {
            jobId: selectedJob.id,
            title: selectedJob.name,
            detail,
            note,
            date: new Date().toLocaleString(),
        };

        setReports([...reports, newReport]);
        setSelectedJob(null);
        setDetail("");
        setNote("");
    };

    return (
        <div style={{ width: "100%", padding: "30px 40px", marginLeft: "14rem"}}>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>Good morning</h3>

            {!selectedJob && (
                <>
                    <h5 style={{ marginBottom: "1rem", marginLeft: "5rem" }}>รายงาน</h5>

                    <div style={{
                        width: "80%",
                        marginLeft: "5rem",
                        background: "#fff",
                        padding: "1rem",
                        borderRadius: "20px"
                    }}>
                        <table style={{ width: "100%", borderCollapse: "collapse",borderRadius: "20px" }}>
                            <thead>
                                <tr style={{ background: "#eaeaea" }}>
                                    <th style={th}>ลำดับ</th>
                                    <th style={th}>รายละเอียดงาน</th>
                                    <th style={th}>วันเดือนปี</th>
                                    <th style={th}></th>
                                </tr>
                            </thead>

                            <tbody>
                                {mockJobs.map(job => (
                                    <tr key={job.id} style={tr}>
                                        <td style={td}>{job.id}</td>
                                        <td style={td}>{job.name}</td>
                                        <td style={td}>{job.date}</td>
                                        <td style={td}>
                                            <button
                                                onClick={() => setSelectedJob(job)}
                                                style={btnReport}
                                            >
                                                รายงาน
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div style={{ marginTop: "1.5rem" }}>
                        {reports.map((r, i) => (
                            <div
                                key={i}
                                onClick={() => {
                                    setSelectedJob({
                                        id: r.jobId,
                                        title: r.title,
                                        name: r.title,
                                        detail: r.detail,
                                        note: r.note,
                                        date: r.date
                                    });
                                    setDetail(r.detail);
                                    setNote(r.note);
                                }}
                                style={{
                                    width: "80%",
                                    marginLeft: "5rem",
                                    background: "#e6e6e6",
                                    padding: "1rem",
                                    borderRadius: "15px",
                                    marginTop: "10px",
                                    cursor: "pointer"
                                }}
                            >
                                <div><strong>งาน:</strong> {r.title}</div>
                                <div><strong>วันที่ส่ง:</strong> {r.date}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {selectedJob && (
                <div style={{
                    width: "80%",
                    marginLeft: "5rem",
                    marginTop: "2rem",
                    background: "#fff",
                    borderRadius: "20px",
                    padding: "2rem"
                }}>
                    <div
                        onClick={() => {
                            setSelectedJob(null);
                            setDetail("");
                            setNote("");
                        }}
                        style={{ fontSize: "1.5rem", cursor: "pointer", marginBottom: "1rem" }}>
                        <i class="bi bi-arrow-left"></i>
                    </div>

                    <h4 style={{ marginBottom: "1rem" }}>
                        รายงานงาน : {selectedJob.title || selectedJob.name}
                    </h4>

                    <div>
                        <div>รายละเอียดงาน</div>
                        <textarea
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            style={textarea}
                        />

                        <div style={{ marginTop: "1rem" }}>เพิ่มเติม / แก้ไข</div>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            style={textarea}
                        />
                    </div>

                    <div style={{ textAlign: "right", marginTop: "1.5rem" }}>
                        <button onClick={handleSend} style={sendBtn}>ส่ง</button>
                    </div>
                </div>
            )}
        </div>
    );
}