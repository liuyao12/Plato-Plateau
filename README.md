# From Plato to Plateau

An interactive visual atlas of planar tilings and the metric symbolic plane. The site accompanies Alain Goriely’s 2026 lecture and the research of Gábor Domokos, Alain Goriely, Ákos G. Horváth, and Krisztina Regős.

## What is inside

- A three-region guide to the `(n*, v*)` symbolic plane: the bounded convex domain, the wider non-convex field, and the soft-cell frontier
- Hoverable and selectable key points for triangular, square, hexagonal, pentagonal, concave, interlocking, brick, and soft tiling families
- A draggable, zoomable tiling viewer with live shape variation
- A concise explanation of tiling addresses, convexity constraints, non-convex possibilities, and the two-vertex boundary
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
- [Plato’s cube and the natural geometry of fragmentation](https://www.pnas.org/doi/10.1073/pnas.2001037117)
- [A two-vertex theorem for normal tilings](https://link.springer.com/article/10.1007/s00010-022-00888-0)
- [A discrete time evolution model for fracture networks](https://link.springer.com/article/10.1007/s10100-022-00838-w)

This is an independent, non-commercial interpretive project. The interface, chart rendering, and tiling illustrations are original to this repository.
