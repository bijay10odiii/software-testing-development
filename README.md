# software-testing-development

[![Coverage Status](https://coveralls.io/repos/github/bijay10odiii/software-testing-development/badge.svg?branch=main)](https://coveralls.io/github/bijay10odiii/software-testing-development?branch=main)

Unit tests for selected functions of the [JavaScript utility library](https://github.com/petri-rantanen/AT00CK37-3004), prioritized for an imaginary running app (RunLog).

- `src/` – the library under test
- `test/` – Mocha + Chai unit tests
- `.github/workflows/test.yml` – GitHub Actions: runs the tests and sends coverage to Coveralls

Run locally:

    npm ci
    npm test
    npm run coverage
