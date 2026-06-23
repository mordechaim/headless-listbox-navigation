'use client';

import Link from 'next/link';
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import { useState } from 'react';

/** Add your relevant code here for the issue to reproduce */
export default function Home() {
  const [value, setValue] = useState(1);

  return (
    <div
      style={{
        display: 'flex',
        gap: 25,
        alignItems: 'start',
      }}
    >
      <Link href='/a'>/a</Link>

      <Listbox as='div' value={value} onChange={setValue}>
        <ListboxButton>Value: {value}</ListboxButton>
        <ListboxOptions
          anchor={{ gap: 4, to: 'bottom' }}
          style={{
            border: 'solid #aaaaaa 1px',
            background: '#eeeeee',
            width: 'var(--button-width)',
          }}
        >
          <ListboxOption value={1}>1</ListboxOption>
          <ListboxOption value={2}>2</ListboxOption>
          <ListboxOption value={3}>3</ListboxOption>
          <ListboxOption value={4}>4</ListboxOption>
        </ListboxOptions>
      </Listbox>
    </div>
  );
}
