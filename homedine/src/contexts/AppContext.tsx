import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, CartItem, Order, OrderStatus, Customer, 
  Coupon, MarketingCampaign, InventoryAdjustment, SystemNotification, UserRole, UserProfile, Review 
} from '../types';
import { 
  INITIAL_PRODUCTS, INITIAL_COUPONS, INITIAL_CUSTOMERS, 
  INITIAL_CAMPAIGNS, INITIAL_ORDERS, INITIAL_ADJUSTMENTS, INITIAL_NOTIFICATIONS 
} from '../data';

interface AppContextProps {
  products: Product[];
  coupons: Coupon[];
  customers: Customer[];
  campaigns: MarketingCampaign[];
  orders: Order[];
  adjustments: InventoryAdjustment[];
  notifications: SystemNotification[];
  currentRole: UserRole;
  cart: CartItem[];
  wishlist: string[]; // list of product IDs
  
  // Role switcher
  setRole: (role: UserRole) => void;
  
  // Cart operations
  addToCart: (product: Product, quantity: number, color?: string) => void;
  removeFromCart: (productId: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  
  // Wishlist
  toggleWishlist: (productId: string) => void;
  
  // Product management (CRUD)
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviews'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Inventory operations
  adjustStock: (productId: string, quantityChange: number, type: InventoryAdjustment['adjustmentType'], warehouse: string, reason: string, operator: string) => void;
  
  // Order operations
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'history'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  
  // Coupon operations
  addCoupon: (coupon: Omit<Coupon, 'id' | 'usageCount'>) => void;
  toggleCouponActive: (couponId: string) => void;
  
  // Marketing Campaigns
  addCampaign: (campaign: Omit<MarketingCampaign, 'id' | 'revenueGenerated' | 'ctr' | 'leadsCount'>) => void;
  updateCampaignStatus: (campaignId: string, status: MarketingCampaign['status']) => void;
  
  // Customers Notes/Segment CRUD
  updateCustomerNotes: (customerId: string, notes: string) => void;
  
  // Notification actions
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  
  // Search state helper
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  // Active custom toast
  triggerToast: (title: string, description: string, type?: 'success' | 'info' | 'warning') => void;
  toast: { title: string; description: string; type: 'success' | 'info' | 'warning' } | null;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from local storage or fall back to default seeds
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('homedine_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('homedine_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('homedine_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>(() => {
    const saved = localStorage.getItem('homedine_campaigns');
    return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('homedine_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [adjustments, setAdjustments] = useState<InventoryAdjustment[]>(() => {
    const saved = localStorage.getItem('homedine_adjustments');
    return saved ? JSON.parse(saved) : INITIAL_ADJUSTMENTS;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem('homedine_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('homedine_selected_role');
    return (saved as UserRole) || 'Customer';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('homedine_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('homedine_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState<{ title: string; description: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Sync state mutations to local storage
  useEffect(() => {
    localStorage.setItem('homedine_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('homedine_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('homedine_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('homedine_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem('homedine_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('homedine_adjustments', JSON.stringify(adjustments));
  }, [adjustments]);

  useEffect(() => {
    localStorage.setItem('homedine_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('homedine_selected_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('homedine_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('homedine_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast notifier
  const triggerToast = (title: string, description: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ title, description, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    triggerToast('Role Switched Successfully', `Now browsing elements with ${role} access permissions.`, 'info');
  };

  // Cart operations
  const addToCart = (product: Product, quantity: number, color?: string) => {
    const selectedColor = color || (product.colors && product.colors[0]) || '#ffffff';
    setCart((prev) => {
      const matchIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );

      if (matchIndex > -1) {
        const nextCart = [...prev];
        nextCart[matchIndex] = {
          ...nextCart[matchIndex],
          quantity: nextCart[matchIndex].quantity + quantity
        };
        return nextCart;
      } else {
        return [...prev, { product, quantity, selectedColor }];
      }
    });
    triggerToast('Added to Cart', `"${product.name}" was added to your shopping bag.`, 'success');
  };

  const removeFromCart = (productId: string, color?: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedColor === color)));
    triggerToast('Removed from Cart', 'The item was removed from your shopping bag.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  // Wishlist operations
  const toggleWishlist = (productId: string) => {
    const isFav = wishlist.includes(productId);
    const prod = products.find((p) => p.id === productId);
    if (isFav) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      triggerToast('Removed from Wishlist', `"${prod?.name || 'Product'}" was removed.`, 'info');
    } else {
      setWishlist((prev) => [...prev, productId]);
      triggerToast('Saved to Wishlist', `"${prod?.name || 'Product'}" is secure in your favorites.`, 'success');
    }
  };

  // Product CRUD
  const addProduct = (productDetails: Omit<Product, 'id' | 'rating' | 'reviews'>) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: Product = {
      ...productDetails,
      id: newId,
      rating: 5.0,
      reviews: []
    };
    setProducts((prev) => [newProduct, ...prev]);
    
    // Add restock logged automatic entry
    adjustStock(
      newId,
      productDetails.stock,
      'Restock',
      'Main Hub Depot',
      'Initial stock allocation during product creation.',
      'System Admin'
    );
    
    triggerToast('Product Recorded', `"${newProduct.name}" registered in global catalogue.`, 'success');
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    triggerToast('Catalog Updated', `Product alterations were persisted.`, 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    triggerToast('Item Deleted', 'Product has been purged from catalog listing.', 'warning');
  };

  // Inventory Adjustments & Stock management
  const adjustStock = (
    productId: string, 
    quantityChange: number, 
    type: InventoryAdjustment['adjustmentType'], 
    warehouse: string, 
    reason: string, 
    operator: string
  ) => {
    // 1. Update product stock level
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newStock = Math.max(0, p.stock + quantityChange);
          
          // Trigger automated alert of low stock limits
          if (newStock <= 10 && p.stock > 10) {
            const newNotif: SystemNotification = {
              id: `notif-${Date.now()}`,
              title: 'Low Stock Alert',
              description: `"${p.name}" has reached a low storage capacity of ${newStock} units.`,
              type: 'inventory',
              isRead: false,
              timestamp: new Date().toISOString()
            };
            setNotifications((prevNotifs) => [newNotif, ...prevNotifs]);
          }
          
          return { ...p, stock: newStock };
        }
        return p;
      })
    );

    // 2. Log adjustment details
    const targetProd = products.find((p) => p.id === productId);
    const newAdjustment: InventoryAdjustment = {
      id: `adj-${Date.now()}`,
      productId,
      productName: targetProd?.name || 'Unknown Product',
      sku: targetProd?.sku || 'N/A',
      adjustmentType: type,
      quantityChange,
      warehouse,
      reason,
      date: new Date().toISOString().split('T')[0],
      operator
    };
    setAdjustments((prev) => [newAdjustment, ...prev]);
  };

  // Orders Placement & Status Cycle
  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'history'>) => {
    const newOrderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      ...orderData,
      id: newOrderId,
      createdAt: new Date().toISOString(),
      history: [
        { 
          status: 'Pending', 
          timestamp: new Date().toISOString(), 
          note: 'Order initiated with success checkout authorization.' 
        }
      ]
    };

    // Deduct stock levels for purchased items
    orderData.items.forEach((item) => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id === item.product.id) {
            return { ...p, stock: Math.max(0, p.stock - item.quantity) };
          }
          return p;
        })
      );

      // Record adjustment entry
      const adj: InventoryAdjustment = {
        id: `adj-order-${Date.now()}-${item.product.id}`,
        productId: item.product.id,
        productName: item.product.name,
        sku: item.product.sku,
        adjustmentType: 'Promo Use',
        quantityChange: -item.quantity,
        warehouse: 'Main Hub Depot',
        reason: `Deduction for successful order submission ${newOrderId}`,
        date: new Date().toISOString().split('T')[0],
        operator: orderData.customerName
      };
      setAdjustments((prev) => [adj, ...prev]);
    });

    // Update customers' stats
    setCustomers((prev) => {
      const exists = prev.some((c) => c.email === orderData.customerEmail);
      if (exists) {
        return prev.map((c) => {
          if (c.email === orderData.customerEmail) {
            return {
              ...c,
              totalOrders: c.totalOrders + 1,
              totalSpent: Number((c.totalSpent + orderData.total).toFixed(2)),
              loyaltyPoints: c.loyaltyPoints + Math.floor(orderData.total * 0.1) // 10% points cashback
            };
          }
          return c;
        });
      } else {
        // Create new client card automatically on purchase
        const newCust: Customer = {
          id: `cust-${Date.now()}`,
          name: orderData.customerName,
          email: orderData.customerEmail,
          phone: orderData.shippingAddress.phone,
          joinedDate: new Date().toISOString().split('T')[0],
          loyaltyPoints: Math.floor(orderData.total * 0.1),
          totalOrders: 1,
          totalSpent: Number(orderData.total.toFixed(2)),
          segment: 'Brand New Buyers'
        };
        return [newCust, ...prev];
      }
    });

    // Add alert notification for Admin
    const adminNotif: SystemNotification = {
      id: `notif-${Date.now()}`,
      title: 'New Store Order placed',
      description: `Order ${newOrderId} placed by ${orderData.customerName} summarizing $${orderData.total.toFixed(2)}`,
      type: 'order',
      isRead: false,
      timestamp: new Date().toISOString()
    };
    
    setNotifications((prev) => [adminNotif, ...prev]);
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    triggerToast('Order Processed!', `Your ticket is registered under ID: ${newOrderId}`, 'success');

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const updatedLogs = [
            ...o.history,
            {
              status,
              timestamp: new Date().toISOString(),
              note: note || `Order transitioned manually to status: ${status}`
            }
          ];
          
          let paymentStatus = o.paymentStatus;
          if (status === 'Refunded') {
            paymentStatus = 'Refunded';
          } else if (status === 'Paid') {
            paymentStatus = 'Paid';
          }
          
          return {
            ...o,
            status,
            paymentStatus,
            history: updatedLogs
          };
        }
        return o;
      })
    );
    triggerToast('Order Updated', `Order ${orderId} changed to "${status}"`, 'success');
  };

  // Coupons
  const addCoupon = (newC: Omit<Coupon, 'id' | 'usageCount'>) => {
    const coupon: Coupon = {
      ...newC,
      id: `coupon-${Date.now()}`,
      usageCount: 0
    };
    setCoupons((prev) => [coupon, ...prev]);
    triggerToast('Coupon Issued', `Active promo code "${newC.code}" is ready for use.`, 'success');
  };

  const toggleCouponActive = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    triggerToast('Promo Adjusted', 'The coupon validity toggled successfully.', 'info');
  };

  // Marketing
  const addCampaign = (campData: Omit<MarketingCampaign, 'id' | 'revenueGenerated' | 'ctr' | 'leadsCount'>) => {
    const cap: MarketingCampaign = {
      ...campData,
      id: `camp-${Date.now()}`,
      revenueGenerated: 0,
      ctr: 0.00,
      leadsCount: 0
    };
    setCampaigns((prev) => [cap, ...prev]);
    triggerToast('Campaign Scheduled', `"${campData.name}" has been registered.`, 'success');
  };

  const updateCampaignStatus = (id: string, status: MarketingCampaign['status']) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    triggerToast('Campaign Modified', `Campaign queue set to ${status}.`, 'info');
  };

  // CRMs Customer Adjustments
  const updateCustomerNotes = (id: string, notes: string) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, internalNotes: notes } : c))
    );
    triggerToast('CRM Saved', 'Notes updated successfully on active client card.', 'success');
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const clearAllNotifications = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    triggerToast('Cleared', 'All system messages marked as parsed.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        products,
        coupons,
        customers,
        campaigns,
        orders,
        adjustments,
        notifications,
        currentRole,
        cart,
        wishlist,
        setRole,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        createOrder,
        updateOrderStatus,
        addCoupon,
        toggleCouponActive,
        addCampaign,
        updateCampaignStatus,
        updateCustomerNotes,
        markNotificationRead,
        clearAllNotifications,
        searchTerm,
        setSearchTerm,
        triggerToast,
        toast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be parsed within an AppProvider context hierarchy.');
  }
  return context;
};
