const withAuth = (req, res, next) => {
  // If the user is not logged in, redirect pages to the login route. API calls
  // get a 401, since fetch would follow the redirect and report success.
  if (!req.session.logged_in) {
    if (req.originalUrl.startsWith('/api/')) {
      res.status(401).json({ message: 'Please log in' });
      return;
    }
    res.redirect('/login');
  } else {
    next();
  }
};

module.exports = withAuth;
