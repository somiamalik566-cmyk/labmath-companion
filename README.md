# LabMath Companion

A lightweight offline practice environment for quantitative work in science courses. Designed for students to check arithmetic, inspect the underlying formulas, and learn how to interpret a simple calibration curve.

## Features
- Mass and volume conversions with dimensional validation.
- Concentration arithmetic using C₁V₁ = C₂V₂ for mathematical examples.
- Two-column data input, ordinary least-squares slope and intercept, R² and an SVG scatter plot.
- Input validation and clear error messages.

## Run locally
Download the repository and open `index.html` in a browser. Keep `calculations.js` beside it. No internet connection, installation, third-party dependencies, or personal data collection.

Run automated checks with Node.js: `node test.js`.

## Example checks
- 1,250 µL = 1.25 mL.
- An exact data set (0,1), (1,3), (2,5) has slope 2, intercept 1 and R² = 1.
- A constant-response data set has undefined R².

## Scope and limitations
This is an educational prototype, not a laboratory protocol or a validated scientific instrument. Least-squares fitting assumes the user supplies appropriate data; R² alone is not a measure of experimental validity. Concentration calculations use consistent input units.

## Contributing
Report reproducible issues with a small numerical example. Add a test for changes. Possible improvements: residual visualization, regression uncertainty, additional accessible unit descriptions and downloadable plots.

Initial release developed with AI assistance for future student-led review and maintenance; no established adoption yet.
