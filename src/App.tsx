import './App.css'
import { useRoute } from './hooks/useRoute'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { ProductListingPage } from './pages/ProductListingPage'

function App() {
  const { path, navigate } = useRoute()
  const productMatch = path.match(/^\/product\/(\d+)$/)

  return (
    <main className="app-shell">
      {productMatch ? (
        <ProductDetailPage productId={Number(productMatch[1])} onBack={() => navigate('/')} />
      ) : (
        <ProductListingPage onOpenProduct={(id) => navigate(`/product/${id}`)} />
      )}
    </main>
  )
}

export default App
