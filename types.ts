import React from 'react';

export interface ModuleData {
  id: string;
  title: string;
  subtitle: string;
  valueProp: string;
  highlights: string[];
  ctaText: string;
  icon: React.ElementType;
}

export interface NavItem {
  label: string;
  href: string;
}