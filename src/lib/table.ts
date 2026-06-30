import queryString, { StringifyOptions } from 'query-string';

import { ServerTableState } from '@/components/table/ServerTable';

type BuildPaginationTableParam = {
  /** API Base URL, with / on the front */
  baseUrl: string;
  tableState: ServerTableState;
  /** Parameter addition
   * @example include: ['user', 'officer']
   */
  additionalParam?: Record<string, unknown>;
  options?: StringifyOptions;
};
type BuildPaginationTableURL = (props: BuildPaginationTableParam) => string;

/**
 * Build a paginated table URL
 * @param baseUrl API Base URL, with / on the front
 * @param tableState Table state
 * @param additionalParam Additional parameter
 * @param options Query string options
 * @returns URL
 */

export const buildPaginatedTableURL: BuildPaginationTableURL = ({
  baseUrl,
  tableState,
  additionalParam,
  options,
}) =>
  queryString.stringifyUrl(
    {
      url: baseUrl,
      query: {
        per_page: tableState.pagination.pageSize,
        page: tableState.pagination.pageIndex + 1,
        search: tableState.globalFilter,
        sort: tableState.sorting.length > 0 ? tableState.sorting[0].id : '',
        order:
          tableState.sorting.length > 0
            ? tableState.sorting[0].desc
              ? 'desc'
              : 'asc'
            : '',
        ...additionalParam,
      },
    },
    {
      arrayFormat: 'comma',
      skipEmptyString: true,
      ...options,
    },
  );
