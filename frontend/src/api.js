import { designs } from './mock';

export const getDesigns = (filters) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(designs);
    }, 500);
  });
};

export const getFeaturedDesigns = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(designs.filter(d => d.tags.includes('featured')));
    }, 500);
  });
};

export const getCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Posters', slug: 'posters', icon: '🎨' },
        { id: 2, name: 'Logos', slug: 'logos', icon: '✨' },
        { id: 3, name: 'UI Kits', slug: 'ui-kits', icon: '💻' },
        { id: 4, name: 'Illustrations', slug: 'illustrations', icon: '🖌️' },
        { id: 5, name: 'Social Media', slug: 'social-media', icon: '📱' },
        { id: 6, name: 'Icons', slug: 'icons', icon: '📌' },
        { id: 7, name: 'Mockups', slug: 'mockups', icon: '🖼️' },
      ]);
    }, 500);
  });
};
