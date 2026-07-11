import React from 'react';
import { Badge } from '@/components/ui/badge';

const systems = [
  { sport: 'NCAA Basketball', status: 'Live', variant: 'default' as const },
  { sport: 'NBA', status: 'Live', variant: 'default' as const },
  { sport: 'MLB', status: 'In Progress', variant: 'secondary' as const },
];

const Current = () => {
  return (
    <section id="current" className="py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-2 text-center">Currently</h2>
        <p className="text-muted-foreground text-center mb-10">What I'm working on right now</p>

        <div className="border rounded-xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1">
                Building proprietary sports trading systems
              </h3>
              <p className="text-muted-foreground mb-4">
                Under{' '}
                <a
                  href="https://messymachine.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:text-primary/80"
                >
                  Messy Machine
                </a>
                , I'm developing quantitative models that trade sports markets. The systems combine
                statistical modeling, ML, and market microstructure to find edge.
              </p>
              <div className="flex flex-wrap gap-3">
                {systems.map(({ sport, status, variant }) => (
                  <div key={sport} className="flex items-center gap-2">
                    <span className="text-sm font-medium">{sport}</span>
                    <Badge variant={variant}>{status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Current;
