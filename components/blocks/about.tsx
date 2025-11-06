'use client';

import * as React from 'react';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksAbout } from '../../tina/__generated__/types';
import { Section, sectionBlockSchemaField } from '../layout/section';
import { AnimatedGroup } from '../motion-primitives/animated-group';
import { TextEffect } from '../motion-primitives/text-effect';
import { Transition } from 'motion/react';

const fadeInVariants = {
  container: {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      } as Transition,
    },
  },
};

export const About = ({ data }: { data: PageBlocksAbout }) => {
  return (
    <Section background={data.background || 'bg-gradient-to-br from-gray-50 to-white'}>
      <section id="entreprise" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-16">
            {data.title && (
              <div data-tina-field={tinaField(data, 'title')}>
                <TextEffect
                  preset="fade"
                  as="h2"
                  className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
                >
                  {data.title}
                </TextEffect>
              </div>
            )}
            {data.description && (
              <div data-tina-field={tinaField(data, 'description')}>
                <TextEffect
                  preset="fade"
                  delay={0.2}
                  as="p"
                  className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
                >
                  {data.description}
                </TextEffect>
              </div>
            )}
          </div>

          {/* Divisions Grid */}
          {data.divisions && data.divisions.length > 0 && (
            <AnimatedGroup variants={fadeInVariants} className="grid md:grid-cols-2 gap-12 mb-16">
              {data.divisions.map((division, index) => (
                <div
                  key={index}
                  data-tina-field={tinaField(division)}
                  className={`rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 ${
                    division?.variant === 'agriculture'
                      ? 'bg-gradient-to-br from-agri-50 to-agri-100'
                      : 'bg-gradient-to-br from-vtc-50 to-vtc-100'
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center text-white text-3xl mb-6 ${
                      division?.variant === 'agriculture' ? 'bg-agri-500' : 'bg-vtc-500'
                    }`}
                  >
                    {division?.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-2xl text-gray-900 mb-4">
                    {division?.title}
                  </h3>

                  {/* Description */}
                  <div className="space-y-4">
                    {division?.content?.split('\n').map((paragraph, i) => (
                      <p key={i} className="text-gray-700">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </AnimatedGroup>
          )}

          {/* Values Grid */}
          {data.values && data.values.length > 0 && (
            <AnimatedGroup
              variants={fadeInVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            >
              {data.values.map((value, index) => (
                <div
                  key={index}
                  data-tina-field={tinaField(value)}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="text-5xl mb-4">{value?.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value?.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value?.description}</p>
                </div>
              ))}
            </AnimatedGroup>
          )}

          {/* Vision Section */}
          {data.vision && (
            <AnimatedGroup variants={fadeInVariants}>
              <div
                data-tina-field={tinaField(data, 'vision')}
                className="bg-gradient-to-r from-agri-500 via-accent-500 to-vtc-500 rounded-2xl p-12 text-center text-white shadow-2xl"
              >
                <h3 className="font-display font-bold text-3xl mb-4">Notre Vision</h3>
                <p className="text-lg max-w-3xl mx-auto leading-relaxed">{data.vision}</p>
              </div>
            </AnimatedGroup>
          )}
        </div>
      </section>
    </Section>
  );
};

// Schema Tina pour le bloc About
export const aboutBlockSchema: Template = {
  name: 'about',
  label: 'About Us',
  ui: {
    previewSrc: '/blocks/about.png',
    defaultItem: {
      background: 'bg-gradient-to-br from-gray-50 to-white',
      title: 'Notre Entreprise',
      description:
        "MGC Group Africa est une entreprise diversifiée opérant dans deux secteurs stratégiques : l'agro-business et le transport moderne.",
      divisions: [
        {
          variant: 'agriculture',
          icon: '🌾',
          title: 'Division Agriculture',
          content:
            'Production et commercialisation de produits agricoles de qualité premium : arachides, fonio, sésame, karité et huile de palme.\nNotre ferme moderne applique les meilleures pratiques agricoles durables pour garantir des produits sains et traçables.',
        },
        {
          variant: 'vtc',
          icon: '🚗',
          title: 'Division Transport - NAbHÖRAN',
          content:
            'Application de VTC révolutionnaire offrant des courses sécurisées, confortables et abordables à travers Conakry.\nUne flotte de véhicules modernes et des chauffeurs professionnels pour une expérience de transport exceptionnelle.',
        },
      ],
      values: [
        {
          icon: '🌱',
          title: 'Qualité',
          description: "Excellence dans l'agriculture et le service",
        },
        {
          icon: '♻️',
          title: 'Durabilité',
          description: "Respect de l'environnement et innovation",
        },
        {
          icon: '🤝',
          title: 'Partenariat Local',
          description: 'Soutien aux agriculteurs et chauffeurs guinéens',
        },
        {
          icon: '🚀',
          title: 'Innovation',
          description: 'Technologies modernes au service du développement',
        },
      ],
      vision:
        "Devenir le leader ouest-africain de l'agro-business durable tout en révolutionnant la mobilité urbaine, créant ainsi un écosystème économique intégré qui profite à toutes les communautés que nous servons.",
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    {
      type: 'string',
      label: 'Title',
      name: 'title',
    },
    {
      type: 'string',
      label: 'Description',
      name: 'description',
      ui: {
        component: 'textarea',
      },
    },
    {
      type: 'object',
      label: 'Divisions',
      name: 'divisions',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || 'Division' }),
      },
      fields: [
        {
          type: 'string',
          label: 'Variant',
          name: 'variant',
          options: [
            { label: 'Agriculture', value: 'agriculture' },
            { label: 'VTC', value: 'vtc' },
          ],
        },
        {
          type: 'string',
          label: 'Icon (Emoji)',
          name: 'icon',
          description: 'Un seul emoji (ex: 🌾)',
        },
        {
          type: 'string',
          label: 'Title',
          name: 'title',
        },
        {
          type: 'string',
          label: 'Content',
          name: 'content',
          ui: {
            component: 'textarea',
          },
          description: 'Utiliser \\n pour séparer les paragraphes',
        },
      ],
    },
    {
      type: 'object',
      label: 'Values',
      name: 'values',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || 'Value' }),
      },
      fields: [
        {
          type: 'string',
          label: 'Icon (Emoji)',
          name: 'icon',
        },
        {
          type: 'string',
          label: 'Title',
          name: 'title',
        },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
        },
      ],
    },
    {
      type: 'string',
      label: 'Vision',
      name: 'vision',
      ui: {
        component: 'textarea',
      },
    },
  ],
};