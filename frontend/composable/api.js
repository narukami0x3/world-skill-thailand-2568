import axios from "axios";
import { usestore } from "./store";


export const api = () => {
    const store = usestore()
    store.loaduser()
    return axios.create({
        baseURL: "http://192.168.12.84:5000/api",
        headers: {
            token: store.token
        }
    })
}