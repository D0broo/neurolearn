<div align="center">

<a href="https://neurolearn.maluta896.workers.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
    <img src="docs/assets/banner-light.svg" width="840" alt="NeuroLearn">
  </picture>
</a>

**Explore mathematics through 194 interactive lessons, two labs and a searchable encyclopedia.**

[**School**](https://neurolearn.maluta896.workers.dev/school) · [**University**](https://neurolearn.maluta896.workers.dev/) · [**Encyclopedia**](https://neurolearn.maluta896.workers.dev/encyclopedia) · [**Knowledge map**](https://neurolearn.maluta896.workers.dev/map)

English · [Українською](docs/uk.md) · [По-русски](docs/ru.md) · [Deutsch](docs/de.md)

</div>

## Try a problem

**What happens to the hypotenuse when you double just one leg?** Open the [Pythagorean theorem](https://neurolearn.maluta896.workers.dev/encyclopedia?tab=planimetry&q=Pythagorean+theorem), change a side length and compare the diagram with the equation. Follow the lesson link to practice.

[![Interactive Pythagorean theorem with a diagram and editable values](docs/assets/encyclopedia.png)](https://neurolearn.maluta896.workers.dev/encyclopedia?tab=planimetry&q=Pythagorean+theorem)

The [encyclopedia](https://neurolearn.maluta896.workers.dev/encyclopedia) brings together definitions, symbols, theorems and formulas. Search by name or expression, filter by lesson and star entries to revisit them. The 17 topic tables include [plane geometry](https://neurolearn.maluta896.workers.dev/encyclopedia?tab=planimetry), trigonometry, probability, derivatives and integrals.

## Choose a course

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/school"><img src="docs/assets/school.png" alt="School"><br><b>School · 139 lessons</b></a><br>
      Explore numbers, equations, functions and geometry. Check a calculation or rotate a solid.<br><br>
      <a href="https://neurolearn.maluta896.workers.dev/school/lab">School lab →</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/"><img src="docs/assets/university.png" alt="University"><br><b>University · 55 lessons</b></a><br>
      Study calculus, linear algebra, analytic geometry and functional analysis. Trace prerequisites on the knowledge map.<br><br>
      <a href="https://neurolearn.maluta896.workers.dev/lab">University lab →</a>
    </td>
  </tr>
</table>

## Inside a lesson

Choose a neuron on the lesson map. Its four sections take you from prerequisites to theory, worked examples and independent practice.

- [Parallelograms and rhombuses](https://neurolearn.maluta896.workers.dev/school/geometry/figures/quadrilaterals/1) · Prove that a quadrilateral is a parallelogram using its diagonals.
- [Trigonometric identities](https://neurolearn.maluta896.workers.dev/school/algebra/functions/trigonometry/4) · Expand a group of formulas and compare the signs for sums and differences.
- [Limits of functions](https://neurolearn.maluta896.workers.dev/analysis/limits/function) · Follow the definition and check your understanding with a worked example.

Read the explanations in **English, Ukrainian, Russian or German**. Use the flag in the header or the mobile menu to switch languages. **Open original** loads the corresponding textbook page in the selected language on demand.

## Experiment in the labs

| Open a model | What to try |
| --- | --- |
| [Pyramid](https://neurolearn.maluta896.workers.dev/school/geometry/solids/pyramid/2#lab) | Keep the base fixed and increase the height. How does the slant height change? |
| [Derivative](https://neurolearn.maluta896.workers.dev/analysis/derivatives/derivative#lab) | Drag B toward A and watch the secant approach the tangent. |
| [Quadric surfaces](https://neurolearn.maluta896.workers.dev/algebra/curves/surfaces#3d) | Move the cutting plane through the narrowest part of a hyperboloid. |
| [Contraction mapping](https://neurolearn.maluta896.workers.dev/functional/mappings/contraction#lab) | Change the sign of the contraction factor and compare the paths toward the fixed point. |

<div align="center">

<a href="https://neurolearn.maluta896.workers.dev/lab">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/laboratory-still.webp">
    <img src="docs/assets/laboratory.webp" width="896" alt="A plane cuts through a rotating hyperboloid. The orange ellipse shrinks at the waist and grows again on the other side.">
  </picture>
</a>

<sub>Where is the orange ellipse smallest? &nbsp; <b><a href="https://neurolearn.maluta896.workers.dev/lab">Move the plane →</a></b></sub>
</div>

<details>
<summary><b>University tour in four screenshots</b></summary>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/"><img src="docs/assets/university.png" alt="Three subject areas on the interactive brain"><br><b>01　Subjects</b></a><br>
      <sub>Choose a region of the brain or jump to a lesson from the index.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/algebra"><img src="docs/assets/topics.webp" alt="Seven topics on the algebra puzzle sphere"><br><b>02　Topics</b></a><br>
      <sub>Rotate the sphere and select a puzzle piece or its label.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/analysis/limits/function"><img src="docs/assets/lesson.webp" alt="Four parts of the lesson on the limit of a function"><br><b>03　Lessons</b></a><br>
      <sub>Study the limit of a function, then try a problem on your own.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://neurolearn.maluta896.workers.dev/map?topic=integrals"><img src="docs/assets/path.webp" alt="The highlighted route through functions, limits and derivatives to integrals"><br><b>04　Study paths</b></a><br>
      <sub>Select integrals to see which topics to study first.</sub>
    </td>
  </tr>
</table>

</details>

## Guides

[Course guide](docs/guide.md) · [Book index](docs/guide.md#course-materials) · [Developer guide](docs/development.md)

## Run locally

Use Node.js 24 and npm. The course content and PDF files are included in this repository.

```sh
git clone https://github.com/D0broo/neurolearn.git
cd neurolearn
npm ci
npm run dev
```

Open [localhost:5180](http://localhost:5180/). No account or API key is required.

<details>
<summary><b>Tests, production build and project structure</b></summary>

Keep the development server running. In a second terminal, run the following commands. The browser tests use Google Chrome.

```sh
npm test
npm run build
npm run e2e
```

The app uses React, TypeScript and Vite. Three.js and Canvas render the interactive scenes. KaTeX typesets equations and PDF.js displays the books.

See the [developer guide](docs/development.md) for the directory layout, lesson format, validation and deployment.

</details>
