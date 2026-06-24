const pool = require('../config/database');

// Get all interns with optional filtering
exports.getAllInterns = async (req, res) => {
  try {
    const { department, search } = req.query;
    let query = 'SELECT * FROM interns WHERE 1=1';
    const params = [];

    if (department) {
      query += ' AND department = $' + (params.length + 1);
      params.push(department);
    }

    if (search) {
      query += ' AND (name ILIKE $' + (params.length + 1) + ' OR email ILIKE $' + (params.length + 2) + ')';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get single intern with tasks
exports.getInternById = async (req, res) => {
  try {
    const { id } = req.params;

    const internResult = await pool.query('SELECT * FROM interns WHERE id = $1', [id]);
    if (internResult.rows.length === 0) {
      return res.status(404).json({ error: 'Intern not found' });
    }

    const tasksResult = await pool.query('SELECT * FROM tasks WHERE intern_id = $1 ORDER BY created_at DESC', [id]);

    res.json({
      ...internResult.rows[0],
      tasks: tasksResult.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create new intern
exports.createIntern = async (req, res) => {
  try {
    const { name, email, department, joining_date } = req.body;

    if (!name || !email || !department || !joining_date) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const result = await pool.query(
      'INSERT INTO interns (name, email, department, joining_date) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, department, joining_date]
    );

    res.status(201).json({
      message: 'Intern created successfully',
      intern: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
};

// Update intern
exports.updateIntern = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, department, joining_date } = req.body;

    if (!name || !email || !department || !joining_date) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const result = await pool.query(
      'UPDATE interns SET name = $1, email = $2, department = $3, joining_date = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
      [name, email, department, joining_date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Intern not found' });
    }

    res.json({
      message: 'Intern updated successfully',
      intern: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete intern
exports.deleteIntern = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM interns WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Intern not found' });
    }

    res.json({
      message: 'Intern deleted successfully',
      intern: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'UPDATE interns SET attendance_count = attendance_count + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Intern not found' });
    }

    res.json({
      message: 'Attendance marked successfully',
      intern: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get dashboard statistics
exports.getStatistics = async (req, res) => {
  try {
    const totalInterns = await pool.query('SELECT COUNT(*) FROM interns');
    const totalTasks = await pool.query('SELECT COUNT(*) FROM tasks');
    const completedTasks = await pool.query("SELECT COUNT(*) FROM tasks WHERE status = 'completed'");
    const pendingTasks = await pool.query("SELECT COUNT(*) FROM tasks WHERE status = 'pending'");

    res.json({
      totalInterns: parseInt(totalInterns.rows[0].count),
      totalTasks: parseInt(totalTasks.rows[0].count),
      completedTasks: parseInt(completedTasks.rows[0].count),
      pendingTasks: parseInt(pendingTasks.rows[0].count)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
