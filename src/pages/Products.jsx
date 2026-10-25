import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';

const Products = () => {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || 'All';

  return (
    <div className="w-full">
      <ProductGrid
        key={`${q}-${cat}`}
        initialSearch={q}
        initialCategory={cat} />
    </div>
  );
};

export default Products;