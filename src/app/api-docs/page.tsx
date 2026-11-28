'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Terminal } from 'lucide-react';
import { swaggerSpec } from '@/lib/swagger';

export default function SwaggerDocsPage() {
  const [activeTag, setActiveTag] = useState<string>('All');

  const tags = ['All', ...swaggerSpec.tags.map((t) => t.name)];

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans">
      {/* Top Navbar */}
      <header className="border-b border-neutral-800 bg-neutral-950 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Website
          </Link>
          <span className="text-neutral-700">|</span>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <h1 className="font-bold text-sm tracking-wide text-white">
              LOHWS REST API Specification (OpenAPI 3.0)
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/api/doc"
            target="_blank"
            rel="noreferrer"
            className="text-xs px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono transition"
          >
            Raw swagger.json
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Info Card */}
        <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
            <ShieldCheck className="w-4 h-4" /> Production Swagger Docs
          </div>
          <h2 className="text-2xl font-bold text-white font-heading">
            Light of Human Welfare Society API
          </h2>
          <p className="text-sm text-neutral-400 leading-relaxed max-w-3xl">
            {swaggerSpec.info.description}
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400 pt-2">
            <span>Base URL: <code className="text-orange-400">http://localhost:3000/api</code></span>
            <span>Auth Scheme: <code className="text-teal-400">Bearer &lt;JWT_TOKEN&gt;</code></span>
            <span>Format: <code className="text-amber-400">application/json</code></span>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap gap-2 text-xs">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 rounded-lg transition font-medium ${
                activeTag === tag
                  ? 'bg-orange-600 text-white'
                  : 'bg-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Endpoints List */}
        <div className="space-y-4">
          {Object.entries(swaggerSpec.paths).map(([path, methods]) => {
            return Object.entries(methods).map(([method, def]: [string, any]) => {
              if (activeTag !== 'All' && !def.tags.includes(activeTag)) {
                return null;
              }

              const isPost = method.toLowerCase() === 'post';
              const isGet = method.toLowerCase() === 'get';
              const isPatch = method.toLowerCase() === 'patch';

              return (
                <div
                  key={`${method}-${path}`}
                  className="rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden"
                >
                  <div className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-md font-mono ${
                          isPost
                            ? 'bg-green-950 text-green-400 border border-green-800'
                            : isGet
                            ? 'bg-blue-950 text-blue-400 border border-blue-800'
                            : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}
                      >
                        {method}
                      </span>
                      <code className="text-sm font-bold text-white font-mono">{path}</code>
                    </div>
                    <span className="text-xs text-neutral-400 font-medium">{def.summary}</span>
                  </div>

                  {/* Body Preview */}
                  {def.requestBody && (
                    <div className="bg-neutral-900/60 p-4 border-t border-neutral-800 text-xs space-y-2">
                      <span className="text-neutral-400 font-semibold block">Request Body Payload:</span>
                      <pre className="p-3 bg-neutral-950 rounded-lg text-neutral-300 font-mono text-[11px] overflow-x-auto border border-neutral-850">
                        {JSON.stringify(def.requestBody.content['application/json'].schema, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              );
            });
          })}
        </div>
      </div>
    </div>
  );
}
