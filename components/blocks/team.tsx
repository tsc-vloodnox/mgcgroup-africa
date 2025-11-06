"use client";

import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';
import { PageBlocksTeam } from '@/tina/__generated__/types';
import { Section } from '../layout/section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ChevronDown, ChevronUp, Users, TrendingUp, Calendar, Briefcase, MapPin, User } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  location?: string;
  responsibilities: string[];
  icon?: {
    name: string;
    color: string;
  };
  avatar?: string;
}

interface Committee {
  name: string;
  icon?: {
    name: string;
    color: string;
  };
  president: string;
  frequency: string;
  objective: string;
}

export const Team = ({ data }: { data: PageBlocksTeam }) => {
  const [selectedPerson, setSelectedPerson] = useState<TeamMember | null>(null);
  const [expandedCommittees, setExpandedCommittees] = useState(false);

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'from-blue-500 to-blue-600',
      purple: 'from-purple-500 to-purple-600',
      green: 'from-green-500 to-green-600',
      orange: 'from-orange-500 to-orange-600',
      teal: 'from-teal-500 to-teal-600',
      indigo: 'from-indigo-500 to-indigo-600',
      pink: 'from-pink-500 to-pink-600',
      red: 'from-red-500 to-red-600',
      yellow: 'from-yellow-500 to-yellow-600',
    };
    return colorMap[color] || 'from-gray-500 to-gray-600';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const PersonCard = ({ 
    person, 
    size = "normal",
    tinaFieldData 
  }: { 
    person: TeamMember; 
    size?: 'large' | 'normal' | 'small';
    tinaFieldData?: any;
  }) => {
    const sizeClasses = {
      large: "w-72",
      normal: "w-64",
      small: "w-56"
    };
    
    const avatarSizes = {
      large: "w-24 h-24",
      normal: "w-20 h-20",
      small: "w-16 h-16"
    };

    const textSizes = {
      large: "text-3xl",
      normal: "text-2xl",
      small: "text-xl"
    };

    const colorClass = getColorClasses(person.icon?.color || 'blue');

    return (
      <Card 
        onClick={() => setSelectedPerson(person)}
        className={`${sizeClasses[size]} hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2`}
        data-tina-field={tinaFieldData}
      >
        <CardContent className="p-5">
          <div className="flex flex-col items-center text-center">
            {/* Avatar ou Initiales */}
            <div className={`${avatarSizes[size]} rounded-full mb-4 shadow-lg overflow-hidden relative`}>
              {person.avatar ? (
                <Image
                  src={person.avatar}
                  alt={person.name}
                  fill
                  className="object-cover"
                  data-tina-field={tinaField(tinaFieldData, 'avatar')}
                />
              ) : (
                <div 
                  className={`w-full h-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white font-bold ${textSizes[size]}`}
                  data-tina-field={tinaField(tinaFieldData, 'icon')}
                >
                  {getInitials(person.name)}
                </div>
              )}
            </div>

            <h3 
              className={`font-bold text-gray-800 mb-1 ${size === 'large' ? 'text-xl' : 'text-base'}`}
              data-tina-field={tinaField(tinaFieldData, 'name')}
            >
              {person.name}
            </h3>
            <p 
              className={`text-gray-500 ${size === 'large' ? 'text-base' : 'text-sm'} font-medium`}
              data-tina-field={tinaField(tinaFieldData, 'role')}
            >
              {person.role}
            </p>
            {person.location && (
              <div 
                className="flex items-center gap-1 text-xs text-gray-400 mt-2"
                data-tina-field={tinaField(tinaFieldData, 'location')}
              >
                <MapPin className="w-3 h-3" />
                <span>{person.location}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  const PersonDialog = ({ 
    person, 
    open, 
    onClose 
  }: { 
    person: TeamMember | null; 
    open: boolean; 
    onClose: () => void 
  }) => {
    if (!person) return null;
    
    const colorClass = getColorClasses(person.icon?.color || 'blue');

    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className={`-mx-6 -mt-6 mb-4 bg-gradient-to-br ${colorClass} text-white p-6 rounded-t-lg`}>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden relative bg-white/20 backdrop-blur-sm">
                  {person.avatar ? (
                    <Image
                      src={person.avatar}
                      alt={person.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl font-bold">
                      {getInitials(person.name)}
                    </div>
                  )}
                </div>
                <div>
                  <DialogTitle className="text-2xl font-bold text-white">
                    {person.name}
                  </DialogTitle>
                  <DialogDescription className="text-white/90 text-base mt-1">
                    {person.role}
                  </DialogDescription>
                  {person.location && (
                    <div className="flex items-center gap-1 text-white/80 text-sm mt-2">
                      <MapPin className="w-4 h-4" />
                      <span>{person.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Responsabilités
              </h4>
              <ul className="space-y-2">
                {person.responsibilities.map((resp, idx) => (
                  <li key={idx} className="text-gray-600 text-sm flex gap-2">
                    <span className="text-blue-500 font-bold mt-0.5">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  const getCommitteeBadgeClass = (color?: string) => {
    const map: Record<string, string> = {
      blue: 'bg-blue-500 hover:bg-blue-600',
      purple: 'bg-purple-500 hover:bg-purple-600',
      green: 'bg-green-500 hover:bg-green-600',
      orange: 'bg-orange-500 hover:bg-orange-600',
      teal: 'bg-teal-500 hover:bg-teal-600'
    };
    return `${map[color || 'blue']} text-white`;
  };

  return (
    <Section background={(data.background ?? undefined) as string | undefined}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-gray-800 mb-4" 
            data-tina-field={tinaField(data, 'title')}
          >
            {data.title}
          </h2>
          {data.description && (
            <p 
              className="text-lg text-gray-600 max-w-3xl mx-auto" 
              data-tina-field={tinaField(data, 'description')}
            >
              {data.description}
            </p>
          )}
        </div>

        {/* Organigramme */}
        <Card className="mb-8 border-2">
          <CardContent className="p-8 md:p-12">
            {/* Leadership - Direction */}
            {data.leadership && data.leadership.length > 0 && (
              <>
                {/* Premier membre (DG) en grand */}
                <div className="flex justify-center mb-8">
                  <PersonCard 
                    person={data.leadership[0] as TeamMember} 
                    size="large"
                    tinaFieldData={tinaField(data.leadership as any, 0)}
                  />
                </div>

                {data.leadership.length > 1 && (
                  <>
                    <div className="flex justify-center mb-8">
                      <div className="w-0.5 h-12 bg-gradient-to-b from-gray-300 to-transparent"></div>
                    </div>

                    {/* Reste de la direction */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
                      {data.leadership.slice(1).map((person, idx) => (
                        <div key={idx} className="flex justify-center">
                          <PersonCard 
                            person={person as TeamMember}
                            tinaFieldData={tinaField(data.leadership as any, idx + 1)}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {/* Support Team */}
            {data.staff && data.staff.length > 0 && (
              <div className="border-t-2 border-gray-200 pt-8 mt-8">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Users className="w-5 h-5 text-gray-600" />
                  <h3 className="text-lg font-semibold text-gray-700">Équipe Support</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  {data.staff.map((person, idx) => (
                    <div key={idx} className="flex justify-center">
                      <PersonCard 
                        person={person as TeamMember} 
                        size="small"
                        tinaFieldData={tinaField(data.staff as any, idx)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Comités */}
        {data.committees && data.committees.length > 0 && (
          <Card className="border-2">
            <CardHeader>
              <button
                onClick={() => setExpandedCommittees(!expandedCommittees)}
                className="w-full flex items-center justify-between hover:opacity-70 transition-opacity"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-gray-700" />
                  <CardTitle className="text-2xl">Comités de Gouvernance</CardTitle>
                </div>
                {expandedCommittees ? 
                  <ChevronUp className="w-6 h-6 text-gray-400" /> : 
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                }
              </button>
            </CardHeader>

            {expandedCommittees && (
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {data.committees.map((committee, idx) => {
                    const comm = committee as Committee;
                    return (
                      <Card 
                        key={idx} 
                        className="border-2 hover:shadow-lg transition-shadow"
                        data-tina-field={tinaField(data.committees as any, idx)}
                      >
                        <CardHeader>
                          <Badge className={getCommitteeBadgeClass(comm.icon?.color)}>
                            {comm.name.split(' - ')[0]}
                          </Badge>
                          <CardTitle 
                            className="text-lg"
                            data-tina-field={tinaField(committee, 'name')}
                          >
                            {comm.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                              Président
                            </p>
                            <p 
                              className="text-sm text-gray-700"
                              data-tina-field={tinaField(committee, 'president')}
                            >
                              {comm.president}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                              Fréquence
                            </p>
                            <p 
                              className="text-sm text-gray-700"
                              data-tina-field={tinaField(committee, 'frequency')}
                            >
                              {comm.frequency}
                            </p>
                          </div>
                          <Separator />
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                              Objectif
                            </p>
                            <p 
                              className="text-xs text-gray-600"
                              data-tina-field={tinaField(committee, 'objective')}
                            >
                              {comm.objective}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            )}
          </Card>
        )}
      </div>

      {/* Dialog */}
      <PersonDialog 
        person={selectedPerson} 
        open={!!selectedPerson} 
        onClose={() => setSelectedPerson(null)} 
      />
    </Section>
  );
};

export const teamBlockSchema: Template = {
  name: "team",
  label: "Team & Gouvernance",
  ui: {
    previewSrc: "/blocks/team.png",
    defaultItem: {
      background: "bg-gradient-to-br from-slate-50 via-zinc-50 to-gray-50",
      title: "Notre Équipe",
      description: "Une organisation structurée pour l'excellence opérationnelle",
      leadership: [
        {
          name: "Mohamed Gomez CONDE",
          role: "Directeur Général",
          icon: {
            color: "blue",
          },
          responsibilities: [
            "Piloter la stratégie générale validée par les associés",
            "Superviser l'ensemble des opérations",
            "Présider le Comité d'Orientation Stratégique"
          ]
        }
      ],
      staff: [],
      committees: []
    },
  },
  fields: [
    {
      type: "string",
      label: "Background",
      name: "background",
      description: "Classes Tailwind pour le fond (ex: bg-gradient-to-br from-slate-50 to-gray-50)",
      ui: {
        component: "select",
      },
      options: [
        "bg-white",
        "bg-gray-50",
        "bg-gradient-to-br from-slate-50 via-zinc-50 to-gray-50",
        "bg-gradient-to-br from-blue-50 to-indigo-50",
        "bg-gradient-to-br from-green-50 to-emerald-50",
      ]
    },
    {
      type: "string",
      label: "Title",
      name: "title",
    },
    {
      type: "string",
      label: "Description",
      name: "description",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "object",
      label: "Leadership (Direction)",
      name: "leadership",
      description: "Le premier membre sera affiché en grand (DG), les autres en grille",
      list: true,
      ui: {
        itemProps: (item) => ({ 
          label: item?.name ? `${item.name} - ${item.role}` : "Nouveau membre" 
        }),
      },
      fields: [
        {
          type: "string",
          label: "Nom complet",
          name: "name",
          required: true,
        },
        {
          type: "string",
          label: "Poste/Rôle",
          name: "role",
          required: true,
        },
        {
          type: "string",
          label: "Localisation",
          name: "location",
          description: "Ex: Conakry, Forécariah, etc.",
        },
        {
          type: "image",
          label: "Photo de profil",
          name: "avatar",
          description: "Si aucune photo n'est fournie, les initiales seront utilisées",
        },
        {
          type: "object",
          label: "Couleur (si pas de photo)",
          name: "icon",
          description: "Couleur de fond pour les initiales",
          fields: [
            {
              type: "string",
              label: "Couleur",
              name: "color",
              required: true,
              options: [
                { label: "Bleu", value: "blue" },
                { label: "Violet", value: "purple" },
                { label: "Vert", value: "green" },
                { label: "Orange", value: "orange" },
                { label: "Teal", value: "teal" },
                { label: "Indigo", value: "indigo" },
                { label: "Rose", value: "pink" },
                { label: "Rouge", value: "red" },
                { label: "Jaune", value: "yellow" },
              ],
            },
          ],
        },
        {
          type: "string",
          label: "Responsabilités",
          name: "responsibilities",
          description: "Une responsabilité par ligne",
          list: true,
          ui: {
            component: "textarea",
          },
        },
      ],
    },
    {
      type: "object",
      label: "Staff (Équipe support)",
      name: "staff",
      list: true,
      ui: {
        itemProps: (item) => ({ 
          label: item?.name ? `${item.name} - ${item.role}` : "Nouveau staff" 
        }),
      },
      fields: [
        {
          type: "string",
          label: "Nom complet",
          name: "name",
          required: true,
        },
        {
          type: "string",
          label: "Poste/Rôle",
          name: "role",
          required: true,
        },
        {
          type: "string",
          label: "Localisation",
          name: "location",
        },
        {
          type: "image",
          label: "Photo de profil",
          name: "avatar",
        },
        {
          type: "object",
          label: "Couleur (si pas de photo)",
          name: "icon",
          fields: [
            {
              type: "string",
              label: "Couleur",
              name: "color",
              options: [
                { label: "Bleu", value: "blue" },
                { label: "Violet", value: "purple" },
                { label: "Vert", value: "green" },
                { label: "Orange", value: "orange" },
                { label: "Teal", value: "teal" },
                { label: "Indigo", value: "indigo" },
                { label: "Rose", value: "pink" },
                { label: "Rouge", value: "red" },
                { label: "Jaune", value: "jaune" },
              ],
            },
          ],
        },
        {
          type: "string",
          label: "Responsabilités",
          name: "responsibilities",
          list: true,
          ui: {
            component: "textarea",
          },
        },
      ],
    },
    {
      type: "object",
      label: "Comités",
      name: "committees",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.name || "Nouveau comité" }),
      },
      fields: [
        {
          type: "string",
          label: "Nom du comité",
          name: "name",
          description: "Ex: COS - Comité d'Orientation Stratégique",
          required: true,
        },
        {
          type: "object",
          label: "Badge",
          name: "icon",
          fields: [
            {
              type: "string",
              label: "Couleur du badge",
              name: "color",
              options: [
                { label: "Bleu", value: "blue" },
                { label: "Violet", value: "purple" },
                { label: "Vert", value: "green" },
                { label: "Orange", value: "orange" },
                { label: "Teal", value: "teal" },
              ],
            },
          ],
        },
        {
          type: "string",
          label: "Président",
          name: "president",
          required: true,
        },
        {
          type: "string",
          label: "Fréquence des réunions",
          name: "frequency",
          description: "Ex: Premier mardi de chaque mois",
          required: true,
        },
        {
          type: "string",
          label: "Objectif",
          name: "objective",
          ui: {
            component: "textarea",
          },
          required: true,
        },
      ],
    },
  ],
};