'use client';
import Image from 'next/image';
import { ArrowRight, Leaf, Sprout, Trees } from 'lucide-react';

export type Service = {
  title: string;
  description: string;
  image: string;
  icon: 'trees' | 'sprout' | 'leaf';
  value: string;
};

const icons = { trees: Trees, sprout: Sprout, leaf: Leaf };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  function chooseService() {
    window.dispatchEvent(new CustomEvent('greenscape:service-selected', { detail: service.value }));
  }
  return (
    <article className="service-card">
      <div className="service-photo">
        <Image src={service.image} alt="Illustrative garden and landscaping scene" fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </div>
      <div className="service-content">
        <span className="service-icon"><Icon size={23} aria-hidden="true" /></span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <a className="text-link" href="#contact" onClick={chooseService}>Ask about this service <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </article>
  );
}