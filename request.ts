import axios, { AxiosResponse } from "axios";

axios.defaults.baseURL = "http://localhost:5024/api/";
axios.defaults.withCredentials = true;

const queries = {
  get: (url: string) => axios.get(url).then((res: AxiosResponse) => res.data),
  post: (url: string, body: {}, config = {}) => 
    axios.post(url, body, config).then((res: AxiosResponse) => res.data),
  put: (url: string, body: {}) => axios.put(url, body).then((res: AxiosResponse) => res.data),
  delete: (url: string) => axios.delete(url).then((res: AxiosResponse) => res.data),
};

const Errors ={
    get400Error: () => queries.get("/eror/bad-request"),
    get401Error: () => queries.get("/eror/unauthorized"),
    get404Error: () => queries.get("/eror/not-found"),
    get500Error: () => queries.get("/eror/server error"),


}

const Catalog ={
    list: () =>queries.get("products"),
    details: (id: number) => queries.get(`products/${id}`)
}

const Cart = {
  get: () => queries.get("cart"),
  addItem: (productId: number, quantity = 1) =>
    axios.post("cart", {}, { params: { productId, quantity }, withCredentials: true })
         .then((res) => res.data),
  deleteItem: (productId: number, quantity = 1) =>
    queries.delete(`cart?productId=${productId}&quantity=${quantity}`),
};


const requests ={
    Catalog,Errors,Cart
}

export default requests