'use client';

import * as React from 'react';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import Image from 'next/image';
import Link from 'next/link';
import { PageBlocksVtc } from '../../tina/__generated__/types';
import { Section, sectionBlockSchemaField } from '../layout/section';
import { AnimatedGroup } from '../motion-primitives/animated-group';
import { TextEffect } from '../motion-primitives/text-effect';
import { Button } from '../ui/button';

const fadeInVariants = {
  container: {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  },
};

export const Vtc = ({ data }: { data: PageBlocksVtc }) => {
  return (
    <Section background={data.background || 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}>
      <section id="vtc" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ============ HEADER SECTION ============ */}
          <div className="text-center mb-16">
            {data.logo && (
              <AnimatedGroup variants={fadeInVariants}>
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-blue-500/20 hover:ring-blue-500/40 transition-all duration-300 hover:scale-110">
                    <Image src={data.logo} alt="NAbHÖRAN Logo" fill className="object-cover" />
                  </div>
                </div>
              </AnimatedGroup>
            )}
            
            {data.title && (
              <div data-tina-field={tinaField(data, 'title')}>
                <TextEffect
                  preset="fade-in"
                  as="h2"
                  className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-4"
                >
                  {data.title}
                </TextEffect>
              </div>
            )}
            
            {data.tagline && (
              <div data-tina-field={tinaField(data, 'tagline')}>
                <TextEffect
                  preset="fade-in"
                  delay={0.2}
                  as="p"
                  className="text-xl md:text-2xl text-blue-600 font-semibold mb-4"
                >
                  {data.tagline}
                </TextEffect>
              </div>
            )}
            
            {data.description && (
              <div data-tina-field={tinaField(data, 'description')}>
                <TextEffect
                  preset="fade-in"
                  delay={0.3}
                  as="p"
                  className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed"
                >
                  {data.description}
                </TextEffect>
              </div>
            )}
          </div>

          {/* ============ STATS GRID ============ */}
          {data.stats && data.stats.length > 0 && (
            <AnimatedGroup
              variants={fadeInVariants}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20"
            >
              {data.stats.map((stat, index) => (
                <div
                  key={index}
                  data-tina-field={tinaField(stat)}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center transform hover:-translate-y-2 hover:scale-105 border border-blue-100"
                >
                  <div className="text-4xl mb-3">{stat?.icon}</div>
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stat?.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat?.label}</div>
                </div>
              ))}
            </AnimatedGroup>
          )}

          {/* ============ FEATURES GRID ============ */}
          {data.features && data.features.length > 0 && (
            <div className="mb-20">
              <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
                Pourquoi choisir NAbHÖRAN ?
              </h3>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Une expérience de transport moderne, sécurisée et accessible
              </p>
              <AnimatedGroup
                variants={fadeInVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {data.features.map((feature, index) => (
                  <div
                    key={index}
                    data-tina-field={tinaField(feature)}
                    className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200"
                  >
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                        {feature?.icon}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {feature?.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">{feature?.description}</p>
                    </div>
                  </div>
                ))}
              </AnimatedGroup>
            </div>
          )}

          {/* ============ VEHICLE CATEGORIES ============ */}
          {data.categories && data.categories.length > 0 && (
            <div className="mb-20">
              <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
                Nos Catégories de Véhicules
              </h3>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Choisissez le service adapté à vos besoins et votre budget
              </p>
              <AnimatedGroup
                variants={fadeInVariants}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {data.categories.map((category, index) => (
                  <div
                    key={index}
                    data-tina-field={tinaField(category)}
                    className="relative bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl p-8 text-white shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 transition-all duration-500 overflow-hidden group"
                  >
                    {/* Animated background overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{category?.icon}</div>
                      <h4 className="text-2xl font-bold mb-3">{category?.name}</h4>
                      <p className="text-blue-100 mb-4 leading-relaxed">{category?.description}</p>
                      <div className="flex items-center gap-2 text-sm text-blue-200 mb-4 bg-white/10 rounded-lg px-3 py-2 w-fit">
                        <span>👥</span>
                        <span className="font-semibold">{category?.capacity}</span>
                      </div>
                      {category?.features && (
                        <ul className="space-y-2">
                          {category.features.split('•').filter(f => f.trim()).map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-green-400 mt-1 font-bold">✓</span>
                              <span className="text-sm text-blue-50">{feat.trim()}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    
                    {/* Decorative corner element */}
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full" />
                  </div>
                ))}
              </AnimatedGroup>
            </div>
          )}

          {/* ============ TESTIMONIALS ============ */}
          {data.testimonials && data.testimonials.length > 0 && (
            <div className="mb-20">
              <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3">
                Ils utilisent NAbHÖRAN
              </h3>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Ce que nos utilisateurs et chauffeurs partenaires disent de nous
              </p>
              <AnimatedGroup
                variants={fadeInVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {data.testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    data-tina-field={tinaField(testimonial)}
                    className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden transform hover:-translate-y-1"
                  >
                    {/* Large decorative quote */}
                    <div className="absolute top-4 right-4 text-8xl text-blue-50 opacity-50 font-serif leading-none">"</div>
                    
                    <div className="relative z-10">
                      {/* Avatar and Author Info */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-blue-500/20 flex-shrink-0">
                          {testimonial?.avatar ? (
                            <Image
                              src={testimonial.avatar}
                              alt={testimonial.author || 'User'}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold">
                              {testimonial?.author?.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-lg">{testimonial?.author}</div>
                          <div className="text-sm text-gray-600">{testimonial?.role}</div>
                        </div>
                      </div>

                      {/* Rating Stars */}
                      {testimonial?.rating && (
                        <div className="flex gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <span 
                              key={i} 
                              className={`text-xl ${i < testimonial.rating! ? 'text-yellow-400' : 'text-gray-300'}`}
                            >
                              ⭐
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Quote */}
                      <p className="text-gray-700 italic leading-relaxed text-lg">
                        "{testimonial?.quote}"
                      </p>
                    </div>
                  </div>
                ))}
              </AnimatedGroup>
            </div>
          )}

          {/* ============ DRIVER PROGRAM CTA ============ */}
          {data.driverProgram && (
            <AnimatedGroup variants={fadeInVariants}>
              <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl p-12 text-center text-white shadow-2xl mb-20 relative overflow-hidden">
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] animate-pulse" />
                </div>
                
                <div className="relative z-10">
                  <div className="text-5xl mb-4">🚗</div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {data.driverProgram.title}
                  </h3>
                  <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
                    {data.driverProgram.description}
                  </p>
                  
                  {data.driverProgram.benefits && data.driverProgram.benefits.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                      {data.driverProgram.benefits.map((benefit, index) => (
                        <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all duration-300">
                          <div className="text-4xl mb-2">{benefit?.icon}</div>
                          <div className="font-semibold text-sm">{benefit?.title}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {data.driverProgram.ctaLink && (
                    <Button 
                      asChild 
                      size="lg" 
                      className="bg-white text-red-600 hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl text-lg px-8 py-6 rounded-xl font-bold"
                    >
                      <Link href={data.driverProgram.ctaLink}>
                        {data.driverProgram.ctaText || 'Devenir chauffeur partenaire'}
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </AnimatedGroup>
          )}

          {/* ============ DOWNLOAD SECTION ============ */}
          {data.downloadLinks && (data.downloadLinks.ios || data.downloadLinks.android) && (
            <AnimatedGroup variants={fadeInVariants}>
              <div className="text-center bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl p-12 text-white shadow-2xl">
                <div className="text-5xl mb-4">📱</div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Téléchargez NAbHÖRAN</h3>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Disponible gratuitement sur iOS et Android. Commencez à voyager en toute sérénité dès maintenant.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {data.downloadLinks.ios && (
                    <Link href={data.downloadLinks.ios} className="inline-block group">
                      <div className="bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 shadow-xl group-hover:scale-105 group-hover:shadow-2xl">
                        <span className="text-3xl">🍎</span>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Télécharger sur</div>
                          <div className="text-lg font-bold">App Store</div>
                        </div>
                      </div>
                    </Link>
                  )}
                  {data.downloadLinks.android && (
                    <Link href={data.downloadLinks.android} className="inline-block group">
                      <div className="bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 shadow-xl group-hover:scale-105 group-hover:shadow-2xl">
                        <span className="text-3xl">🤖</span>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Disponible sur</div>
                          <div className="text-lg font-bold">Google Play</div>
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
              </div>
            </AnimatedGroup>
          )}
        </div>
      </section>
    </Section>
  );
};

export const vtcBlockSchema: Template = {
  name: 'vtc',
  label: 'VTC Service',
  ui: {
    previewSrc: '/blocks/vtc.png',
    defaultItem: {
      background: 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
      title: 'NAbHÖRAN VTC',
      tagline: 'Amène-moi (en poular)',
      description: 'Un transport sûr, rapide et fiable à portée de main',
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    { type: 'image', label: 'Logo', name: 'logo' },
    { type: 'string', label: 'Title', name: 'title' },
    { type: 'string', label: 'Tagline', name: 'tagline' },
    { 
      type: 'string', 
      label: 'Description', 
      name: 'description', 
      ui: { component: 'textarea' } 
    },
    {
      type: 'object',
      label: 'Stats',
      name: 'stats',
      list: true,
      ui: {
        itemProps: (item) => ({ label: `${item?.value} ${item?.label}` || 'Stat' }),
      },
      fields: [
        { type: 'string', label: 'Icon (Emoji)', name: 'icon' },
        { type: 'string', label: 'Value', name: 'value' },
        { type: 'string', label: 'Label', name: 'label' },
      ],
    },
    {
      type: 'object',
      label: 'Features',
      name: 'features',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || 'Feature' }),
      },
      fields: [
        { type: 'string', label: 'Icon (Emoji)', name: 'icon' },
        { type: 'string', label: 'Title', name: 'title' },
        { 
          type: 'string', 
          label: 'Description', 
          name: 'description', 
          ui: { component: 'textarea' } 
        },
      ],
    },
    {
      type: 'object',
      label: 'Vehicle Categories',
      name: 'categories',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.name || 'Category' }),
      },
      fields: [
        { type: 'string', label: 'Icon (Emoji)', name: 'icon' },
        { type: 'string', label: 'Name', name: 'name' },
        { type: 'string', label: 'Description', name: 'description' },
        { type: 'string', label: 'Capacity', name: 'capacity' },
        { 
          type: 'string', 
          label: 'Features (separated by •)', 
          name: 'features', 
          ui: { component: 'textarea' },
          description: 'Ex: Climatisation • Sièges cuir • Wi-Fi à bord'
        },
      ],
    },
    {
      type: 'object',
      label: 'Testimonials',
      name: 'testimonials',
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.author || 'Testimonial' }),
      },
      fields: [
        { 
          type: 'string', 
          label: 'Quote', 
          name: 'quote', 
          ui: { component: 'textarea' } 
        },
        { type: 'string', label: 'Author', name: 'author' },
        { type: 'string', label: 'Role', name: 'role' },
        { type: 'image', label: 'Avatar', name: 'avatar' },
        { 
          type: 'number', 
          label: 'Rating (1-5)', 
          name: 'rating',
          ui: {
            parse: (val) => Number(val),
            component: 'number',
          }
        },
      ],
    },
    {
      type: 'object',
      label: 'Driver Program',
      name: 'driverProgram',
      fields: [
        { type: 'string', label: 'Title', name: 'title' },
        { 
          type: 'string', 
          label: 'Description', 
          name: 'description', 
          ui: { component: 'textarea' } 
        },
        { type: 'string', label: 'CTA Text', name: 'ctaText' },
        { type: 'string', label: 'CTA Link', name: 'ctaLink' },
        {
          type: 'object',
          label: 'Benefits',
          name: 'benefits',
          list: true,
          ui: {
            itemProps: (item) => ({ label: item?.title || 'Benefit' }),
          },
          fields: [
            { type: 'string', label: 'Icon (Emoji)', name: 'icon' },
            { type: 'string', label: 'Title', name: 'title' },
          ],
        },
      ],
    },
    {
      type: 'object',
      label: 'Download Links',
      name: 'downloadLinks',
      fields: [
        { type: 'string', label: 'iOS App Store URL', name: 'ios' },
        { type: 'string', label: 'Android Play Store URL', name: 'android' },
      ],
    },
  ],
};