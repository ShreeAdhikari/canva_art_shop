import React from 'react';
import { Button } from '../../components/ui';

export const metadata = {
  title: 'Design System — Demo',
};

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen p-8 bg-canvas">
      <h1 className="text-4xl mb-6">Design System Demo</h1>
      <section className="space-y-4">
        <div className="flex items-center gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="pearl">Pearl</Button>
        </div>
        <div className="max-w-md mt-6">
          <label className="block mb-2 font-medium text-sm">Example Input</label>
          {/* import dynamically to run input as client component */}
          <script dangerouslySetInnerHTML={{__html: `/* placeholder */`}} />
        </div>
      </section>
    </main>
  );
}
