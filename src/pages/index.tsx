import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCRMs, selectCRMs, selectLoading, selectError } from '../store/crmsSlice';
import CRMList from '../components/CRMList';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import SearchBar from '../components/SearchBar';
import { useEffect } from 'react';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const crms = useSelector(selectCRMs);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchCRMs());
  }, [dispatch]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Top CRMs</h1>
      <SearchBar />
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}
      <CRMList crms={crms} />
    </div>
  );
};

export default HomePage;