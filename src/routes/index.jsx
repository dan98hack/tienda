import { createBrowserRouter, Outlet } from 'react-router-dom';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import App from '../App';
import ContactForm from '../components/ContactForm';
import ProductsList from '../components/ProductsList';
import LoadingOffers from '../components/LoadingOffers';

const MainLayout = () => (
  <>
    <Nav />
    <Outlet />
    <Footer />
  </>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <App /> },
      { path: '/productos', element: <ProductsList /> },
      { path: '/contacto', element: <ContactForm /> },
      { path: '/ofertas', element: <LoadingOffers /> },
    ],
  },
]);