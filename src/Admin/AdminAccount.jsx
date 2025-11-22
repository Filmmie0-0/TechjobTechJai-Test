import { Form, Button, Dropdown, Badge, Modal, Table } from 'react-bootstrap';
import { useState, useEffect, useRef } from 'react';
import { fetchUsers } from '../data/datauser';

const AdminAccount = () => {
  const [users, setUsers] = useState([]);
  const [curPage, setCurPage] = useState(1);
  const itemsPerPage = 10;

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // เพิ่ม refs สำหรับ form fields
  const newNameRef = useRef();
  const newIncomeRef = useRef();
  const newTypeWorkRef = useRef();

  useEffect(() => {
    setUsers(fetchUsers());
  }, []);

  const handleEdit = (id) => {
    console.log('Edit user:', id);
    // TODO: เพิ่มฟังก์ชันแก้ไข
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  // Pagination
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const goToFirst = () => setCurPage(1);
  const goToLast = () => setCurPage(totalPages);
  const goToNext = () => setCurPage(prev => Math.min(prev + 1, totalPages));
  const goToPrev = () => setCurPage(prev => Math.max(prev - 1, 1));

  // คำนวณค่าสถิติ
  const totalWork = users.length;
  const totalIncome = users.reduce((sum, user) => sum + user.income, 0);
  const totalExpense = totalIncome * 0.7; // สมมติค่าใช้จ่าย 70%

  // ฟังก์ชันบันทึกข้อมูลใหม่
  const saveClicked = () => {
    const name = newNameRef.current.value.trim();
    const income = parseFloat(newIncomeRef.current.value) || 0;
    const typework = newTypeWorkRef.current.value;

    // ตรวจสอบข้อมูล
    if (!name) {
      alert('กรุณากรอกชื่อช่าง');
      return;
    }
    if (income <= 0) {
      alert('กรุณากรอกรายได้ที่ถูกต้อง');
      return;
    }
    if (!typework) {
      alert('กรุณาเลือกประเภทงาน');
      return;
    }

    const newUser = {
      id: users.reduce((prev, user) => (user.id > prev ? user.id : prev), 0) + 1,
      name: name,
      income: income,
      typework: typework,
      status: 'มา' // สถานะเริ่มต้น
    };

    setUsers([newUser, ...users]);
    
    // ล้างข้อมูลใน form
    newNameRef.current.value = '';
    newIncomeRef.current.value = '';
    newTypeWorkRef.current.value = '';
    
    handleClose();
  };

  return (
    <div className="p-4" style={{ width: '100%', minHeight: '100vh', marginLeft: '14rem' }}>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>เพิ่มรายชื่อ</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="mb-3">
              <Form.Label style={{ margin: 0 }}>ID:</Form.Label>
              <Form.Control
                type="text"
                value={users.reduce((prev, user) => user.id > prev ? user.id : prev, 0) + 1}
                disabled
                className="w-25"
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>ชื่อช่าง</Form.Label>
              <Form.Control
                ref={newNameRef}
                placeholder="ชื่อช่าง"
                autoFocus
              />
            </Form.Group>

            <Form.Group className="d-flex" controlId="exampleForm.ControlInput1">
              <div>
                <Form.Label className='mx-2'>รายได้</Form.Label>
                <Form.Control
                  ref={newIncomeRef}
                  type='number'
                  placeholder="รายได้"
                  className='w-75 mx-2'
                />
              </div>
              <div>
                <Form.Label>ประเภทงาน</Form.Label>
                <Form.Select
                  ref={newTypeWorkRef}
                  className='w-100'
                >
                  <option value="">เลือกประเภท</option>
                  <option value="งานไฟฟ้า">งานไฟฟ้า</option>
                  <option value="งานประปา">งานประปา</option>
                  <option value="งานทาสี">งานทาสี</option>
                  <option value="งานแอร์">งานแอร์</option>
                  <option value="งานหลังคา">งานหลังคา</option>
                  <option value="งานช่างทั่วไป">งานช่างทั่วไป</option>
                  <option value="งานลิฟต์">งานลิฟต์</option>
                  <option value="งาน IT">งาน IT</option>
                </Form.Select>
              </div>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={saveClicked}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      <h2>Admin Account Management</h2>

      {/* Stats Cards */}
      <div className='d-flex justify-content-around w-100'>
        <div className='d-flex m-2 border-1 align-items-center justify-content-between p-3 border-secondary' style={{ width: '25rem', height: '5rem', borderRadius: '5px' }}>
          <div className='d-flex align-items-center'>
            <div className='mx-2 bg-primary d-flex align-items-center justify-content-center' style={{ borderRadius: '100px', height: '4rem', width: '4rem' }}>
              <i className="bi bi-people-fill text-white fs-3"></i>
            </div>
            <div className='ms-3'>
              <div className='text-muted small'>จำนวนพนักงาน</div>
              <div className='fs-4 fw-bold'>{totalWork}</div>
            </div>
          </div>
        </div>

        <div className='d-flex m-2 border-1 align-items-center justify-content-between p-3 border-secondary' style={{ width: '25rem', height: '5rem', borderRadius: '5px' }}>
          <div className='d-flex align-items-center'>
            <div className='mx-2 bg-danger d-flex align-items-center justify-content-center' style={{ borderRadius: '100px', height: '4rem', width: '4rem' }}>
              <i className="bi bi-arrow-down-circle text-white fs-3"></i>
            </div>
            <div className='ms-3'>
              <div className='text-muted small'>รายจ่าย</div>
              <div className='fs-4 fw-bold'>฿{totalExpense.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className='d-flex m-2 border-1 align-items-center justify-content-between p-3 border-secondary' style={{ width: '25rem', height: '5rem', borderRadius: '5px' }}>
          <div className='d-flex align-items-center'>
            <div className='mx-2 bg-success d-flex align-items-center justify-content-center' style={{ borderRadius: '100px', height: '4rem', width: '4rem' }}>
              <i className="bi bi-arrow-up-circle text-white fs-3"></i>
            </div>
            <div className='ms-3'>
              <div className='text-muted small'>รายรับ</div>
              <div className='fs-4 fw-bold'>฿{totalIncome.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className='m-2' style={{ width: '77rem', minHeight: '40rem' }}>
        <div className='d-flex justify-content-between align-items-center mb-3'>
          <Form.Control
            type="text"
            placeholder="Search"
            className='w-25'
          />
          <Button variant="primary" className="" style={{ width: '10rem' }} onClick={handleShow}>
            เพิ่มรายชื่อ
          </Button>
        </div>

        <div className='bg-white' style={{ height: '70vh' }}>
          <Table striped bordered hover>
            <thead className='m-2 text-center'>
              <tr className='m-2'>
                <th>รหัสพนักงาน</th>
                <th>ชื่อ</th>
                <th>ประเภท</th>
                <th>รายได้/เดือน</th>
                <th>สถานะ</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody className='border-black border-top text-center'>
              {users
                .filter((user, index) => {
                  return (
                    index >= (curPage - 1) * itemsPerPage &&
                    index <= curPage * itemsPerPage - 1
                  );
                })
                .map(user => (
                  <tr key={user.id} className='border-bottom'>
                    <td className='' style={{ width: '10rem'}}>
                      <Badge bg="secondary">{user.id}</Badge>
                    </td>
                    <td>{user.name}</td>
                    <td>{user.typework}</td>
                    <td>฿{user.income.toLocaleString()}</td>
                    <td>
                      <Badge bg={user.status === 'มา' ? 'success' : 'warning'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="light" size="sm" id={`dropdown-${user.id}`}>
                          <i className="bi bi-three-dots-vertical"></i>
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleEdit(user.id)}>
                            <i className="bi bi-pencil-square me-2"></i>
                            แก้ไข
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleDelete(user.id)} className="text-danger">
                            <i className="bi bi-trash me-2"></i>
                            ลบ
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="text-center mt-3">
          <Button
            variant="primary"
            onClick={goToFirst}
            disabled={curPage === 1}
          >
            First
          </Button>
          &nbsp;
          <Button
            variant="primary"
            onClick={goToPrev}
            disabled={curPage === 1}
          >
            Previous
          </Button>
          &nbsp;
          <span>
            {curPage}&nbsp;/&nbsp;{totalPages}
          </span>
          &nbsp;
          <Button
            variant="primary"
            onClick={goToNext}
            disabled={curPage === totalPages}
          >
            Next
          </Button>
          &nbsp;
          <Button
            variant="primary"
            onClick={goToLast}
            disabled={curPage === totalPages}
          >
            Last
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminAccount;