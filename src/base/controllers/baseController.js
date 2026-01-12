// controllers/baseController.js
export class BaseController {
  constructor(data) {
    this.data = data;
  }

  getAll(req, res) {
    res.json(this.data);
  }

  getById(req, res) {
    const id = parseInt(req.params.id);
    const item = this.data.find((i) => i.id === id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  }

  search(req, res) {
    const { name } = req.query;
    if (!name) {
      return res.status(400).json({ error: 'Provide at least one search parameter' });
    }
    const results = this.data.filter((i) => i.name.toLowerCase().includes(name.toLowerCase()));
    res.json(results);
  }

  sort(req, res) {
    const { sortBy, order } = req.query;
    if (!sortBy) return res.status(400).json({ error: 'Provide a sort field' });

    const results = [...this.data].sort((a, b) => {
      if (!a[sortBy] || !b[sortBy]) return 0;
      return order === 'desc'
        ? b[sortBy].toString().localeCompare(a[sortBy].toString())
        : a[sortBy].toString().localeCompare(b[sortBy].toString());
    });

    res.json(results);
  }
}
