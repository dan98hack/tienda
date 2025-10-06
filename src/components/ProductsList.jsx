import { useState } from "react";
import useCartStore from "../store/cartStore";
import { BsCartPlus } from "react-icons/bs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductsList = ({ products = [] }) => {
  const { addToCart } = useCartStore();
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const paginatedProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const notifyProductAdded = (product) => {
    toast.success(`${product.title} añadido al carrito`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    notifyProductAdded(product);
  };

  return (
    <div className="container my-5 d-flex flex-column align-items-center" style={{ padding: 0 }}>
      <div className="w-100 d-flex justify-content-center">
        <div
          className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4"
          style={{ maxWidth: "1400px", width: "100%" }}
        >
          {paginatedProducts.map((product) => (
            <div className="col" key={product.id}>
              <div className="card custom-card h-100">
                <div className="position-relative">
                  <img
                    src={`/imgs-api/${product.id}.jpg`}
                    className="card-img-top"
                    alt={product.title}
                  />
                  {product.isFreeShipping && (
                    <span className="badge custom-badge position-absolute top-0 end-0">
                      {/* Envío gratis eliminado */}
                    </span>
                  )}
                </div>
                <div
                  className="card-body d-flex flex-column justify-content-end"
                  style={{ minHeight: "220px" }}
                >
                  <h5
                    className="card-title mb-4 text-center"
                    style={{
                      minHeight: "48px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {product.title}
                  </h5>
                  <div
                    className="d-flex flex-column align-items-center w-100"
                    style={{ gap: "16px" }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        background:
                          "linear-gradient(90deg, #ff9800 0%, #ffc107 100%)",
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: "1.7rem",
                        borderRadius: "12px",
                        padding: "8px 22px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                        margin: "0 auto",
                        letterSpacing: "1px",
                        border: "2px solid #ff9800",
                        minWidth: "170px",
                        textAlign: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "1rem",
                          fontWeight: "normal",
                          marginRight: "8px",
                        }}
                      >
                        Precio
                      </span>
                      {product.currencyFormat}
                      {product.price}
                    </span>
                    <button
                      className="w-100"
                      style={{
                        background:
                          "linear-gradient(90deg, #ff5722 0%, #ff9800 100%)",
                        color: "#fff",
                        fontWeight: "bold",
                        fontSize: "1.3rem",
                        borderRadius: "12px",
                        padding: "12px 0",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
                        border: "none",
                        letterSpacing: "1px",
                        transition: "transform 0.1s",
                        cursor: "pointer",
                        minWidth: "170px",
                        textAlign: "center",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.04)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                      onClick={() => handleAddToCart(product)}
                    >
                      <span
                        style={{
                          fontSize: "1.1rem",
                          verticalAlign: "middle",
                        }}
                      >
                        🛒 Agregar al carrito
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Paginación */}
      {totalPages > 1 && (
        <nav className="d-flex justify-content-center mt-4">
          <ul className="pagination">
            <li
              className={`page-item${currentPage === 1 ? " disabled" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                «
              </button>
            </li>
            {[...Array(totalPages)].map((_, idx) => (
              <li
                key={idx + 1}
                className={`page-item${currentPage === idx + 1 ? " active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(idx + 1)}
                >
                  {idx + 1}
                </button>
              </li>
            ))}
            <li
              className={`page-item${currentPage === totalPages ? " disabled" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                »
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default ProductsList;
