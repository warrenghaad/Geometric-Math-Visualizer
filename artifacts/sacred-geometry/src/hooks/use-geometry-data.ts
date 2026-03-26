import { useState, useEffect } from 'react';
import { traditions, patterns, type Tradition, type Pattern } from '@/lib/data';

// Simulating API hooks for a fully client-side app
// This follows the architectural pattern requested while working without a backend

export function useTraditions() {
  const [data, setData] = useState<Tradition[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      setData(traditions);
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return { data, isLoading };
}

export function useTradition(id: string) {
  const [data, setData] = useState<Tradition | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = traditions.find(t => t.id === id) || null;
      setData(found);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  return { data, isLoading };
}

export function usePatternsByTradition(traditionId: string) {
  const [data, setData] = useState<Pattern[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = patterns.filter(p => p.traditionId === traditionId);
      setData(found);
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [traditionId]);

  return { data, isLoading };
}

export function usePattern(id: string) {
  const [data, setData] = useState<Pattern | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = patterns.find(p => p.id === id) || null;
      setData(found);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [id]);

  return { data, isLoading };
}
