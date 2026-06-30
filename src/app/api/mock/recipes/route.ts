import { NextResponse } from 'next/server';

import { RecipeLists, RecipeType } from '@/app/api/data/recipes';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const pageSize = +(searchParams.get('per_page') || 10);
  const pageNumber = +(searchParams.get('page') || 1);
  const sort = searchParams.get('sort') || ('id' as keyof RecipeType);
  const order = searchParams.get('order') || ('asc' as 'asc' | 'desc');
  const search = searchParams.get('search') || '';

  let data: RecipeType[] = RecipeLists;

  data = search
    ? data.filter(
        (recipe) =>
          recipe.name.toUpperCase().indexOf(search.toUpperCase()) > -1,
      )
    : data;

  data = sort
    ? order === 'asc'
      ? data.sort((a, b) =>
          a[sort as keyof RecipeType] > b[sort as keyof RecipeType] ? 1 : -1,
        )
      : data.sort((a, b) =>
          a[sort as keyof RecipeType] > b[sort as keyof RecipeType] ? -1 : 1,
        )
    : data;

  const lastPage = Math.ceil(data.length / pageSize);

  data =
    pageSize && pageNumber
      ? data.slice((pageNumber - 1) * pageSize, pageNumber * pageSize)
      : data;

  return NextResponse.json(
    {
      status: true,
      message: 'Succesfully get recipe lists',
      data: data,
      meta: {
        page: pageNumber,
        max_page: lastPage,
        per_page: pageSize,
        count: RecipeLists.length,
      },
    },
    {
      status: 202,
    },
  );
}
