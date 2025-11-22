import React from 'react';
import { Button, Form, Modal, Badge, Dropdown, Table } from 'react-bootstrap';
import { useState, useEffect, useRef } from 'react';
import { fetchdateWork } from '../data/dateWork.jsx';

const AdminWork = () => {

  // State
  const [formValid, setFormValid] = useState(false);
  const [workRaw, setWorkRaw] = useState([]); // ข้อมูลดิบทั้งหมด
  const [displayWork, setDisplayWork] = useState([]); // ข้อมูลที่แสดง
  const [showWaiting, setShowWaiting] = useState(false); // แสดงเฉพาะงานที่รอส่ง
  const [curPage, setCurPage] = useState(1);
  const itemsPerPage = 8;

  // เพิ่ม state สำหรับค้นหา
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    resetForm();
    setFormValid(false);
    setShow(true);
  };

  // Refs
  const newIdRef = useRef();
  const newnameworkRef = useRef();
  const newdetailRef = useRef();
  const newcustomerRef = useRef();
  const newdateworkRef = useRef();
  const newroleRef = useRef();
  const newtypeworkRef = useRef();

  // โหลดข้อมูลตั้งต้น
  useEffect(() => {
    setWorkRaw(fetchdateWork());
  }, []);

  // Filter ข้อมูลเมื่อ workRaw, showWaiting, searchTerm หรือ selectedType เปลี่ยน
  useEffect(() => {
    let filtered = workRaw;

    // กรองตามสถานะ (รอส่ง/ทั้งหมด)
    if (showWaiting) {
      filtered = filtered.filter((work) => !work.completed);
    }

    // กรองตามประเภทงาน
    if (selectedType) {
      filtered = filtered.filter((work) => work.typework && work.typework === selectedType);
    }

    // กรองตามคำค้นหา
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter((work) => {
        return (
          (work.namework && work.namework.toLowerCase().includes(searchLower)) ||
          (work.detail && work.detail.toLowerCase().includes(searchLower)) ||
          (work.customer && work.customer.toLowerCase().includes(searchLower)) ||
          (work.role && work.role.toLowerCase().includes(searchLower)) ||
          (work.typework && work.typework.toLowerCase().includes(searchLower)) ||
          (work.id && work.id.toString().includes(searchTerm))
        );
      });
    }

    setDisplayWork(filtered);
    setCurPage(1); // รีเซ็ตไปหน้าแรกเมื่อค้นหา
  }, [workRaw, showWaiting, searchTerm, selectedType]);

  // แก้ฟังก์ชัน sendClicked
  const sendClicked = (id) => {
    setWorkRaw(
      workRaw.map((work) =>
        work.id === id ? { ...work, completed: true } : work
      )
    );
  };

  // รีเซ็ตฟอร์มทุกครั้งที่เปิด Modal
  const resetForm = () => {
    if (newnameworkRef.current) newnameworkRef.current.value = "";
    if (newdetailRef.current) newdetailRef.current.value = "";
    if (newcustomerRef.current) newcustomerRef.current.value = "";
    if (newdateworkRef.current) newdateworkRef.current.value = "";
    if (newroleRef.current) newroleRef.current.value = "";
    if (newtypeworkRef.current) newtypeworkRef.current.value = "";
  };

  // ฟังก์ชันตรวจสอบข้อมูลครบ
  const checkFormValid = () => {
    const namework = newnameworkRef.current?.value || '';
    const detail = newdetailRef.current?.value || '';
    const typework = newtypeworkRef.current?.value || '';
    const role = newroleRef.current?.value || '';
    const customer = newcustomerRef.current?.value || '';
    const datework = newdateworkRef.current?.value || '';

    setFormValid(
      namework.trim() !== '' &&
      detail.trim() !== '' &&
      typework !== '' &&
      datework !== '' &&
      role.trim() !== '' &&
      customer.trim() !== ''
    );
  };

  // ลบรายการ
  const deleteClicked = (id) => {
    setWorkRaw(workRaw.filter((work) => work.id !== id));
  };

  // บันทึกรายการใหม่
  const saveClicked = () => {
    if (!formValid) return;

    const newWork = {
      id: workRaw.reduce((prev, work) => (work.id > prev ? work.id : prev), 0) + 1,
      namework: newnameworkRef.current.value,
      typework: newtypeworkRef.current.value,
      detail: newdetailRef.current.value,
      role: newroleRef.current.value,
      datework: newdateworkRef.current.value,
      time: '09:00 - 18:00',
      customer: newcustomerRef.current.value,
      completed: false
    };

    setWorkRaw([newWork, ...workRaw]);
    setCurPage(1);
    handleClose();
  };

  // Pagination
  const totalPages = Math.ceil(displayWork.length / itemsPerPage);
  const startIndex = (curPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const goToFirst = () => setCurPage(1);
  const goToLast = () => setCurPage(totalPages);
  const goToNext = () => setCurPage(prev => Math.min(prev + 1, totalPages));
  const goToPrev = () => setCurPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="p-4" style={{ width: '100%', minHeight: '100vh', marginLeft: '14rem' }}>

      {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>สร้างใบงาน</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>

            <Form.Group style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="mb-3">
              <Form.Label style={{ margin: 0 }}>ID:</Form.Label>
              <Form.Control
                type="text"
                value={workRaw.reduce((prev, work) => work.id > prev ? work.id : prev, 0) + 1}
                disabled
                ref={newIdRef}
                className="w-25"
              />
            </Form.Group>

            {/* ชื่องาน */}
            <Form.Group className="mb-3">
              <Form.Label>ชื่องาน</Form.Label>
              <Form.Control
                placeholder="ชื่องาน"
                ref={newnameworkRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* รายละเอียด */}
            <Form.Group className="mb-3">
              <Form.Label>รายละเอียดงาน</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                ref={newdetailRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ลูกค้า */}
            <Form.Group className="mb-3">
              <Form.Label>ชื่อลูกค้า</Form.Label>
              <Form.Control
                placeholder="ชื่อลูกค้า"
                ref={newcustomerRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* เวลา + วันที่ */}
            <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label>เวลา :</Form.Label>
              <Form.Control
                type="time"
                className='w-25 mx-3'
              />
              <Form.Label>วันที่ : </Form.Label>
              <Form.Control
                type='date'
                className='w-25 mx-3'
                ref={newdateworkRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ตำแหน่ง */}
            <Form.Group className="mb-3">
              <Form.Label>ตำแหน่ง</Form.Label>
              <Form.Control
                placeholder="ตำแหน่ง"
                ref={newroleRef}
                required
                onChange={checkFormValid}
              />
            </Form.Group>

            {/* ประเภทงาน */}
            <Form.Group className="mb-3">
              <Form.Label>ประเภทงาน</Form.Label>
              <Form.Select
                ref={newtypeworkRef}
                onChange={checkFormValid}
              >
                <option value="">เลือกประเภท</option>
                <option value="ช่างไฟฟ้า">ช่างไฟฟ้า</option>
                <option value="ช่างประปา">ช่างประปา</option>
                <option value="ช่างทาสี">ช่างทาสี</option>
                <option value="ช่างแอร์">ช่างแอร์</option>
                <option value="ช่างหลังคา">ช่างหลังคา</option>
                <option value="ช่างช่างทั่วไป">ช่างช่างทั่วไป</option>
                <option value="ช่างลิฟต์">ช่างลิฟต์</option>
                <option value="ช่าง IT">ช่าง IT</option>
              </Form.Select>
            </Form.Group>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="primary" onClick={saveClicked} disabled={!formValid}>
            บันทึก
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            ปิด
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Main Content */}
      <h1>Admin Work</h1>

      <div className='d-flex justify-content-between align-items-center'>
        <Form.Control 
          type="text" 
          placeholder="ค้นหา " 
          className='w-25'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className='d-flex gap-2 w-25'>
          <Form.Select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">ประเภททั้งหมด</option>
            <option value="ช่างไฟฟ้า">ช่างไฟฟ้า</option>
            <option value="ช่างประปา">ช่างประปา</option>
            <option value="ช่างทาสี">ช่างทาสี</option>
            <option value="ช่างแอร์">ช่างแอร์</option>
            <option value="ช่างหลังคา">ช่างหลังคา</option>
            <option value="ช่างช่างทั่วไป">ช่างช่างทั่วไป</option>
            <option value="ช่างลิฟต์">ช่างลิฟต์</option>
            <option value="ช่าง IT">ช่าง IT</option>
          </Form.Select>
          <Button variant="primary" className="w-75" onClick={handleShow}>
            สร้างใบงาน
          </Button>
        </div>
      </div>

      {/* แสดงข้อมูลที่ค้นหาเจอ */}
      <div className='my-2'>
        <small className='text-muted'>
          แสดง {displayWork.length} รายการ
          {searchTerm && ` | ค้นหา: "${searchTerm}"`}
          {selectedType && ` | ประเภท: ${selectedType}`}
        </small>
      </div>

      {/* ตารางงาน */}
      <div className='my-3 text-center' style={{ height: '68vh' }}>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ลำดับ</th>
              <th>ชื่องาน</th>
              <th>ประเภท</th>
              <th>รายละเอียด</th>
              <th>วัน/เดือน/ปี</th>
              <th>ตำแหน่ง</th>
              <th>จัดการ</th>
            </tr>
          </thead>

          <tbody className='border-black border-top mt-3'>
            {displayWork.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">
                  ไม่พบข้อมูล
                </td>
              </tr>
            ) : (
              displayWork
                .slice(startIndex, endIndex)
                .map((work) => (
                  <tr key={work.id} className='border-bottom'>
                    <td><Badge bg="secondary">{work.id}</Badge></td>
                    <td className=''>{work.namework}</td>
                    <td>{work.typework}</td>
                    <td>{work.detail}</td>
                    <td>{work.datework}</td>
                    <td>{work.role}</td>
                    <td className="d-flex justify-content-center align-items-center gap-2 ">
                      {work.completed ? (
                        <Badge bg="primary py-2" style={{ height: '35px', width: '80px' }}>
                          ส่งแล้ว&nbsp;<i className="bi bi-check "></i>
                        </Badge>
                      ) : (
                        <Button
                          variant="success"
                          onClick={() => {
                            sendClicked(work.id);
                          }}
                        >
                          รอส่ง&nbsp;<i className="bi bi-clock"></i>
                        </Button>
                      )}

                      <Dropdown>
                        <Dropdown.Toggle variant="light" size="sm">
                          <i className="bi bi-three-dots-vertical"></i>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item>
                            <i className="bi bi-pencil-square me-2"></i>
                            แก้ไข
                          </Dropdown.Item>
                          <Dropdown.Item className="text-danger" onClick={() => deleteClicked(work.id)}>
                            <i className="bi bi-trash me-2"></i>
                            ยกเลิก
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))
            )}
          </tbody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="text-center mt-2">
        <Button variant="primary" onClick={goToFirst} disabled={curPage === 1}>First</Button>
        &nbsp;
        <Button variant="primary" onClick={goToPrev} disabled={curPage === 1}>Previous</Button>
        &nbsp;
        <span>{curPage} / {totalPages || 1}</span>
        &nbsp;
        <Button variant="primary" onClick={goToNext} disabled={curPage === totalPages}>Next</Button>
        &nbsp;
        <Button variant="primary" onClick={goToLast} disabled={curPage === totalPages}>Last</Button>
      </div>
    </div>

  );
};

export default AdminWork;