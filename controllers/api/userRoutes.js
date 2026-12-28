const router = require('express').Router();
const { col, fn, where } = require('sequelize');
const { User, Bookmark, Tag } = require('../../models');
const withAuth = require('../../utils/auth');

router.get('/', withAuth, async (req, res) => {
  try {
    const userData = await User.findAll({
      where: { id: req.session.user_id },
      attributes: { exclude: ['password'] },
      order: [['id', 'ASC']],
    });
    res.status(200).json(userData);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.get('/:id', withAuth, async (req, res) => {
  // Users can only read their own record
  if (req.params.id !== String(req.session.user_id)) {
    res.status(404).json({ message: 'No user found with that id!' });
    return;
  }

  try {
    const userData = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Bookmark,
          attributes: ['id', 'title', 'URL'],
          include: {
            model: Tag,
            attributes: ['id', 'tag_name'],
          },
        },
      ],
    });

    if (!userData) {
      res.status(404).json({ message: 'No user found with that id!' });
      return;
    }

    res.status(200).json(userData);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post('/', async (req, res) => {
  try {
    const userData = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
    });
    req.session.save(() => {
      req.session.user_id = userData.id;
      req.session.username = userData.username;
      req.session.logged_in = true;
      res.status(200).json(userData);
    });
  } catch (e) {
    // Sequelize errors carry the submitted row and SQL, including the hash
    res.status(400).json({ message: e.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const userData = await User.findOne({
      // PostgreSQL compares strings case-sensitively; keep logins case-insensitive
      where: where(
        fn('lower', col('username')),
        req.body.username.toLowerCase()
      ),
      order: [['id', 'ASC']],
    });

    if (!userData) {
      res
        .status(400)
        .json({ message: 'Incorrect email or password, please try again' });
      return;
    }

    const validPassword = await userData.checkPassword(req.body.password);

    if (!validPassword) {
      res
        .status(400)
        .json({ message: 'Incorrect email or password, please try again' });
      return;
    }

    req.session.save(() => {
      req.session.user_id = userData.id;
      req.session.username = userData.username;
      req.session.logged_in = true;

      res.json({ user: userData, message: 'You are now logged in!' });
    });
  } catch (err) {
    res.status(400).json(err);
  }
});

router.post('/logout', async (req, res) => {
  if (req.session.logged_in) {
    req.session.destroy(() => {
      res.status(204).end();
    });
  } else {
    res.status(404).end();
  }
});

module.exports = router;
