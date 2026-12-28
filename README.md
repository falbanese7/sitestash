# Sitestash

## Badges

[![License: MIT License](https://img.shields.io/badge/license-MIT%20License-blue)](https://choosealicense.com/licenses/mit/)

## Description

This repository contains the code for an application called Sitestash, where users can log into an account and securely and privately store bookmarks in a list format that can be saved for later, not tied to any external site. By 
creating an account, the user can access bookmarks from any web browser so there’s no need to import or export bookmarks if you decide to change your default browser and can access from anywhere on any device.

This website follows the MVC paradigm in its architectural structure, using Handlebars.js as the templating language, Sequelize as the ORM, and the express-session npm package for authentication.

![Sitestash Login](./screenshots/Screen%20Shot%202022-07-07%20at%2011.21.04%20AM.png)
![Sitestash Dashboard](./screenshots/Screen%20Shot%202022-07-07%20at%2011.36.21%20AM.png)
![Sitestash Add Bookmark](./screenshots/Screen%20Shot%202022-07-07%20at%2011.21.54%20AM.png)

Live Site: https://sitestash.herokuapp.com/

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [How to Contribute](#how-to-contribute)
- [Tests](#tests)
- [Questions](#questions)
- [License](#license)

## Installation

There is no need to install this code. Just navigate to the deployed site at: https://sitestash-v2-8fa46c041f7e.herokuapp.com/

### Database

The app uses PostgreSQL. Settings are read from the environment or a `.env` file:

| Variable | Purpose |
| --- | --- |
| `AIVEN_SERVICE_URI` | Service URI of the Aiven for PostgreSQL service |
| `AIVEN_CA_CERT` | Contents of the Aiven CA certificate (`ca.pem`), required with `AIVEN_SERVICE_URI` |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_PORT` | Local PostgreSQL, used when `AIVEN_SERVICE_URI` is not set (port defaults to 5432) |

`npm run seed` drops all tables and loads sample data.

## Usage

Visitors to the site will need to create an account first and login with their account to create new bookmarks. Users can also update existing bookmarks as well as delete them by going to their dashboard, clicking the "Edit Bookmark" button under an existing post, and selecting one of the options:

![Sitestash Edit-Post](./screenshots/Screen%20Shot%202022-07-07%20at%2011.27.50%20AM.png)


## Configuration

The server signs session cookies with the `SESSION_SECRET` environment variable and will not start without it. Set it in the environment or in a `.env` file, use a different value for each deployment, and keep it out of the repository. Changing it logs everyone out. To generate one:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## How to Contribute

[Contributor Covenant](https://www.contributor-covenant.org/)

## Tests

No tests are included.

## Questions?

Developed by: Francesco Albanese, Spencer Brown, Stephen Gilmore

GitHub Repository: https://github.com/falbanese7/sitestash

## License

Documentation for MIT License can be found at:
[License: MIT License](https://choosealicense.com/licenses/mit/)

---
