// ============================================
// 表格通用 Hook（分页 + 加载 + 搜索）
// ============================================
import { useState, useCallback, useEffect } from 'react';
import type { PageResult } from '@/types';

interface UseTableOptions<T, Q> {
  fetchApi: (params: Q) => Promise<{ data: PageResult<T> }>;
  defaultPageSize?: number;
  defaultQuery?: Partial<Q>;
  manual?: boolean;
}

export function useTable<T extends { id: number }, Q extends { pageNum?: number; pageSize?: number }>(
  options: UseTableOptions<T, Q>,
) {
  const { fetchApi, defaultPageSize = 10, defaultQuery = {}, manual = false } = options;

  const [dataSource, setDataSource] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [query, setQuery] = useState<Partial<Q>>(defaultQuery as Partial<Q>);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchApi({ ...query, pageNum, pageSize } as Q);
      setDataSource(res.data.list);
      setTotal(res.data.total);
    } catch {
      // 错误已在 request 拦截器中处理
    } finally {
      setLoading(false);
    }
  }, [fetchApi, query, pageNum, pageSize]);

  useEffect(() => {
    if (!manual) fetchData();
  }, [manual, fetchData]);

  const onSearch = (newQuery: Partial<Q>) => {
    setQuery(newQuery);
    setPageNum(1);
  };

  const onReset = () => {
    setQuery(defaultQuery as Partial<Q>);
    setPageNum(1);
  };

  const onPageChange = (page: number, size: number) => {
    setPageNum(page);
    setPageSize(size);
  };

  return {
    dataSource,
    total,
    loading,
    pageNum,
    pageSize,
    query,
    setQuery,
    fetchData,
    onSearch,
    onReset,
    onPageChange,
  };
}
