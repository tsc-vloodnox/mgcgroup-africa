'use client';

import { iconSchema } from '@/tina/fields/icon';
import Link from 'next/link';
import * as React from 'react';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksHero, PageBlocksHeroImage } from '../../tina/__generated__/types';
import { Icon } from '../icon';
import { Section, sectionBlockSchemaField } from '../layout/section';
import { AnimatedGroup } from '../motion-primitives/animated-group';
// import { Highlighter } from '@/components/ui/highlighter';
import { MorphingText } from '@/components/ui/morphing-text';
import { Transition } from 'motion/react';

const transitionVariants = {
  container: {
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.75,
      },
    },
  },
  item: {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring',
        bounce: 0.3,
        duration: 1.5,
      } as Transition,
    },
  },
};

export const Hero = ({ data }: { data: PageBlocksHero }) => {
  // Textes pour le morphing effect (MGC GROUP AFRICA SARL)
  const morphingTexts = ['MGC', 'group', 'AFRICA', 'sarl'];

  // Extraction du style de gradient pour l'overlay
  let gradientStyle: React.CSSProperties | undefined = undefined;
  if (data.background) {
    const colorName = data.background
      .replace(/\/\d{1,2}$/, '')
      .split('-')
      .slice(1)
      .join('-');
    const opacity = data.background.match(/\/(\d{1,3})$/)?.[1] || '100';

    gradientStyle = {
      '--tw-gradient-to': `color-mix(in oklab, var(--color-${colorName}) ${opacity}%, transparent)`,
    } as React.CSSProperties;
  }

  // Handler pour le smooth scroll
  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    if (link.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(link);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <Section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image avec overlay gradient */}
      {data.image?.src && (
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${data.image.src}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 text-center">
        {/* Headline avec MorphingText */}
        {data.headline && (
          <div className="mb-8 animate-fade-in" data-tina-field={tinaField(data, 'headline')}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <MorphingText texts={morphingTexts} />
            </h1>
          </div>
        )}

        {/* Tagline avec Highlighter pour "agriculture durable" et "transport moderne" */}
        {data.tagline && (
          <div className="mb-8" data-tina-field={tinaField(data, 'tagline')}>
            <p className="font-bold text-2xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              {data.tagline}
            </p>
          </div>
        )}

        {/* Actions / CTAs */}
        <AnimatedGroup variants={transitionVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          {data.actions &&
            data.actions.map((action) => (
              <div key={action!.label} data-tina-field={tinaField(action)}>
                <Link
                  href={action!.link!}
                  onClick={(e) => handleCTAClick(e, action!.link!)}
                  className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                    action!.type === 'button'
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-vtc-500 text-white hover:bg-vtc-600'
                  }`}
                >
                  {action?.icon && <Icon data={action?.icon} />}
                  <span>{action!.label}</span>
                </Link>
              </div>
            ))}
        </AnimatedGroup>
      </div>

      {/* Scroll indicator animé */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </Section>
  );
};

// Schema Tina pour le bloc Hero
export const heroBlockSchema: Template = {
  name: 'hero',
  label: 'Hero',
  ui: {
    previewSrc: '/blocks/hero.png',
    defaultItem: {
      background: 'bg-gradient-to-br from-green-900 to-emerald-800',
      headline: 'MGC Group Africa SARL',
      tagline: "De l'agriculture durable au transport moderne : votre partenaire de confiance en Guinée",
      actions: [
        {
          label: 'Nos Produits Bio',
          type: 'button',
          icon: {
            name: 'BiLeaf',
            color: 'white',
          },
          link: '#agriculture',
        },
      ],
      image: {
        src: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1920',
        alt: 'Agriculture durable en Guinée',
      },
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    {
      type: 'string',
      label: 'Headline',
      name: 'headline',
      description: 'Titre principal (sera affiché avec effet morphing)',
    },
    {
      type: 'string',
      label: 'Tagline',
      name: 'tagline',
      ui: {
        component: 'textarea',
      },
      description: 'Sous-titre avec highlights automatiques sur "agriculture durable" et "transport moderne"',
    },
    {
      label: 'Actions / CTAs',
      name: 'actions',
      type: 'object',
      list: true,
      ui: {
        defaultItem: {
          label: 'Bouton CTA',
          type: 'button',
          icon: {
            name: 'BiLeaf',
            color: 'white',
          },
          link: '#section',
        },
        itemProps: (item) => ({ label: item.label }),
      },
      fields: [
        {
          label: 'Label',
          name: 'label',
          type: 'string',
        },
        {
          label: 'Type',
          name: 'type',
          type: 'string',
          options: [
            { label: 'Button Primary', value: 'button' },
            { label: 'Button Secondary', value: 'link' },
          ],
        },
        iconSchema as any,
        {
          label: 'Link',
          name: 'link',
          type: 'string',
          description: 'Utiliser # pour ancres internes (ex: #agriculture)',
        },
      ],
    },
    {
      type: 'object',
      label: 'Image de fond',
      name: 'image',
      fields: [
        {
          name: 'src',
          label: 'Image Source',
          type: 'image',
          description: 'Image de fond pour le hero (recommandé: 1920x1080px)',
        },
        {
          name: 'alt',
          label: 'Alt Text',
          type: 'string',
        },
      ],
    },
  ],
};