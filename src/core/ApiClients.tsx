import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";


const ApiClient = axios.create({
    baseURL: "https://ecommerce.routemisr.com/api/v1",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
});
ApiClient.interceptors.request.use(
    (config) => {
        console.log(`Request ${config.method?.toUpperCase()} ${config.baseURL ?? ""}${config.url ?? ""}`);
        console.log("Headers", config.headers);
        return config;
    },
    (error) => Promise.reject(error)
);
// Note: the Route API has no refresh-token endpoint, so a 401 just means
// "not logged in / bad credentials". Don't redirect for the auth calls
// themselves, so the Login screen can show the real error message.
ApiClient.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem("token");
        if (token) {
            config.headers.token = token;
        }
        console.log(`Request ${config.method?.toUpperCase()} ${config.baseURL ?? ""}${config.url ?? ""}`);
        return config;
    },
    (error) => Promise.reject(error)
);


export default ApiClient;
