//El uso de state es asincrono, lo que esta en la funcion que modifica los valores de los state se ejecuta unos ms despues si se manda a llamar otra funcion dentro de esa misma
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import { db } from "./data/db";
import { toast, Toaster } from "sonner";
function App() {
  
  //funcion para obtener los productos del localStorage y pasarlos al state inicial
  const initialCarrito = () => {
    const localStorageCarrito = localStorage.getItem("carrito");
    //Se uso JSON.parse para convertirlo a object ya que en localstorage solo se pueden almacenar cosas en string
    return localStorageCarrito ? JSON.parse(localStorageCarrito) : [];
  };
  
  const [data, setData] = useState(db);
  const [carrito, setCarrito] = useState(initialCarrito);
  //En esta ocasion usamos useEffect para hacer que se inicialice el carrito como [] y asi poder agregarlo al localstorage sin problemas
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  //Funcion para buscar el producto
  const findGuitar = (id) => carrito.find((guitar) => guitar.id === id);

  function addToCart(item) {
    //Verificar si ya existe en el carrito y tomar su index
    const guitarExist = carrito.findIndex((guitar) => guitar.id === item.id);

    if (guitarExist >= 0) {
      const updatedCart = [...carrito];
      updatedCart[guitarExist].quantity++;
      setCarrito(updatedCart);
      return toast.success(
        `Se ha agregado otra guitarra ${item.name} al carrito `
      );
    } else {
      item.quantity = 1;
      toast.success(`La guitarra ${item.name} se ha agregado al carrito`);
      setCarrito([...carrito, item]);
    }
  }

  function removeFromCart(id) {
    //Por defecto setCarrito sabe que carrito le pertenece por lo tanto prevCart es su valor actual y ya con el array method de filter modificamos su state directamente
    setCarrito((prevCart) => prevCart.filter((guitar) => guitar.id !== id));
  }

  function aumentarCantidad(id) {
    const guitar = findGuitar(id);
    if (guitar.quantity >= 10) {
      return toast.error("No puede agregar más de 10 guitarras al carrito");
    }

    const updatedCart = carrito.map((guitar) =>
      guitar.id === id ? { ...guitar, quantity: guitar.quantity + 1 } : guitar
    );
    setCarrito(updatedCart);
  }

  function restarCantidad(id) {
    const updatedCart = carrito
      .map((guitar) =>
        guitar.id === id ? { ...guitar, quantity: guitar.quantity - 1 } : guitar
      )
      .filter((guitar) => guitar.quantity > 0); // elimina si llega a 0

    setCarrito(updatedCart);
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  return (
    <>
      <Header
        carrito={carrito}
        removeFromCart={removeFromCart}
        aumentarCantidad={aumentarCantidad}
        restarCantidad={restarCantidad}
        vaciarCarrito={vaciarCarrito}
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
