import Header from "./components/Header";
import Guitar from "./components/Guitar";
import useCarrito from "./hooks/useCarrito";
function App() {
  const {
    data,
    carrito,
    addToCart,
    removeFromCart,
    aumentarCantidad,
    restarCantidad,
    vaciarCarrito,
    isEmpty,
    carritoTotal,
    Toaster,
  } = useCarrito();
  //No se usa useCarrito en otro componente aparte porque si es asi lo tomaria como un nuevo state que es carrito

  return (
    <>
      <Header
        carrito={carrito}
        removeFromCart={removeFromCart}
        aumentarCantidad={aumentarCantidad}
        restarCantidad={restarCantidad}
        vaciarCarrito={vaciarCarrito}
        isEmpty={isEmpty}
        carritoTotal={carritoTotal}
      />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              guitar={guitar}
              key={`guitar-${guitar.id}`}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>

      <Toaster position="top-right" richColors closeButton />
    </>
  );
}

export default App;
