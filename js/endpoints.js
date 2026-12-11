export const API_BASE = "https://api.tiendatech.ec/v1";
export const API_PRUEBA = "https://dummyjson.com";

export const endpoints = [
  {
    id: 1,
    caso: "El cliente abre la tienda y ve todos los productos",
    recurso: "productos",
    operacion: "Leer (lista)",
    metodo: "GET",
    ruta: "/productos",
    prueba: "/products?limit=5",
    body: null
  },
  {
    id: 2,
    caso: "El cliente abre el detalle de un producto",
    recurso: "productos",
    operacion: "Leer (uno)",
    metodo: "GET",
    ruta: "/productos/{id}",
    prueba: "/products/1",
    body: null
  },
  {
    id: 3,
    caso: "El cliente escribe «teclado» en el buscador",
    recurso: "productos",
    operacion: "Leer (búsqueda)",
    metodo: "GET",
    ruta: "/productos?buscar={texto}",
    prueba: "/products/search?q=phone",
    body: null
  },
  {
    id: 4,
    caso: "El cliente filtra por una categoría",
    recurso: "productos",
    operacion: "Leer (filtro)",
    metodo: "GET",
    ruta: "/productos?categoria={nombre}",
    prueba: "/products/category/smartphones",
    body: null
  },
  {
    id: 5,
    caso: "La tienda muestra el menú de categorías",
    recurso: "categorias",
    operacion: "Leer (lista)",
    metodo: "GET",
    ruta: "/categorias",
    prueba: "/products/categories",
    body: null
  },
  {
    id: 6,
    caso: "El administrador agrega un producto nuevo",
    recurso: "productos",
    operacion: "Crear",
    metodo: "POST",
    ruta: "/productos",
    prueba: "/products/add",
    body: {
      title: "Teclado Mecánico RGB",
      price: 65.0
    }
  },
  {
    id: 7,
    caso: "El administrador cambia solo el precio del teclado",
    recurso: "productos",
    operacion: "Actualizar (una parte)",
    metodo: "PATCH",
    ruta: "/productos/{id}",
    prueba: "/products/1",
    body: {
      price: 499.99
    }
  },
  {
    id: 8,
    caso: "El administrador elimina un producto descontinuado",
    recurso: "productos",
    operacion: "Eliminar",
    metodo: "DELETE",
    ruta: "/productos/{id}",
    prueba: "/products/1",
    body: null
  },
  {
    id: 9,
    caso: "El cliente confirma su carrito y se registra el pedido",
    recurso: "pedidos",
    operacion: "Crear",
    metodo: "POST",
    ruta: "/pedidos",
    prueba: "/carts/add",
    body: {
      userId: 1,
      products: [
        { id: 1, quantity: 2 },
        { id: 4, quantity: 1 }
      ]
    }
  },
  {
    id: 10,
    caso: "El cliente consulta el estado de su pedido",
    recurso: "pedidos",
    operacion: "Leer (uno)",
    metodo: "GET",
    ruta: "/pedidos/{id}",
    prueba: "/carts/1",
    body: null
  }
];