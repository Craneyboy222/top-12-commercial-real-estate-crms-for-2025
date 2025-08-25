import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchCRMDetail, selectCRMDetail, selectLoading, selectError } from '../store/crmsSlice';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import CRMDetail from '../components/CRMDetail';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const crmDetail = useSelector(selectCRMDetail);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    if (id) {
      dispatch(fetchCRMDetail(id));
    }
  }, [dispatch, id]);

  return (
    <div className="container mx-auto p-4">
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} />}
      {crmDetail && <CRMDetail crm={crmDetail} />}
    </div>
  );
};

export default ProductDetailPage;