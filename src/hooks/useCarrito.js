//El uso de state es asincrono, lo que esta en la funcion que modifica los valores de los state se ejecuta unos ms despues si se manda a llamar otra funcion dentro de esa misma
import { useState, useEffect } from "react";
//UseMemo es como computed de livewire, almacena en cache el resultado y no cambia hasta que el valor que le cambies sea distinto, useMemo hace que ya no sean funciones y se pasen como variables
//Solo renderiza una ves asi mejorando el rendimiento
import { useMemo } from "react";
import { db } from '../data/db'
import { toast, Toaster } from "sonner";

const useCarrito = () => {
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


    //State derivado
    const isEmpty = useMemo(() => carrito.length === 0, [carrito]);
    const carritoTotal = useMemo(() => carrito.reduce((total, item) => total + item.quantity * item.price, 0), [carrito]);


    return {
        data,
        carrito,
        addToCart,
        removeFromCart,
        aumentarCantidad,
        restarCantidad,
        vaciarCarrito,
        isEmpty,
        carritoTotal,
        Toaster
    }
}



export default useCarrito;