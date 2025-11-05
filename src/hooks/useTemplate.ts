import { useState, useEffect } from 'react';
import templateData from '../../landing-page-template.json';

export type TemplateData = typeof templateData;

export const useTemplate = () => {
  const [template, setTemplate] = useState<TemplateData>(templateData);

  return template;
};
