# Nepal-Districts

#### Live: <https://districts.aabishkararyal.com>

#### Repo: <https://github.com/aabishkaryal/nepal-districts>

## Table Of Content:
  - [Inspiration:](#inspiration)
  - [Technologies Used:](#technologies-used)
  - [Roadmap:](#roadmap)
  - [Contributing Guide:](#contributing-guide)
  - [Development Setup:](#development-setup)

### Inspiration:

Inspired from the states game in friends (season 7, episode 8) and <https://iafisher.com/projects/cities/usa>, this is the version where you are challenged to name all the districts in Nepal.

### Technologies Used:

I decided to start with an MVP of a simple static website made with **[Nextjs](https://nextjs.org)** Nextjs provided me with the flexibility to shift to a dynamic website if needed later on. I used **[tailwindcss](https://tailwindcss.com)** for styling.

### Roadmap:

These are features I want to implement if this project gets some stars/tractions. I am also open to contributions.

- [x] Animations
- [ ] Show some interesting fact about the district when user types in a correct district.
- [ ] Casual and Hardcore mode (timed)
- [ ] Leaderboard for hardcore mode
- [ ] ~~List districts by different factors like population, area. (Super hardcore)~~
- [ ] Separate mode where user can guess the district by shape, location and maybe some facts
- [ ] Better Error Handling
- [x] Multiple spelling support

### Contributing Guide:

Want to contribute? Please check the guidelines below:

- Fork the repository
- Create a feature/patch branch from main branch
- Commit your changes
- Push your branch & open a pull request to the main branch

If you want to add new feature to the project, please raise an issue as well as join our [Discord Server](https://dsc.gg/askbuddie) for discussion.

### Development Setup:

- Clone the repo
  `git clone https://github.com/aabishkaryal/nepal-districts.git`
- Use Node 22 (22.18 or newer), e.g. with [fnm](https://github.com/Schniz/fnm)
  `fnm use --install-if-missing`
- Install dependencies
  `npm install`
- Start next server
  `npm run dev`
- Run the tests
  `npm test`

### Deployment:

The site is exported as static files and served by nginx behind Cloudflare. `npm run deploy` tests, builds and uploads it. Changes show within 3 hours, or straight away after purging the Cloudflare cache.

The nginx config is [deploy/nginx.conf](deploy/nginx.conf). It is installed by hand, not by the deploy script.

Cloudflare needs these settings:

- A proxied DNS record for `districts`
- A cache rule for hostname `districts.aabishkararyal.com`: **Eligible for cache**, Edge TTL **Use cache-control header if present, use default Cloudflare caching behavior if not**, Browser TTL **Respect origin**. Without it Cloudflare doesn't cache the page itself.
- Smart Tiered Cache on, so Cloudflare's data centers share one copy
- Always Online off, because it stops Cloudflare serving the old copy during a refresh
