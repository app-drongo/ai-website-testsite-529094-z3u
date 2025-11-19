'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  stats: {
    users: string;
    rating: string;
    uptime: string;
  };
}

const defaultConfig: HeroConfig = {
  badge: 'New Release v2.0',
  title: 'Build Better Products',
  subtitle: 'Faster Than Ever',
  description:
    'Transform your ideas into reality with our cutting-edge platform. Streamline your workflow, boost productivity, and deliver exceptional results.',
  primaryCta: 'Get Started Free',
  primaryCtaHref: '#signup',
  secondaryCta: 'Watch Demo',
  secondaryCtaHref: '#demo',
  stats: {
    users: '10,000+',
    rating: '4.9',
    uptime: '99.9%',
  },
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const navigate = useSmartNavigation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <Badge
            variant="secondary"
            className="px-4 py-2 text-sm font-medium bg-accent/50 text-accent-foreground border border-border/50 backdrop-blur-sm"
          >
            <Zap className="w-4 h-4 mr-2" />
            <span data-editable="badge">{config.badge}</span>
          </Badge>
        </div>

        {/* Main heading */}
        <div className="mb-6 space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            <span data-editable="title" className="block">
              {config.title}
            </span>
            <span
              data-editable="subtitle"
              className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
            >
              {config.subtitle}
            </span>
          </h1>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
          <span data-editable="description">{config.description}</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            onClick={() => navigate(config.primaryCtaHref)}
            data-editable-href="primaryCtaHref"
            data-href={config.primaryCtaHref}
          >
            <span data-editable="primaryCta">{config.primaryCta}</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="border-border bg-background/50 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold transition-all duration-200 hover:scale-105"
            onClick={() => navigate(config.secondaryCtaHref)}
            data-editable-href="secondaryCtaHref"
            data-href={config.secondaryCtaHref}
          >
            <Play className="mr-2 w-5 h-5" />
            <span data-editable="secondaryCta">{config.secondaryCta}</span>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="flex flex-col items-center space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
            <div className="flex items-center space-x-2 text-primary">
              <Users className="w-6 h-6" />
              <span className="text-2xl font-bold" data-editable="stats.users">
                {config.stats.users}
              </span>
            </div>
            <span className="text-sm text-muted-foreground font-medium">Active Users</span>
          </div>

          <div className="flex flex-col items-center space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
            <div className="flex items-center space-x-2 text-primary">
              <Star className="w-6 h-6 fill-current" />
              <span className="text-2xl font-bold" data-editable="stats.rating">
                {config.stats.rating}
              </span>
            </div>
            <span className="text-sm text-muted-foreground font-medium">User Rating</span>
          </div>

          <div className="flex flex-col items-center space-y-2 p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
            <div className="flex items-center space-x-2 text-primary">
              <Zap className="w-6 h-6" />
              <span className="text-2xl font-bold" data-editable="stats.uptime">
                {config.stats.uptime}
              </span>
            </div>
            <span className="text-sm text-muted-foreground font-medium">Uptime</span>
          </div>
        </div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-xl animate-pulse delay-500" />
    </section>
  );
}
