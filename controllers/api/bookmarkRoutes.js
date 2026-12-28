const router = require('express').Router();
const { Bookmark, User, Tag } = require('../../models');
const withAuth = require('../../utils/auth');

router.get('/', withAuth, async (req, res) => {
  try {
    const bookmarkData = await Bookmark.findAll({
      where: { user_id: req.session.user_id },
      attributes: ['id', 'title', 'URL', 'created_at'],
      order: [['created_at', 'ASC']],
      include: [
        {
          model: Tag,
          attributes: ['id', 'tag_name'],
        },
        { model: User, attributes: ['username'] },
      ],
    });
    res.status(200).json(bookmarkData);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.get('/:id', withAuth, async (req, res) => {
  try {
    const bookmarkData = await Bookmark.findOne({
      where: { id: req.params.id, user_id: req.session.user_id },
      attributes: ['id', 'title', 'URL', 'created_at'],
      order: [['created_at', 'ASC']],
      include: [
        {
          model: Tag,
          attributes: ['id', 'tag_name'],
        },
        { model: User, attributes: ['username'] },
      ],
    });
    if (!bookmarkData) {
      res.status(404).json({ message: 'No record found!' });
      return;
    }

    res.status(200).json(bookmarkData);
  } catch (e) {
    res.status(400).json(e);
  }
});

router.post('/', withAuth, async (req, res) => {
  try {
    const bookmarkData = await Bookmark.create({
      ...req.body,
      user_id: req.session.user_id,
    });
    res.status(201).json(bookmarkData);
  } catch (e) {
    res.status(400).json(e);
  }
  // Bookmark.create(req.body)
  //   .then((bookmark) => {
  //     if (req.body.tagIds.length) {
  //       const bookmarkTagIdArr = req.body.tagIds.map((tag_id) => {
  //         return {
  //           bookmark_id: bookmark.id,
  //           tag_id,
  //         };
  //       });
  //       return BookmarkTag.bulkCreate(bookmarkTagIdArr);
  //     }
  //     res.status(200).json(bookmark);
  //   })
  //   .then((bookmarkTagIds) => res.status(200).json(bookmarkTagIds))
  //   .catch((err) => {
  //     console.log(err);
  //     res.status(400).json(err);
  //   });
});

router.put('/:id', withAuth, async (req, res) => {
  try {
    const where = { id: req.params.id, user_id: req.session.user_id };

    // MySQL reports 0 updated rows when nothing changed, so check separately
    if (!(await Bookmark.count({ where }))) {
      res.status(404).json({ message: 'No matching record found!' });
      return;
    }

    const updatedBookmark = await Bookmark.update(
      {
        title: req.body.title,
        URL: req.body.URL,
      },
      { where }
    );

    res.status(200).json(updatedBookmark);
  } catch (e) {
    res.status(500).json(e);
  }
});

router.delete('/:id', withAuth, async (req, res) => {
  try {
    const bookmarkData = await Bookmark.destroy({
      where: {
        id: req.params.id,
        user_id: req.session.user_id,
      },
    });

    if (!bookmarkData) {
      res.status(404).json({ message: 'No matching record found!' });
      return;
    }

    res.status(200).json(bookmarkData);
  } catch (e) {
    res.status(500).json(e);
  }
});

module.exports = router;
