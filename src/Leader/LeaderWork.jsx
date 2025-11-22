import React, { useState } from 'react';

const mockJobs = [
    { id: 1, name: 'ซ่อมหลังคา', date: '18-11-2025', statusColor: '#F7DC6F' },
    { id: 2, name: 'ทาสีห้องนอน', date: '17-11-2025', statusColor: '#82E0AA' },
    { id: 3, name: 'ติดตั้งหน้าต่าง', date: '16-11-2025', statusColor: '#F7DC6F' },
    { id: 4, name: 'ปูกระเบื้อง', date: '15-11-2025', statusColor: '#F1948A' },
];


function JobDetailView({ job, onBackClick }) {
    const [beforeImage, setBeforeImage] = useState(null);
    const [afterImage, setAfterImage] = useState(null);

    return (
        <div style={{ width: "100%", padding: "1rem", backgroundColor:"#d8d8d8ff", borderRadius: "20px",boxShadow: "0 70px 50px rgba(0, 0, 0, 0.1)" }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
                <div
                    onClick={onBackClick}
                    style={{ fontSize: "1.5rem", cursor: "pointer", marginRight: "1rem",}}
                >
                    <i class="bi bi-arrow-left"></i>
                </div>
                <h3>งานรายละเอียด</h3>
            </div>

            {/* Main description box */}
            <div
                style={{
                    width: "100%",
                    height: "130px",
                    backgroundColor: "#ffffffff",
                    borderRadius: "15px",
                }}
            ></div>

            {/* Image Row */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: "5px" }}>img before</div>
                    <div
                        onClick={() => document.getElementById("beforeInput").click()}
                        style={{
                            width: "100%",
                            height: "100px",
                            backgroundColor: "#ffffffff",
                            borderRadius: "10px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                        }}
                    >
                        {beforeImage ? (
                            <img
                                src={beforeImage}
                                style={{ width: "100%", height: "100%", borderRadius: "10px", objectFit: "cover" }}
                            />
                        ) : null}
                    </div>
                    <input
                        id="beforeInput"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setBeforeImage(URL.createObjectURL(e.target.files[0]))}
                        style={{ display: "none" }}
                    />
                </div>

                <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: "5px" }}>img after</div>
                    <div
                        onClick={() => document.getElementById("afterInput").click()}
                        style={{
                            width: "100%",
                            height: "100px",
                            backgroundColor: "#ffffffff",
                            borderRadius: "10px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                        }}
                    >
                        {afterImage ? (
                            <img
                                src={afterImage}
                                style={{ width: "100%", height: "100%", borderRadius: "10px", objectFit: "cover" }}
                            />
                        ) : null}
                    </div>
                    <input
                        id="afterInput"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setAfterImage(URL.createObjectURL(e.target.files[0]))}
                        style={{ display: "none" }}
                    />
                </div>
            </div>

            {/* Date + Material */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: "5px" }}>วันที่</div>
                    <div
                        style={{
                            backgroundColor: "#ffffffff",
                            height: "45px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 1rem",
                        }}
                    >
                        <input
                            type="date"
                            style={{
                                width: "100%",
                                border: "none",
                                background: "transparent",
                                outline: "none",
                                fontSize: "16px",
                            }}
                        />
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: "5px" }}>วัสดุที่ใช้เพิ่ม</div>
                    <div
                        style={{
                            backgroundColor: "#ffffffff",
                            height: "45px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 1rem",
                        }}
                    >
                        <input
                            type="text"
                            style={{
                                width: "100%",
                                border: "none",
                                background: "transparent",
                                outline: "none",
                                fontSize: "16px",
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Note box */}
            <div style={{ marginTop: "1.5rem" }}>
                <div style={{ marginBottom: "5px" }}>เพิ่มเติม/แก้ไข</div>
                <textarea
                    style={{
                        width: "100%",
                        height: "140px",
                        backgroundColor: "#ffffffff",
                        borderRadius: "15px",
                        padding: "1rem",
                        border: "none",
                        outline: "none",
                        fontSize: "16px",
                        resize: "none",
                    }}
                ></textarea>
            </div>

            {/* Buttons */}
            <div
                style={{
                    display: "flex",
                    gap: "1rem",
                    marginTop: "2rem",
                }}
            >
                <button
                    style={{
                        flex: 1,
                        backgroundColor: "#B7E4C7",
                        border: "none",
                        padding: "1rem",
                        borderRadius: "25px",
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        color: "#1D6F42",
                    }}
                >
                    ผ่าน ✓
                </button>

                <button
                    style={{
                        flex: 1,
                        backgroundColor: "#F5A9A9",
                        border: "none",
                        padding: "1rem",
                        borderRadius: "25px",
                        fontSize: "1.1rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        color: "#9B1C1C",
                    }}
                >
                    ไม่ผ่าน ✕
                </button>
            </div>
        </div>
    );
}

function JobListTable({ jobs, onJobClick }) {
    const styles = {
        table: {
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '0 0.75rem',
        },
        th: {
            padding: "1rem",
            fontSize: "1.2rem",
            textAlign: 'left',
            color: '#566573'
        },
        trClickable: {
            cursor: 'pointer',
        },
        td: {
            backgroundColor: '#F4F6F7',
            padding: '1rem',
            verticalAlign: 'middle',
        },
        statusDot: (color) => ({
            display: 'inline-block',
            width: '25px',
            height: '25px',
            backgroundColor: color,
            borderRadius: '8px'
        }),
        statusButton: {
            backgroundColor: '#D5D8DC',
            color: '#566573',
            padding: '5px 15px',
            borderRadius: '15px',
            fontSize: '0.9rem',
            textAlign: 'center',
            display: 'inline-block'
        }
    };

    return (
        <table style={styles.table}>
            <thead>
                <tr>
                    <th style={styles.th}>ลำดับ</th>
                    <th style={styles.th}>งานรายละเอียด</th>
                    <th style={styles.th}>วันเดือนปี</th>
                    <th style={styles.th}>สถานที่</th>
                    <th style={styles.th}>สถานะ</th>
                </tr>
            </thead>
            <tbody>
                {jobs.map((job) => (
                    <tr
                        key={job.id}
                        style={styles.trClickable}
                        onClick={() => onJobClick(job)}
                    >
                        <td style={{ ...styles.td, borderTopLeftRadius: '10px', borderBottomLeftRadius: '10px' }}>
                            {job.id}
                        </td>
                        <td style={styles.td}>{job.name}</td>
                        <td style={styles.td}>{job.date}</td>
                        <td style={styles.td}>
                            <div style={styles.statusDot(job.statusColor)}></div>
                        </td>
                        <td style={{ ...styles.td, borderTopRightRadius: '10px', borderBottomRightRadius: '10px' }}>
                            <div style={styles.statusButton} onClick={{}}>ส่ง</div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}


const leaderWork = () => {

    const [selectedJob, setSelectedJob] = useState(null);

    const handleJobClick = (job) => {
        setSelectedJob(job);
    };

    const handleBackClick = () => {
        setSelectedJob(null);
    };
    return (
        <div style={{ width: "100%", padding: "30px 40px", marginLeft: "14rem" }}>
            <h3 className="mb-4" style={{ fontWeight: 600 }}>
                Good morning
            </h3>
            <div
                style={{
                    marginBottom: "1rem",
                    marginLeft: "6rem",
                    marginTop: "3rem",
                }}>
                <h3>ตรวจงาน</h3>
            </div>
            {selectedJob ? (
                <div style={{ width: "80%", marginLeft: "5rem", marginTop: "2rem", }}>
                    <JobDetailView job={selectedJob} onBackClick={handleBackClick} />
                </div>
            ) : (
                <div style={{
                    width: "80%",
                    marginLeft: "5rem",
                    borderRadius: "20px",
                    backgroundColor: "#ffffffff",
                    marginTop: "2rem",
                    padding: "1rem"
                }}>
                    <JobListTable jobs={mockJobs} onJobClick={handleJobClick} />
                </div>
            )}
        </div>
    );
}

export default leaderWork;