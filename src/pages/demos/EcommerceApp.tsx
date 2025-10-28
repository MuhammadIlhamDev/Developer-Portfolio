import React, { useState, useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface EcommerceAppProps {
  onBack: () => void;
}

interface Product {
  id: number;
  img: string;
  titleKey: 'ecomP1Title' | 'ecomP2Title' | 'ecomP3Title' | 'ecomP4Title' | 'ecomP5Title' | 'ecomP6Title';
  descKey: 'ecomP1Desc' | 'ecomP2Desc' | 'ecomP3Desc' | 'ecomP4Desc' | 'ecomP5Desc' | 'ecomP6Desc';
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

const productsData: Product[] = [
  { id: 1, img: "https://picsum.photos/seed/product1/600/400", titleKey: "ecomP1Title", descKey: "ecomP1Desc", price: 49.99 },
  { id: 2, img: "https://picsum.photos/seed/product2/600/400", titleKey: "ecomP2Title", descKey: "ecomP2Desc", price: 79.99 },
  { id: 3, img: "https://picsum.photos/seed/product3/600/400", titleKey: "ecomP3Title", descKey: "ecomP3Desc", price: 199.99 },
  { id: 4, img: "https://picsum.photos/seed/product4/600/400", titleKey: "ecomP4Title", descKey: "ecomP4Desc", price: 120.50 },
  { id: 5, img: "https://picsum.photos/seed/product5/600/400", titleKey: "ecomP5Title", descKey: "ecomP5Desc", price: 89.99 },
  { id: 6, img: "https://picsum.photos/seed/product6/600/400", titleKey: "ecomP6Title", descKey: "ecomP6Desc", price: 65.00 },
];

type View = 'shop' | 'about' | 'cart';

const EcommerceApp: React.FC<EcommerceAppProps> = ({ onBack }) => {
  const [view, setView] = useState<View>('shop');
  const [cart, setCart] = useState<CartItem[]>([]);
  const t = useTranslation();

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: number, amount: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + amount;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };
  
  const totalCartItems = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const cartTotalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);


  const renderContent = () => {
    switch (view) {
      case 'cart':
        return (
          <div className="py-12">
            <h1 className="text-3xl font-bold text-center mb-10 text-slate-100">{t('ecomCartTitle')}</h1>
            {cart.length === 0 ? (
              <p className="text-center text-slate-400">{t('ecomCartEmpty')}</p>
            ) : (
              <div className="max-w-4xl mx-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg mb-4">
                    <div className="flex items-center gap-4">
                      <img src={item.img} alt={t(item.titleKey)} loading="lazy" className="w-20 h-20 object-cover rounded-md"/>
                      <div>
                        <h2 className="text-lg font-semibold">{t(item.titleKey)}</h2>
                        <p className="text-cyan-400">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => handleUpdateQuantity(item.id, -1)} className="px-2 py-1 bg-slate-700 rounded">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleUpdateQuantity(item.id, 1)} className="px-2 py-1 bg-slate-700 rounded">+</button>
                    </div>
                    <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="mt-8 text-right">
                    <h2 className="text-2xl font-bold">{t('ecomCartTotal')}: <span className="text-cyan-400">${cartTotalPrice.toFixed(2)}</span></h2>
                    <button className="mt-4 bg-cyan-400 text-slate-900 font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors">
                      {t('ecomCheckout')}
                    </button>
                </div>
              </div>
            )}
          </div>
        );
      case 'about':
        return (
          <div className="py-12 text-center max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{t('ecomAboutTitle')}</h1>
            <p className="text-slate-400 leading-relaxed">
              {t('ecomAboutText')}
            </p>
          </div>
        );
      case 'shop':
      default:
        return (
          <div className="py-12">
            <h1 className="text-3xl font-bold text-center mb-10 text-slate-100">{t('ecomShopTitle')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {productsData.map(p => (
                <div key={p.id} className="bg-slate-800 rounded-lg shadow-lg overflow-hidden group flex flex-col">
                    <img src={p.img} alt={t(p.titleKey)} loading="lazy" className="w-full h-64 object-cover group-hover:opacity-80 transition-opacity"/>
                    <div className="p-6 flex flex-col flex-grow">
                        <h2 className="text-xl font-semibold text-slate-100 mb-2">{t(p.titleKey)}</h2>
                        <p className="text-slate-400 mb-4 flex-grow">{t(p.descKey)}</p>
                        <div className="flex justify-between items-center mt-auto">
                            <span className="text-2xl font-bold text-cyan-400">${p.price.toFixed(2)}</span>
                            <button onClick={() => handleAddToCart(p)} className="bg-cyan-400 text-slate-900 font-semibold px-4 py-2 rounded-lg hover:bg-cyan-300 transition-colors">{t('ecomAddToCart')}</button>
                        </div>
                    </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <header className="bg-slate-800 shadow-md sticky top-0 z-10">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
              <button onClick={() => setView('shop')} className="text-2xl font-bold text-cyan-400">StyleShop</button>
              <div className="flex items-center space-x-6">
                  <button onClick={() => setView('shop')} className="text-slate-300 hover:text-cyan-400">{t('ecomNavShop')}</button>
                  <button onClick={() => setView('about')} className="text-slate-300 hover:text-cyan-400">{t('ecomNavAbout')}</button>
                  <button onClick={() => setView('cart')} className="relative text-slate-300 hover:text-cyan-400">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      {totalCartItems > 0 && (
                        <span className="absolute -top-2 -right-3 bg-cyan-500 text-xs text-white rounded-full h-5 w-5 flex items-center justify-center">
                          {totalCartItems}
                        </span>
                      )}
                  </button>
              </div>
          </nav>
      </header>

      <main className="container mx-auto px-6">
          {renderContent()}
      </main>
      
      <footer className="text-center mt-12 py-6 text-slate-500 border-t border-slate-800">
          <button onClick={onBack} className="hover:text-cyan-400">&larr; {t('backToPortfolio')}</button>
      </footer>
    </div>
  );
};

export default EcommerceApp;
