"use client";

import React, { useState } from 'react';
import { Button, Input, Checkbox, Card, Modal, Toast } from '../../../components/ui';

export const metadata = { title: 'Design System — Components' };

export default function ComponentsDemo() {
  const [open, setOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  return (
    <main className="min-h-screen p-8 bg-canvas">
      <h1 className="text-4xl mb-8">Component Gallery</h1>

      <section className="space-y-6">
        <Card title="Buttons & Inputs">
          <div className="flex items-center gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="pearl">Pearl</Button>
          </div>
          <div className="mt-4 max-w-sm">
            <Input label="Email" placeholder="hello@example.com" />
          </div>
        </Card>

        <Card title="Form Controls">
          <div className="flex items-center gap-6">
            <Checkbox label="Subscribe" />
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="r" className="w-4 h-4" />
              <span>Option</span>
            </label>
          </div>
        </Card>

        <Card title="Modal & Toast">
          <div className="flex items-center gap-4">
            <Button onClick={() => setOpen(true)}>Open Modal</Button>
            <Button onClick={() => setShowToast(true)}>Show Toast</Button>
          </div>
        </Card>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title="Example Modal">
        <p>This is a simple accessible modal. Press Escape or click outside to close.</p>
        <div className="mt-4">
          <Button variant="primary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>

      {showToast && <Toast message="Item added to cart" onClose={() => setShowToast(false)} />}
    </main>
  );
}
