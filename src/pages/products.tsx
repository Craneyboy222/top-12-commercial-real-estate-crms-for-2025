import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCRMs, selectCRMs, selectLoading, selectError } from '../store/crmsSlice';
import CRMList from '../components/CRMList';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const ProductsPage: React.FC = () => {
  const dispatch = useDispatch();
  const crms = useSelector(selectCRMs);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchCRMs());
  }, [dispatch]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">CRM Products</h1>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}
      <CRMList crms={crms} />
    </div>
  );
};

export default ProductsPage;