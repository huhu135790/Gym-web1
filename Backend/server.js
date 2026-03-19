import express from 'express';
import oracledb from 'oracledb';
import cors from 'cors';
const app = express();
app.use(cors());

app.use(express.json());

const dbConfig = {
  user: 'gym',
  password: 'abc123',
  connectString: 'localhost:1521/orcl'
};

// ================== GET ALL ==================
app.get('/staff', async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    const result = await conn.execute(
      `SELECT * FROM STAFF`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi lấy dữ liệu" });
  } finally {
    if (conn) await conn.close();
  }
});


// ================== ADD ==================
app.post('/staff', async (req, res) => {
  let conn;
  try {
    const {
      name, position, phone, email,
      address, joinDate, salary, status
    } = req.body;

    conn = await oracledb.getConnection(dbConfig);

    await conn.execute(
      `INSERT INTO STAFF 
      (ID, NAME, POSITION, PHONE, EMAIL, ADDRESS, JOIN_DATE, SALARY, STATUS)
      VALUES (
        staff_seq.NEXTVAL,
        :name,
        :position,
        :phone,
        :email,
        :address,
        TO_DATE(:joinDate, 'YYYY-MM-DD'),
        :salary,
        :status
      )`,
      { name, position, phone, email, address, joinDate, salary, status },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Thêm thành công" });

  } catch (err) {
    console.error("Lỗi thêm:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});


// ================== DELETE ==================
app.delete('/staff/:id', async (req, res) => {
  let conn;
  try {
    const { id } = req.params;

    conn = await oracledb.getConnection(dbConfig);

    await conn.execute(
      `DELETE FROM STAFF WHERE ID = :id`,
      { id },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Xóa thành công" });

  } catch (err) {
    console.error("Lỗi xóa:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});


// ================== UPDATE ==================
app.put('/staff/:id', async (req, res) => {
  let conn;
  try {
    const { id } = req.params;

    const {
      name, position, phone, email,
      address, joinDate, salary, status
    } = req.body;

    conn = await oracledb.getConnection(dbConfig);

    await conn.execute(
      `UPDATE STAFF SET 
        NAME = :name,
        POSITION = :position,
        PHONE = :phone,
        EMAIL = :email,
        ADDRESS = :address,
        JOIN_DATE = TO_DATE(:joinDate, 'YYYY-MM-DD'),
        SALARY = :salary,
        STATUS = :status
      WHERE ID = :id`,
      { id, name, position, phone, email, address, joinDate, salary, status },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Cập nhật thành công" });

  } catch (err) {
    console.error("Lỗi update:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});


// ================== RUN SERVER ==================
app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});