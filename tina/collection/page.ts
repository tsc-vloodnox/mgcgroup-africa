import type { Collection } from 'tinacms';
import { heroBlockSchema } from '../../components/blocks/hero';
import { aboutBlockSchema } from '../../components/blocks/about';
import { agroBlockSchema } from '../../components/blocks/agro';
import { vtcBlockSchema } from '../../components/blocks/vtc';
import { teamBlockSchema } from '../../components/blocks/team';
import { ctaBlockSchema } from '../../components/blocks/cta';

const Page: Collection = {
  label: 'Pages',
  name: 'page',
  path: 'content/pages',
  format: 'mdx',
  ui: {
    router: ({ document }) => {
      const filepath = document._sys.breadcrumbs.join('/');
      if (filepath === 'home') {
        return '/';
      }
      return `/${filepath}`;
    },
  },
  fields: [
    {
      type: 'object',
      list: true,
      name: 'blocks',
      label: 'Sections',
      ui: {
        visualSelector: true,
      },
      templates: [
        heroBlockSchema,
        aboutBlockSchema,
        agroBlockSchema,
        vtcBlockSchema,
        teamBlockSchema,
        ctaBlockSchema,
      ],
    },
  ],
};

export default Page;
