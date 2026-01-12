import app from './app.js';
import './config/db.js'; // Ensure Postgres connection is established

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
