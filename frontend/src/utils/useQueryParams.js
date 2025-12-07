import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSalesStore from '../store/salesStore';

export const useQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const store = useSalesStore();

  // Sync URL params to store on mount
  useEffect(() => {
    const params = {
      search: searchParams.get('search') || '',
      region: searchParams.get('region') ? searchParams.get('region').split(',') : [],
      gender: searchParams.get('gender') ? searchParams.get('gender').split(',') : [],
      ageMin: searchParams.get('ageMin') || '',
      ageMax: searchParams.get('ageMax') || '',
      category: searchParams.get('category') ? searchParams.get('category').split(',') : [],
      tags: searchParams.get('tags') ? searchParams.get('tags').split(',') : [],
      paymentMethod: searchParams.get('paymentMethod') ? searchParams.get('paymentMethod').split(',') : [],
      dateFrom: searchParams.get('dateFrom') || '',
      dateTo: searchParams.get('dateTo') || '',
      sortBy: searchParams.get('sortBy') || 'date',
      sortOrder: searchParams.get('sortOrder') || 'desc',
      page: parseInt(searchParams.get('page')) || 1,
    };

    store.setSearch(params.search);
    store.setRegion(params.region);
    store.setGender(params.gender);
    store.setAgeMin(params.ageMin);
    store.setAgeMax(params.ageMax);
    store.setCategory(params.category);
    store.setTags(params.tags);
    store.setPaymentMethod(params.paymentMethod);
    store.setDateFrom(params.dateFrom);
    store.setDateTo(params.dateTo);
    store.setSortBy(params.sortBy);
    store.setSortOrder(params.sortOrder);
    store.setPage(params.page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync store to URL params
  const updateQueryParams = () => {
    const search = useSalesStore.getState().search;
    const region = useSalesStore.getState().region;
    const gender = useSalesStore.getState().gender;
    const ageMin = useSalesStore.getState().ageMin;
    const ageMax = useSalesStore.getState().ageMax;
    const category = useSalesStore.getState().category;
    const tags = useSalesStore.getState().tags;
    const paymentMethod = useSalesStore.getState().paymentMethod;
    const dateFrom = useSalesStore.getState().dateFrom;
    const dateTo = useSalesStore.getState().dateTo;
    const sortBy = useSalesStore.getState().sortBy;
    const sortOrder = useSalesStore.getState().sortOrder;
    const page = useSalesStore.getState().pagination.page;
    
    const newParams = new URLSearchParams();

    if (search) newParams.set('search', search);
    if (region.length > 0) newParams.set('region', region.join(','));
    if (gender.length > 0) newParams.set('gender', gender.join(','));
    if (ageMin) newParams.set('ageMin', ageMin);
    if (ageMax) newParams.set('ageMax', ageMax);
    if (category.length > 0) newParams.set('category', category.join(','));
    if (tags.length > 0) newParams.set('tags', tags.join(','));
    if (paymentMethod.length > 0) newParams.set('paymentMethod', paymentMethod.join(','));
    if (dateFrom) newParams.set('dateFrom', dateFrom);
    if (dateTo) newParams.set('dateTo', dateTo);
    if (sortBy !== 'date') newParams.set('sortBy', sortBy);
    if (sortOrder !== 'desc') newParams.set('sortOrder', sortOrder);
    if (page > 1) newParams.set('page', page);

    setSearchParams(newParams);
  };

  return { updateQueryParams };
};


