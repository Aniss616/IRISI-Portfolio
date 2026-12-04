import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import FlexCarousel from '../../../src/components/FlexCarousel/FlexCarousel.jsx';
import Folder from '../../../src/components/Folder/Folder.jsx';
import OrientationQuiz from '../../../src/components/OrientationQuiz/OrientationQuiz.jsx';
import '../../../src/index.css';

const makePoster = color => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="640"><rect width="480" height="640" fill="${color}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const carouselItems = [
  { src: makePoster('#8052ff'), alt: 'Fixture slide one', title: 'Fixture slide one' },
  { src: makePoster('#15846e'), alt: 'Fixture slide two', title: 'Fixture slide two' },
  { src: makePoster('#ffb829'), alt: 'Fixture slide three', title: 'Fixture slide three' }
];

function ComponentsFixture() {
  const folderItems = [{ title: 'Fixture document', description: 'Component appearance check' }];

  return createElement(
    'main',
    { className: 'mx-auto max-w-5xl space-y-16 px-6 py-12' },
    createElement(
      'section',
      { 'aria-label': 'Orientation quiz' },
      createElement(OrientationQuiz)
    ),
    createElement(
      'section',
      { 'aria-label': 'Folder theme variants', className: 'flex flex-wrap gap-12' },
      createElement(Folder, {
        label: 'Light theme fixture',
        items: folderItems,
        theme: 'light',
        intro: false,
        draggable: false
      }),
      createElement(Folder, {
        label: 'Dark theme fixture',
        items: folderItems,
        theme: 'dark',
        intro: false,
        draggable: false
      })
    ),
    createElement(
      'section',
      { 'aria-label': 'FlexCarousel interaction fixture' },
      createElement(FlexCarousel, {
        items: carouselItems,
        intro: 'rise',
        className: 'h-[420px] w-full max-w-[840px]'
      })
    )
  );
}

createRoot(document.getElementById('root')).render(createElement(ComponentsFixture));
