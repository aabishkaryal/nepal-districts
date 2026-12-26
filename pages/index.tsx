import Head from 'next/head';
import { FormEvent, useEffect, useRef, useState } from 'react';

import DistrictData from '../data/districts.json';

import DistrictMap from '../components/DistrictMap';
import ProgressText from '../components/ProgressText';
import { findDistricts } from '../lib/findDistricts';

export default function Home() {
  const [visibleDistrictIndices, setVisibleDistrictIndices] = useState<
    number[]
  >([]);

  // Loaded after the first render so that it matches the server's HTML.
  useEffect(() => {
    const saved = localStorage.getItem('visibleDistrictIndices');
    if (saved) setVisibleDistrictIndices(JSON.parse(saved));
  }, []);

  const saveProgress = (indices: number[]) => {
    setVisibleDistrictIndices(indices);
    localStorage.setItem('visibleDistrictIndices', JSON.stringify(indices));
  };

  const [error, setError] = useState('');

  const inputElementRef = useRef<HTMLInputElement>(null);

  const addDistrict = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userInput = inputElementRef.current?.value.trim();
    if (!inputElementRef.current || !userInput) return;

    const matches = findDistricts(DistrictData, userInput);
    const newMatches = matches.filter(
      (index) => !visibleDistrictIndices.includes(index)
    );
    if (matches.length === 0) {
      setError(`No district named ${userInput}`);
    } else if (newMatches.length === 0) {
      const names = matches.map((index) => DistrictData[index].name);
      setError(`You already named ${names.join(' and ')}.`);
    } else {
      inputElementRef.current.value = '';
      saveProgress([...visibleDistrictIndices, ...newMatches]);
      setError('');
    }
  };

  const resetProgress = () => {
    if (!window.confirm('Clear all the districts you have named?')) return;
    saveProgress([]);
    setError('');
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 py-8 text-slate-800">
      <Head>
        <title>Name the districts of Nepal</title>
        <meta
          name="description"
          content="How many of Nepal's 77 districts can you name? Type a district and watch the map fill in."
        />
      </Head>

      <h1 className="px-4 text-center text-xl font-bold sm:text-2xl md:text-3xl">
        How many districts of Nepal can you name?
      </h1>

      <form
        onSubmit={addDistrict}
        className="flex w-full flex-col items-center justify-center space-y-2 px-6"
      >
        <input
          ref={inputElementRef}
          type="text"
          aria-label="District name"
          placeholder="Type a district, e.g. Kathmandu"
          autoComplete="off"
          spellCheck={false}
          className="w-full max-w-[320px] rounded-md border-2 border-orange-500 px-4 py-2 outline-none transition-all focus:ring-4 focus:ring-orange-200"
        />
        <div
          role="alert"
          className="min-h-[1.25rem] w-full text-center text-sm text-red-600"
        >
          {error}
        </div>
      </form>

      <DistrictMap
        districts={DistrictData}
        visibleDistrictIndices={visibleDistrictIndices}
      />
      <ProgressText
        districts={DistrictData}
        visibleDistrictIndices={visibleDistrictIndices}
        reset={resetProgress}
      />
    </div>
  );
}
