"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { getConditionLabel } from "@/lib/utils";
import Link from "next/link";

const conditions = ["new", "like-new", "good", "fair", "for-parts"] as const;
const durations = [
  { value: 1, label: "1 Day" },
  { value: 3, label: "3 Days" },
  { value: 5, label: "5 Days" },
  { value: 7, label: "7 Days" },
  { value: 14, label: "14 Days" },
];

export default function SellPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "",
    description: "",
    categorySlug: "",
    condition: "" as string,
    startingPrice: "",
    duration: 7,
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: string, value: string | number) => setForm(prev => ({ ...prev, [field]: value }));

  const canProceed = () => {
    switch (step) {
      case 1: return form.title && form.description && form.categorySlug;
      case 2: return form.condition && form.location;
      case 3: return Number(form.startingPrice) > 0;
      default: return true;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Listing submitted:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-6 text-primary">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-4">Listing Published</h1>
        <p className="text-text-muted mb-8">Your auction for &ldquo;{form.title}&rdquo; is now live.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => { setSubmitted(false); setStep(1); setForm({ title: "", description: "", categorySlug: "", condition: "", startingPrice: "", duration: 7, location: "" }); }} className="px-6 py-2.5 bg-surface border border-border font-medium rounded-md hover:bg-border/50 transition-colors">
            List Another Item
          </button>
          <Link href="/" className="px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:opacity-90 transition-opacity">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Create a Listing</h1>
        <div className="flex items-center gap-2 text-sm">
          {["Details", "Condition", "Pricing", "Review"].map((label, idx) => {
            const stepNum = idx + 1;
            const isActive = step === stepNum;
            const isDone = step > stepNum;
            return (
              <div key={label} className="flex items-center gap-2 flex-1 last:flex-none">
                <span className={`font-medium ${isActive ? "text-foreground" : isDone ? "text-foreground" : "text-text-muted"}`}>
                  {stepNum}. {label}
                </span>
                {idx < 3 && <div className="flex-1 h-px bg-border mx-2" />}
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); setStep(s => s + 1); }} className="space-y-8">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium mb-2">Title</label>
              <input id="title" required type="text" value={form.title} onChange={(e) => updateField("title", e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label htmlFor="desc" className="block text-sm font-medium mb-2">Description</label>
              <textarea id="desc" required rows={5} value={form.description} onChange={(e) => updateField("description", e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categories.map((cat) => (
                  <button key={cat.id} type="button" onClick={() => updateField("categorySlug", cat.slug)} className={`px-4 py-3 rounded-md text-sm border text-left transition-colors ${form.categorySlug === cat.slug ? "border-primary bg-surface font-medium" : "border-border hover:border-text-muted"}`}>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Condition</label>
              <div className="grid grid-cols-2 gap-3">
                {conditions.map((cond) => (
                  <button key={cond} type="button" onClick={() => updateField("condition", cond)} className={`px-4 py-3 rounded-md text-sm border text-left transition-colors ${form.condition === cond ? "border-primary bg-surface font-medium" : "border-border hover:border-text-muted"}`}>
                    {getConditionLabel(cond)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium mb-2">Location</label>
              <input id="location" required type="text" value={form.location} onChange={(e) => updateField("location", e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium mb-2">Starting Price (ETB)</label>
              <input id="price" required type="number" min="1" value={form.startingPrice} onChange={(e) => updateField("startingPrice", e.target.value)} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Duration</label>
              <div className="flex flex-wrap gap-3">
                {durations.map((d) => (
                  <button key={d.value} type="button" onClick={() => updateField("duration", d.value)} className={`px-4 py-2 rounded-md text-sm border transition-colors ${form.duration === d.value ? "border-primary bg-surface font-medium" : "border-border hover:border-text-muted"}`}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Review</h2>
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 border border-border rounded-md p-6 bg-surface">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-text-muted">Title</dt>
                <dd className="mt-1 text-sm text-foreground">{form.title}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-text-muted">Category</dt>
                <dd className="mt-1 text-sm text-foreground">{categories.find(c => c.slug === form.categorySlug)?.name}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-text-muted">Starting Price</dt>
                <dd className="mt-1 text-sm text-foreground">ETB {Number(form.startingPrice).toLocaleString()}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-text-muted">Duration</dt>
                <dd className="mt-1 text-sm text-foreground">{form.duration} days</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-text-muted">Description</dt>
                <dd className="mt-1 text-sm text-foreground">{form.description}</dd>
              </div>
            </dl>
          </div>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-border">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-2.5 text-sm font-medium border border-border rounded-md hover:bg-surface transition-colors">
              Back
            </button>
          ) : <div />}
          <button type="submit" disabled={!canProceed()} className="px-6 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
            {step === 4 ? "Publish Listing" : "Continue"}
          </button>
        </div>
      </form>
    </div>
  );
}
