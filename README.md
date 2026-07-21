# From Plato to Plateau

An interactive visual atlas of planar tilings, the symbolic plane, and soft cells. The site accompanies Alain Goriely’s 2026 lecture and the research of Gábor Domokos, Alain Goriely, Ákos G. Horváth, and Krisztina Regős.

## What is inside

- Two linked views of tiling space: combinatorial degrees `(n̄, v̄)` and sharp-corner degrees `(n*, v*)`
- Hoverable and selectable key points for triangular, square, hexagonal, pentagonal, brick, and soft tiling families
- A draggable, zoomable tiling viewer with a live edge-bending control
- A concise explanation of the Euler balance, the convex window, the two-vertex theorem, and the soft-cell frontier
- Direct links to the lecture and primary research

## Run locally

Requires Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Build and test:

```bash
pnpm build
pnpm test
```

## Research basis

The central references are:

- [From Plato to Plateau: Natural Tilings and Soft Cells](https://www.lms.ac.uk/events/lms-ima-crighton-award-lecture-2026)
- [Soft cells and the geometry of seashells](https://academic.oup.com/pnasnexus/article/3/9/pgae311/7754698)
- [A two-vertex theorem for normal tilings](https://link.springer.com/article/10.1007/s00010-022-00888-0)
- [Soft cells, Kelvin foam and the minimal surfaces of Schwarz](https://royalsocietypublishing.org/doi/10.1098/rspa.2025.0322)

This is an independent, non-commercial interpretive project. The interface, chart rendering, and tiling illustrations are original to this repository.
