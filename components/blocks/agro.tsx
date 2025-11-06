'use client';

import * as React from 'react';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import Image from 'next/image';
import { PageBlocksAgro } from '../../tina/__generated__/types';
import { Section, sectionBlockSchemaField } from '../layout/section';
import { AnimatedGroup } from '../motion-primitives/animated-group';
import { TextEffect } from '../motion-primitives/text-effect';
import { Transition } from 'motion/react';

const fadeInVariants = {
  container: {
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  },
  item: {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      } as Transition,
    },
  },
};

export const Agro = ({ data }: { data: PageBlocksAgro }) => {
  return (
    <Section background={data.background || 'bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50'}>
      <section id="agriculture" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            {data.title && (
              <div data-tina-field={tinaField(data, 'title')}>
                <TextEffect
                  preset="fade"
                  as="h2"
                  className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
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
                  className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto"
                >
                  {data.description}
                </TextEffect>
              </div>
            )}
          </div>

          {/* Products Grid */}
          {data.products && data.products.length > 0 && (
            <AnimatedGroup
              variants={fadeInVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
            >
              {data.products.map((product, index) => (
                <div
                  key={index}
                  data-tina-field={tinaField(product)}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3"
                >
                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-green-100 to-emerald-200">
                    {product?.image ? (
                      <Image
                        src={product.image}
                        alt={product?.name || 'Produit agricole'}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-8xl">
                        {product?.icon || '🌱'}
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon badge */}
                    <div className="absolute top-4 right-4 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                      {product?.icon}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                      {product?.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {product?.description}
                    </p>
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-green-500/20 to-transparent rounded-tl-full" />
                </div>
              ))}
            </AnimatedGroup>
          )}

          {/* Farm Info Section */}
          {data.farmInfo && (
            <div className="mt-20">
              <AnimatedGroup variants={fadeInVariants}>
                <div className="bg-gradient-to-br from-green-900 to-emerald-800 rounded-3xl overflow-hidden shadow-2xl">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Left: Farm Image */}
                    <div className="relative h-96 md:h-auto">
                      {data.farmInfo.image ? (
                        <Image
                          src={data.farmInfo.image}
                          alt="Ferme MGC Group"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-green-600 to-emerald-700 flex items-center justify-center text-9xl">
                          🌾
                        </div>
                      )}
                    </div>

                    {/* Right: Farm Details */}
                    <div className="p-10 md:p-12 text-white">
                      <h3
                        data-tina-field={tinaField(data.farmInfo, 'title')}
                        className="text-3xl md:text-4xl font-bold mb-4"
                      >
                        {data.farmInfo.title}
                      </h3>
                      <p
                        data-tina-field={tinaField(data.farmInfo, 'location')}
                        className="text-green-100 text-lg mb-6"
                      >
                        📍 {data.farmInfo.location}
                      </p>
                      <p
                        data-tina-field={tinaField(data.farmInfo, 'description')}
                        className="text-green-50 leading-relaxed mb-8"
                      >
                        {data.farmInfo.description}
                      </p>

                      {/* Stats Grid */}
                      {data.farmInfo.stats && data.farmInfo.stats.length > 0 && (
                        <div className="grid grid-cols-2 gap-4">
                          {data.farmInfo.stats.map((stat, index) => (
                            <div
                              key={index}
                              data-tina-field={tinaField(stat)}
                              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                              <div className="text-3xl mb-2">{stat?.icon}</div>
                              <div className="text-sm text-green-200">{stat?.label}</div>
                              <div className="text-xl font-bold">{stat?.value}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </AnimatedGroup>
            </div>
          )}

          {/* Practices Grid */}
          {data.practices && data.practices.length > 0 && (
            <div className="mt-20">
              <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
                Nos Pratiques Durables
              </h3>
              <AnimatedGroup
                variants={fadeInVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {data.practices.map((practice, index) => (
                  <div
                    key={index}
                    data-tina-field={tinaField(practice)}
                    className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-green-500 group hover:-translate-y-2"
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {practice?.icon}
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {practice?.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {practice?.description}
                    </p>
                  </div>
                ))}
              </AnimatedGroup>
            </div>
          )}
        </div>
      </section>
    </Section>
  );
};

export const agroBlockSchema: Template = {
  name: 'agro',
  label: 'Agriculture',
  ui: {
    previewSrc: '/blocks/agriculture.png',
    defaultItem: {
      background: 'bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50',
      title: 'Agriculture Biologique',
      description: 'Nos produits cultivés avec passion à Forécariah',
      products: [
        {
          icon: '🌽',
          name: 'Maïs',
          description: 'Maïs jaune de qualité supérieure, cultivé de manière biologique',
          image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg',
        },
      ],
      farmInfo: {
        title: 'Notre Ferme à Forécariah',
        location: 'Forécariah, Guinée',
        description:
          'Située dans une région fertile, notre ferme bénéficie d\'un climat optimal pour la culture de produits variés.',
        stats: [
          { icon: '🌾', label: 'Surface', value: '50 hectares' },
          { icon: '👨‍🌾', label: 'Employés', value: '15+' },
        ],
      },
      practices: [
        {
          icon: '🌱',
          title: 'Agriculture Biologique',
          description: 'Aucun pesticide chimique, respect des cycles naturels',
        },
      ],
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
      label: 'Products',
      name: 'products',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.name || 'Produit' }),
      },
      fields: [
        {
          type: 'string',
          label: 'Icon (Emoji)',
          name: 'icon',
        },
        {
          type: 'string',
          label: 'Name',
          name: 'name',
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
          type: 'image',
          label: 'Image',
          name: 'image',
        },
      ],
    },
    {
      type: 'object',
      label: 'Farm Info',
      name: 'farmInfo',
      fields: [
        {
          type: 'string',
          label: 'Title',
          name: 'title',
        },
        {
          type: 'string',
          label: 'Location',
          name: 'location',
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
          type: 'image',
          label: 'Image',
          name: 'image',
        },
        {
          type: 'object',
          label: 'Stats',
          name: 'stats',
          list: true,
          fields: [
            { type: 'string', label: 'Icon', name: 'icon' },
            { type: 'string', label: 'Label', name: 'label' },
            { type: 'string', label: 'Value', name: 'value' },
          ],
        },
      ],
    },
    {
      type: 'object',
      label: 'Practices',
      name: 'practices',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || 'Pratique' }),
      },
      fields: [
        { type: 'string', label: 'Icon', name: 'icon' },
        { type: 'string', label: 'Title', name: 'title' },
        {
          type: 'string',
          label: 'Description',
          name: 'description',
          ui: {
            component: 'textarea',
          },
        },
      ],
    },
  ],
};