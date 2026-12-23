<div align="center">

<a href="https://neurolearn.maluta896.workers.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img src="assets/banner-light.svg" width="840" alt="NeuroLearn">
  </picture>
</a>

**Mathematik entdecken mit 194 interaktiven Lektionen, zwei Laboren und einer durchsuchbaren Enzyklopädie.**

[**Schule**](https://neurolearn.maluta896.workers.dev/school) · [**Universität**](https://neurolearn.maluta896.workers.dev/) · [**Enzyklopädie**](https://neurolearn.maluta896.workers.dev/encyclopedia) · [**Wissenskarte**](https://neurolearn.maluta896.workers.dev/map)

[English](../README.md) · [Українською](uk.md) · [По-русски](ru.md) · Deutsch

</div>

## Probiere es aus

**Was passiert mit der Hypotenuse, wenn du nur eine Kathete verdoppelst?** Wähle über die Flagge im Kopfbereich **Deutsch** aus. Öffne in der [Planimetrie](https://neurolearn.maluta896.workers.dev/encyclopedia?tab=planimetry) den Satz des Pythagoras und verändere die Länge einer Kathete. Vergleiche die Zeichnung mit der Rechnung. Über den Link zur Lektion kannst du anschließend selbst Aufgaben lösen.

[![Der Satz des Pythagoras mit veränderbaren Seitenlängen](assets/encyclopedia.png)](https://neurolearn.maluta896.workers.dev/encyclopedia?tab=planimetry)

Die [Enzyklopädie](https://neurolearn.maluta896.workers.dev/encyclopedia) enthält Definitionen, Symbole, Sätze und Formeln. Suche nach einem Begriff oder einem mathematischen Ausdruck. Mit dem Stern speicherst du einen Eintrag als Favoriten. Die 17 Tabellen decken unter anderem Geometrie, Trigonometrie, Wahrscheinlichkeit, Ableitungen und Integrale ab.

## Wähle deinen Kurs

| [Schule · 139 Lektionen](https://neurolearn.maluta896.workers.dev/school) | [Universität · 55 Lektionen](https://neurolearn.maluta896.workers.dev/) |
| --- | --- |
| [![Schulmathematik](assets/school.png)](https://neurolearn.maluta896.workers.dev/school) | [![Hochschulmathematik](assets/university.png)](https://neurolearn.maluta896.workers.dev/) |
| Rechne mit Brüchen, löse Gleichungen und untersuche geometrische Körper im [Schullabor](https://neurolearn.maluta896.workers.dev/school/lab). | Erkunde Analysis, lineare Algebra, analytische Geometrie und Funktionalanalysis. Probiere eigene Werte im [Uni-Labor](https://neurolearn.maluta896.workers.dev/lab) aus. |

## So funktioniert eine Lektion

Wähle ein Neuron auf der Lektionskarte. Die vier Abschnitte führen dich vom Vorwissen über die Theorie und vorgerechnete Beispiele zu eigenen Übungen.

- [Parallelogramm und Raute](https://neurolearn.maluta896.workers.dev/school/geometry/figures/quadrilaterals/1) · Wie lässt sich anhand der Diagonalen zeigen, dass ein Viereck ein Parallelogramm ist?
- [Trigonometrische Identitäten](https://neurolearn.maluta896.workers.dev/school/algebra/functions/trigonometry/4) · Klappe eine Formelgruppe auf und vergleiche die Vorzeichen bei Summen und Differenzen.
- [Grenzwert einer Funktion](https://neurolearn.maluta896.workers.dev/analysis/limits/function) · Lies die Definition und überprüfe dein Verständnis an einem Beispiel.

Die Erklärungen gibt es auf Deutsch, Englisch, Ukrainisch und Russisch. Auf dem Smartphone findest du die Sprachauswahl im Menü. Mit **Original öffnen** lädst du die passende Lehrbuchseite in der gewählten Sprache.

## Experimente im Labor

| Modell | Experiment |
| --- | --- |
| [Pyramide](https://neurolearn.maluta896.workers.dev/school/geometry/solids/pyramid/2#lab) | Lass die Grundfläche unverändert und erhöhe die Spitze. Wie verändert sich die Seitenhöhe? |
| [Ableitung](https://neurolearn.maluta896.workers.dev/analysis/derivatives/derivative#lab) | Ziehe B näher an A und beobachte, wie sich die Sekante der Tangente annähert. |
| [Flächen zweiter Ordnung](https://neurolearn.maluta896.workers.dev/algebra/curves/surfaces#3d) | Verschiebe die Schnittebene durch die engste Stelle des Hyperboloids. |
| [Kontraktion](https://neurolearn.maluta896.workers.dev/functional/mappings/contraction#lab) | Ändere das Vorzeichen des Faktors und vergleiche, wie sich die Folgenglieder dem Fixpunkt nähern. |

<a href="https://neurolearn.maluta896.workers.dev/lab">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/laboratory-still.webp">
    <img src="assets/laboratory.webp" width="896" alt="Eine Ebene schneidet ein Hyperboloid. Die orangefarbene Ellipse wird zunächst kleiner und dann wieder größer.">
  </picture>
</a>

## Lokal starten

Mit Node.js 24 und npm kannst du NeuroLearn lokal starten. Das Repository enthält die Kursinhalte und die Lehrbücher.

~~~sh
git clone https://github.com/D0broo/neurolearn.git
cd neurolearn
npm ci
npm run dev
~~~

Öffne [NeuroLearn im Browser](http://localhost:5180/). Du brauchst dafür weder ein Konto noch einen API-Schlüssel.

[Kursübersicht](guide.md) · [Bücherverzeichnis](guide.md#course-materials) · [Entwicklerdokumentation](development.md)
