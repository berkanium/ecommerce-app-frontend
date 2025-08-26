import { createRouter, createWebHistory } from "vue-router";

/**
 * Vue Router yapılandırması
 * Sayfa yönlendirme ve route tanımları
 */

const Home = () => import("../views/Home.vue");
const Products = () => import("../views/Products.vue");
const Cart = () => import("../views/Cart.vue");
const Login = () => import("../views/Login.vue");
const Register = () => import("../views/Register.vue");
const Profile = () => import("../views/Profile.vue");
const Orders = () => import("../views/Orders.vue");
const OrderDetail = () => import("../views/OrderDetail.vue");
const NotFound = () => import("../views/NotFound.vue");
const Checkout = () => import("../views/Checkout.vue");
/* const ProductDetail = () => import("../views/ProductDetail.vue"); */

// Admin pages
const AdminDashboard = () => import("../views/admin/Dashboard.vue");
const AdminProducts = () => import("../views/admin/Products.vue");
const AdminOrders = () => import("../views/admin/Orders.vue");

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: {
      title: "Ana Sayfa",
      description: "En iyi ürünleri keşfedin",
    },
  },
  {
    path: "/home",
    name: "HomeAlt",
    component: Home,
    meta: {
      title: "Ana Sayfa",
      description: "En iyi ürünleri keşfedin",
    },
  },
  {
    path: "/products",
    name: "Products",
    component: Products,
    meta: {
      title: "Ürünler",
      description: "Tüm ürünleri inceleyin",
    },
  },
  {
    path: "/products/:id",
    name: "ProductDetail",
    component: ProductDetail,
    meta: {
      title: "Ürün Detayı",
      description: "Ürün detaylarını inceleyin",
    },
    props: true,
  },  
  {
    path: "/cart",
    name: "Cart",
    component: Cart,
    meta: {
      title: "Sepetim",
      description: "Sepetinizdeki ürünleri görüntüleyin",
    },
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: Checkout,
    meta: {
      title: "Ödeme",
      description: "Siparişinizi tamamlayın",
      requiresAuth: true,
    },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: {
      title: "Giriş Yap",
      description: "Hesabınıza giriş yapın",
      requiresGuest: true,
    },
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
    meta: {
      title: "Kayıt Ol",
      description: "Yeni hesap oluşturun",
      requiresGuest: true,
    },
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: {
      title: "Profilim",
      description: "Profil bilgilerinizi yönetin",
      requiresAuth: true,
    },
  },
  {
    path: "/orders",
    name: "Orders",
    component: Orders,
    meta: {
      title: "Siparişlerim",
      description: "Siparişlerinizi görüntüleyin",
      requiresAuth: true,
    },
  },
  {
    path: "/orders/:id",
    name: "OrderDetail",
    component: OrderDetail,
    meta: {
      title: "Sipariş Detayı",
      description: "Sipariş detaylarını görüntüleyin",
      requiresAuth: true,
    },
    props: true,
  },

  // Admin routes
  {
    path: "/admin",
    name: "AdminDashboard",
    component: AdminDashboard,
    meta: {
      title: "Admin Paneli",
      description: "Yönetim paneli",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/products",
    name: "AdminProducts",
    component: AdminProducts,
    meta: {
      title: "Ürün Yönetimi",
      description: "Ürünleri yönetin",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/admin/orders",
    name: "AdminOrders",
    component: AdminOrders,
    meta: {
      title: "Sipariş Yönetimi",
      description: "Siparişleri yönetin",
      requiresAuth: true,
      requiresAdmin: true,
    },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
    meta: {
      title: "Sayfa Bulunamadı",
      description: "Aradığınız sayfa bulunamadı",
    },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    } else {
      return { top: 0 };
    }
  },
});

export default router;
