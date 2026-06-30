'use client';

import * as React from 'react';

import Typography from '@/components/Typography';
import { dataColor } from '@/lib/contents/sandbox/color';
import { cn } from '@/lib/utils';

export default function Color() {
  return (
    <section className='flex flex-col bg-slate-200 p-8'>
      <Typography
        as='h5'
        variant='h1'
        weight='medium'
        className='mb-6 text-center'
      >
        Colors of ITS EXPO 2024
      </Typography>
      {Object.keys(dataColor).map((colorName) => (
        <ColorPalette key={colorName} palette={colorName}></ColorPalette>
      ))}
    </section>
  );
}

interface Color {
  name: string;
  hex: string;
}

function ColorPalette({ palette }: { palette: string }) {
  const [currentColor, setCurrentColor] = React.useState<Color | null>(null);
  const handleMouseEnter = (color: Color) => {
    setCurrentColor(color);
  };

  const handleMouseLeave = () => {
    setCurrentColor(null);
  };

  const memoizedColorInfo = React.useMemo(() => {
    const { name = 'Hover it', hex = 'Hover it' } = currentColor || {};
    return { name, hex };
  }, [currentColor]);

  return (
    <section
      className='mx-8 mb-10 mt-8 flex flex-col'
      onMouseLeave={handleMouseLeave}
    >
      <div className='rounded-3xl border-4 border-black p-9'>
        <Typography
          as='h5'
          variant='h4'
          weight='medium'
          className={cn('pb-7 text-center text-black', 'lg:text-7xl')}
        >
          {palette}
        </Typography>
        <ul className='mb-5 flex list-none overflow-hidden rounded-3xl'>
          {dataColor[palette as keyof typeof dataColor] &&
            Object.entries(dataColor[palette as keyof typeof dataColor]).map(
              ([key, value]) => (
                <li
                  key={key}
                  className='h-40 grow transition-transform duration-300 hover:scale-x-150'
                  style={{ backgroundColor: value }}
                  onMouseEnter={() =>
                    handleMouseEnter({ name: key, hex: value })
                  }
                ></li>
              ),
            )}
        </ul>

        <div>
          <Typography
            as='h5'
            variant='h4'
            weight='medium'
            className={cn('text-main pb-2 text-center', 'lg:text-3xl')}
          >
            Color Name: {memoizedColorInfo.name}
          </Typography>
          <Typography
            as='h5'
            variant='h4'
            weight='medium'
            className={cn('text-main text-center', 'lg:text-3xl')}
          >
            Hex: {memoizedColorInfo.hex}
          </Typography>
        </div>
      </div>
    </section>
  );
}
