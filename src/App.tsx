import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/Home/HomePage';
import { CollectionsPage } from './pages/Collections/CollectionsPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { CartPage } from './pages/Cart/CartPage';
import { CheckoutPage } from './pages/Checkout/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmation/OrderConfirmationPage';
import { WarrantyPage } from './pages/Warranty/WarrantyPage';
import { InquiryPage } from './pages/Inquiry/InquiryPage';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { FAQPage } from './pages/FAQ/FAQPage';
import { WishlistPage } from './pages/Wishlist/WishlistPage';
import { SearchPage } from './pages/Search/SearchPage';
import { PolicyPage } from './pages/Legal/PolicyPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            <Route path="/warranty" element={<WarrantyPage />} />
            <Route path="/inquiry" element={<InquiryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/privacy-policy" element={<PolicyPage policyKey="privacy" />} />
            <Route path="/terms" element={<PolicyPage policyKey="terms" />} />
            <Route path="/shipping-policy" element={<PolicyPage policyKey="shipping" />} />
            <Route path="/returns-policy" element={<PolicyPage policyKey="returns" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
