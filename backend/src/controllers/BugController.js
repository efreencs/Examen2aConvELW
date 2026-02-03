const Bug = require('../models/Bug');

const bugController = {
  
  createBug: async (req, res) => {
    try {
        const { bug_description, reproduction_steps, severity, additional_comments, status } = req.body;

        if (!bug_description || !reproduction_steps || !severity) {
            return res.status(400).json({ message: 'Els camps bug_description, reproduction_steps i severity són obligatoris.' });
        }

        const nouBug = new Bug({
            bug_description,
            reproduction_steps,
            severity,
            additionalComments: additional_comments || [],
            status: status || 'Open'
        });
        await nouBug.save();
        res.status(201).json(nouBug);
        
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getBugsFiltrat: async (req, res) => {
  try {
    let filtres = {};

    if (req.query.severity) {
      filtres.severity = parseInt(req.query.severity);
    }

    if (req.query.status) {
      filtres.status = req.query.status;
    }

    const bugs = await Bug.find(filtres);
    res.status(200).json(bugs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
},

  getReport: async (req, res) => {
    try {
        const bugId = req.params.id;

        const bug = await Bug.findById(bugId);
        if (!bug) {
            return res.status(404).json({ message: 'Bug no trobat' });
        }
        res.status(200).json(bug);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  updateBug: async (req, res) => {
    try {
        const bugId = req.params.id;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ message: 'El camp status és obligatori.' });
        }
        const bug = await Bug.findById(bugId);
        if (!bug) {
            return res.status(404).json({ message: 'Bug no trobat' });
        }
        bug.status = status;
        await bug.save();
        res.status(200).json(bug);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },


  deleteBug: async (req, res) => {
    try {
        const bugId = req.params.id;
        const bug = await Bug.findById(bugId);
        if (!bug) {
            return res.status(404).json({ message: 'Bug no trobat' });
        }
        await Bug.findByIdAndDelete(bugId);
        res.status(200).json({ message: 'Bug esborrat correctament' });

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  addComment: async (req, res) => {
    try {
        const bugId = req.params.id;
        const { comment } = req.body;

        if (!comment) {
            return res.status(400).json({ message: 'El camp comment és obligatori.' });
        }
        const bug = await Bug.findById(bugId);
        if (!bug) {
            return res.status(404).json({ message: 'Bug no trobat' });
        }
        bug.additionalComments.push(comment);
        await bug.save();
        res.status(200).json(bug);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getStats: async (req, res) => {
    try {
      // Total de bugs
      const totalBugs = await Bug.countDocuments();

      // Bugs per status
      const bugsByStatus = await Bug.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);

      // Bugs per severity
      const bugsBySeverity = await Bug.aggregate([
        {
          $group: {
            _id: '$severity',
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]);

      // Severity mitjana
      const avgSeverityResult = await Bug.aggregate([
        {
          $group: {
            _id: null,
            avgSeverity: { $avg: '$severity' }
          }
        }
      ]);
      const avgSeverity = avgSeverityResult.length > 0 ? avgSeverityResult[0].avgSeverity : 0;

      // Últims 5 bugs tancats (Solved)
      const recentlySolved = await Bug.find({ status: 'Solved' })
        .sort({ updatedAt: -1 })
        .limit(5);

      res.status(200).json({
        totalBugs,
        bugsByStatus,
        bugsBySeverity,
        avgSeverity: parseFloat(avgSeverity.toFixed(2)),
        recentlySolved
      });

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};


module.exports = bugController;
